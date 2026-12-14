// Catalogue des cartes : une image + un thème. Les vœux sont regroupés par thème pour que
// l'image et le texte aillent toujours ensemble (Noël avec Noël, Nouvel An avec Nouvel An).
// Les anciennes images (2, 8 à 14, avec une année écrite dedans) restent chargeables
// pour les liens déjà partagés, mais ne sont plus proposées.

const fichiers = import.meta.glob("@/assets/images/imgs/img_*.webp", { eager: true, import: "default" });
const urls = {};
for (const [chemin, url] of Object.entries(fichiers)) {
  const m = chemin.match(/img_(\d+)\.webp$/);
  if (m) urls[Number(m[1])] = url;
}

const mini = import.meta.glob("@/assets/images/imgs/mini/img_*.webp", { eager: true, import: "default" });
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
  { id: 1, theme: "noel" }, { id: 15, theme: "noel" }, { id: 16, theme: "noel" }, { id: 17, theme: "noel" },
  { id: 18, theme: "noel" }, { id: 3, theme: "noel" }, { id: 4, theme: "noel" }, { id: 5, theme: "noel" },
  { id: 6, theme: "noel" }, { id: 7, theme: "noel" },
  { id: 19, theme: "an" }, { id: 20, theme: "an" }, { id: 21, theme: "an" }, { id: 22, theme: "an" }, { id: 23, theme: "an" },
];

// Numéros (à partir de 1, comme dans les liens ?v=) des vœux de chaque thème.
export const VOEUX_PAR_THEME = {
  noel: [11, 12, 13, 14, 15, 16, 23, 24],
  an: [17, 18, 19, 20, 21, 22, 25, 26],
};

export function themeDeCarte(id) {
  return CARTES.find((c) => c.id === parseInt(id, 10))?.theme ?? "noel";
}
