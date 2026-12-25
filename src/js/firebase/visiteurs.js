// Compte chaque visiteur une seule fois : par navigateur (repère local), puis par adresse IP.
// L'IP n'est jamais enregistrée en clair : son empreinte SHA-256 sert de nom de fiche, et une fiche existante
// est refusée par Firestore (création seule), donc ni la fiche ni le total du pays ne sont comptés deux fois.
// Une empreinte d'IP reste une donnée personnelle (on peut la retrouver par essais) : ne pas la publier.
// Deux écritures groupées : une fiche dans visiteurs_dec2026 et +1 pour le pays dans paysDesVisiteurs_dec2026.
// Passe par l'API REST de Firestore : le SDK Firebase (≈ 430 Ko) n'est pas téléchargé pour ça.
import { firebaseConfig, visiteurCollection, paysCollection, EMULATEUR } from "./firebase";
import { getVisIpAddr, getBrowserLanguage } from "../functions/allFonctions";

const CLE = "evoeux_visite_2026";
const DOMAINES = ["e-voeux.web.app", "e-voeux.firebaseapp.com"]; // pas de comptage en développement

function refuseLeSuivi() {
  return navigator.globalPrivacyControl === true || navigator.doNotTrack === "1";
}

// En IPv6, la fin de l'adresse change souvent : on ne garde que le réseau (/64), stable pour un même foyer.
function reseau(ip) {
  if (!ip.includes(":")) return ip;
  const [debut, fin] = ip.toLowerCase().split("::");
  const a = debut ? debut.split(":") : [];
  const b = fin ? fin.split(":") : [];
  const blocs = fin === undefined ? a : [...a, ...Array(Math.max(0, 8 - a.length - b.length)).fill("0"), ...b];
  return blocs.slice(0, 4).map((x) => x.replace(/^0+(?=.)/, "")).join(":");
}

async function empreinte(ip) {
  if (!ip) return crypto.randomUUID(); // IP inconnue (bloqueur) : seul le repère du navigateur évite le doublon
  const octets = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`e-voeux-2026|${reseau(ip)}`));
  return [...new Uint8Array(octets)].map((o) => o.toString(16).padStart(2, "0")).join("");
}

async function localisation() {
  const delai = new Promise((ok) => setTimeout(ok, 5000, null));
  const data = await Promise.race([getVisIpAddr(), delai]);
  return {
    pays: /^[A-Z]{2}$/.test(data?.country ?? "") ? data.country : "ZZ", // ZZ : pays inconnu
    ville: String(data?.city ?? "").slice(0, 80),
    fiche: await empreinte(data?.ip),
  };
}

export async function compterVisiteur() {
  try {
    if (!EMULATEUR && !DOMAINES.includes(location.hostname)) return;
    if (refuseLeSuivi() || localStorage.getItem(CLE)) return;

    const { pays, ville, fiche } = await localisation();
    const base = `projects/${firebaseConfig.projectId}/databases/(default)/documents`;
    const hote = EMULATEUR ? `http://${EMULATEUR}` : "https://firestore.googleapis.com";
    const reponse = await fetch(`${hote}/v1/${base}:commit?key=${firebaseConfig.apiKey}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        writes: [
          {
            update: {
              name: `${base}/${visiteurCollection}/${fiche}`,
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
    // 403 ou 409 : la fiche existe déjà, ce visiteur a été compté depuis un autre navigateur.
    if (reponse.ok || reponse.status === 403 || reponse.status === 409) localStorage.setItem(CLE, "1");
  } catch {
    // Hors ligne, bloqueur ou stockage indisponible : le site continue normalement.
  }
}
