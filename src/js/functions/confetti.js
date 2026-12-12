// Éclat de confettis sur un canvas plein écran, sans dépendance.
// Se supprime tout seul à la fin de l'animation. Ignoré si l'utilisateur
// a demandé de réduire les animations.
const COULEURS = ["#f12828", "#ffd34d", "#4ade80", "#60a5fa", "#c084fc", "#ffffff"];

export function lancerConfettis({ nombre = 140, duree = 3200, forcer = false } = {}) {
  if (typeof window === "undefined") return;
  if (!forcer && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

  const canvas = document.createElement("canvas");
  canvas.setAttribute("aria-hidden", "true");
  canvas.style.cssText =
    "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:9999";
  const largeur = (canvas.width = window.innerWidth);
  const hauteur = (canvas.height = window.innerHeight);
  document.body.appendChild(canvas);
  const ctx = canvas.getContext("2d");

  const particules = Array.from({ length: nombre }, () => ({
    x: largeur / 2,
    y: hauteur * 0.55,
    vx: (Math.random() - 0.5) * 16,
    vy: -Math.random() * 15 - 4,
    taille: Math.random() * 7 + 4,
    angle: Math.random() * Math.PI,
    rotation: (Math.random() - 0.5) * 0.3,
    couleur: COULEURS[Math.floor(Math.random() * COULEURS.length)],
  }));

  const debut = performance.now();
  function image(maintenant) {
    const ecoule = maintenant - debut;
    ctx.clearRect(0, 0, largeur, hauteur);
    ctx.globalAlpha = Math.max(0, 1 - Math.max(0, ecoule - duree * 0.6) / (duree * 0.4));
    for (const p of particules) {
      p.vy += 0.28; // gravité
      p.vx *= 0.99;
      p.x += p.vx;
      p.y += p.vy;
      p.angle += p.rotation;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);
      ctx.fillStyle = p.couleur;
      ctx.fillRect(-p.taille / 2, -p.taille / 4, p.taille, p.taille / 2);
      ctx.restore();
    }
    if (ecoule < duree) requestAnimationFrame(image);
    else canvas.remove();
  }
  requestAnimationFrame(image);
}
