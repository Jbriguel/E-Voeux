// Catalogue des cartes : une image + un thème. Les vœux sont regroupés par thème pour que
// l'image et le texte aillent toujours ensemble (Noël avec Noël, Nouvel An avec Nouvel An).
// Les anciennes images (1 à 23) restent chargeables pour les liens déjà partagés (?m=),
// mais ne sont plus proposées : ne pas les supprimer ni réutiliser leur numéro.

const fichiers = import.meta.glob("@/assets/images/imgs/img_*.webp", { eager: true, import: "default" });
const urls = {};
for (const [chemin, url] of Object.entries(fichiers)) {
  const m = chemin.match(/img_(\d+)\.webp$/);
  if (m) urls[Number(m[1])] = url;
}

// Vignettes des cartes proposées seulement (24 et plus) : les petites sont intégrées au JavaScript.
const mini = import.meta.glob(
  ["@/assets/images/imgs/mini/img_2[4-9].webp", "@/assets/images/imgs/mini/img_[3-9][0-9].webp"],
  { eager: true, import: "default" }
);
const urlsMini = {};
for (const [chemin, url] of Object.entries(mini)) {
  const m = chemin.match(/img_(\d+)\.webp$/);
  if (m) urlsMini[Number(m[1])] = url;
}

// Petite vignette (≈ 5 Ko) pour les sélecteurs ; retombe sur l'image complète si absente.
export function urlMiniature(id) {
  return urlsMini[parseInt(id, 10)] ?? urlCarte(id);
}

export function urlCarte(id) {
  return urls[parseInt(id, 10)] ?? urls[1];
}

export const CARTES = [
  { id: 24, theme: "noel" }, { id: 25, theme: "noel" }, { id: 26, theme: "noel" }, { id: 27, theme: "noel" },
  { id: 28, theme: "noel" }, { id: 29, theme: "noel" }, { id: 30, theme: "noel" }, { id: 31, theme: "noel" },
  { id: 32, theme: "noel" }, { id: 33, theme: "noel" },
  // Cartes 34 à 40 : « 2027 » est écrit dans l'image, à remplacer la saison prochaine.
  { id: 34, theme: "an" }, { id: 35, theme: "an" }, { id: 36, theme: "an" }, { id: 37, theme: "an" },
  { id: 38, theme: "an" }, { id: 39, theme: "an" }, { id: 40, theme: "an" },
];

// Numéros (à partir de 1, comme dans les liens ?v=) des vœux de chaque thème.
export const VOEUX_PAR_THEME = {
  noel: [11, 12, 13, 14, 15, 16, 23, 24],
  an: [17, 18, 19, 20, 21, 22, 25, 26],
};

export function themeDeCarte(id) {
  return CARTES.find((c) => c.id === parseInt(id, 10))?.theme ?? "noel";
}
