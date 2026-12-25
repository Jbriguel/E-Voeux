// Compte les visiteurs, une fois par navigateur, sans adresse IP ni identifiant.
// Deux écritures groupées : une fiche dans visiteurs_dec2026 et +1 pour le pays dans paysDesVisiteurs_dec2026.
// Passe par l'API REST de Firestore : le SDK Firebase (≈ 430 Ko) n'est pas téléchargé pour ça.
import { firebaseConfig, visiteurCollection, paysCollection, EMULATEUR } from "./firebase";
import { getVisIpAddr, getBrowserLanguage } from "../functions/allFonctions";

const CLE = "evoeux_visite_2026";
const DOMAINES = ["e-voeux.web.app", "e-voeux.firebaseapp.com"]; // pas de comptage en développement

function refuseLeSuivi() {
  return navigator.globalPrivacyControl === true || navigator.doNotTrack === "1";
}

async function localisation() {
  const delai = new Promise((ok) => setTimeout(ok, 5000, null));
  const data = await Promise.race([getVisIpAddr(), delai]);
  return {
    pays: /^[A-Z]{2}$/.test(data?.country ?? "") ? data.country : "ZZ", // ZZ : pays inconnu
    ville: String(data?.city ?? "").slice(0, 80),
  };
}

export async function compterVisiteur() {
  try {
    if (!EMULATEUR && !DOMAINES.includes(location.hostname)) return;
    if (refuseLeSuivi() || localStorage.getItem(CLE)) return;

    const { pays, ville } = await localisation();
    const base = `projects/${firebaseConfig.projectId}/databases/(default)/documents`;
    const hote = EMULATEUR ? `http://${EMULATEUR}` : "https://firestore.googleapis.com";
    const reponse = await fetch(`${hote}/v1/${base}:commit?key=${firebaseConfig.apiKey}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        writes: [
          {
            update: {
              name: `${base}/${visiteurCollection}/${crypto.randomUUID()}`,
              fields: { pays: { stringValue: pays }, ville: { stringValue: ville }, langue: { stringValue: getBrowserLanguage() } },
            },
            updateTransforms: [{ fieldPath: "date", setToServerValue: "REQUEST_TIME" }],
            currentDocument: { exists: false },
          },
          {
            update: { name: `${base}/${paysCollection}/${pays}`, fields: { pays: { stringValue: pays } } },
            updateMask: { fieldPaths: ["pays"] },
            updateTransforms: [{ fieldPath: "visiteurs", increment: { integerValue: "1" } }],
          },
        ],
      }),
    });
    if (reponse.ok) localStorage.setItem(CLE, "1");
  } catch {
    // Hors ligne, bloqueur ou stockage indisponible : le site continue normalement.
  }
}
