// Partenaires mis en avant sur E-Voeux. Pour retirer une promo : passer `actif` à false.
// Les liens portent des paramètres UTM pour que le partenaire mesure l'effet de E-Voeux de son côté.
export const KODA = {
  actif: true,
  nom: "KODA Tech",
  logo: "/partenaires/koda-logo.webp",
  site: "https://koda-electronics.vercel.app/catalogue",
  whatsapp: "https://wa.me/22891668297",
  campagne: "noel-2026",
};

export function lienPartenaire(p, emplacement) {
  const u = new URL(p.site);
  u.searchParams.set("utm_source", "e-voeux");
  u.searchParams.set("utm_medium", emplacement);
  u.searchParams.set("utm_campaign", p.campagne);
  return u.toString();
}

export function lienWhatsApp(p, message) {
  return `${p.whatsapp}?text=${encodeURIComponent(message)}`;
}
