import { modeEco } from "@/config/economie";
// Feu d'artifice réaliste en canvas, sans dépendance :
// - fusées qui montent en ralentissant, avec une traînée d'étincelles, et éclatent près du sommet ;
// - éclatements en sphère (pivoine), saule doré qui retombe, anneau, avec un cœur d'une autre couleur ;
// - étincelles qui refroidissent (blanc incandescent → couleur → braise), freinées par l'air, qui pétillent ;
// - le ciel s'illumine à chaque éclat, et le bruit arrive après la lumière.
// Ignoré si l'utilisateur a demandé de réduire les animations (sauf `forcer`). Le canvas se supprime seul.
import { bang } from "./sonsFete";

const TEINTES = [0, 18, 45, 120, 165, 200, 280, 320]; // rouge, orange, or, vert, turquoise, bleu, violet, rose
const MAX_ETINCELLES = modeEco ? 900 : 2200;

export function lancerFeuArtifice({ duree = 11000, z = 40, forcer = false } = {}) {
  if (typeof window === "undefined") return;
  if (!forcer && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

  const canvas = document.createElement("canvas");
  canvas.setAttribute("aria-hidden", "true");
  canvas.style.cssText = `position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:${z}`;
  const dpr = modeEco ? 1 : Math.min(window.devicePixelRatio || 1, 2);
  const L = window.innerWidth, H = window.innerHeight;
  canvas.width = L * dpr;
  canvas.height = H * dpr;
  document.body.appendChild(canvas);
  const ctx = canvas.getContext("2d");
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const ech = Math.min(L, H * 1.3) / 800; // échelle : tout est proportionnel à l'écran
  const G = 120 * ech;
  const fusees = [], etincelles = [], lueurs = [];
  const rnd = (a, b) => a + Math.random() * (b - a);
  const pick = (t) => t[Math.floor(Math.random() * t.length)];

  function nouvelleFusee() {
    const x = L * rnd(0.1, 0.9);
    const cible = H * rnd(0.12, 0.5);
    const a = 70 * ech; // décélération apparente
    const v0 = Math.sqrt(2 * a * (H - cible));
    fusees.push({ x, y: H + 8, vx: rnd(-14, 14) * ech, vy: -v0, a, teinte: pick(TEINTES), style: pick(["pivoine", "pivoine", "saule", "anneau", "chrysantheme"]) });
  }

  function etincelle(x, y, vx, vy, o) {
    if (etincelles.length > MAX_ETINCELLES) return;
    etincelles.push({
      x, y, vx, vy, hist: [], n: o.n ?? 3,
      vie: 1, usure: o.usure, frein: o.frein, grav: o.grav ?? 1,
      h: o.h, h2: o.h2 ?? o.h, s: o.s ?? 100, taille: o.taille ?? 1.7, pet: o.pet ?? 0.45,
    });
  }

  function exploser(f) {
    const { x, y } = f;
    const taille = rnd(0.75, 1.25);
    const V = 430 * ech * taille;
    const h = f.teinte, h2 = Math.random() < 0.55 ? pick(TEINTES) : h;
    lueurs.push({ x, y, r: 200 * ech * taille, h, vie: 1 });
    bang({ delai: rnd(0.25, 0.9) * (1.2 - Math.min(1, (H - y) / H)), force: 0.6 + 0.5 * taille });

    if (f.style === "saule") {
      const n = 120;
      for (let i = 0; i < n; i++) {
        const t = Math.acos(rnd(-1, 1)), p = rnd(0, Math.PI * 2), v = V * 0.72 * rnd(0.75, 1);
        etincelle(x, y, Math.sin(t) * Math.cos(p) * v, Math.cos(t) * v * 0.9, { h: 42, s: 92, usure: rnd(0.22, 0.32), frein: 2.6, grav: 0.55, n: 9, taille: 1.5, pet: 0.5 });
      }
      return;
    }
    if (f.style === "anneau") {
      const n = 90, tilt = rnd(0.25, 1), rot = rnd(0, Math.PI);
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2, vx = Math.cos(a) * V, vy = Math.sin(a) * V * tilt;
        etincelle(x, y, vx * Math.cos(rot) - vy * Math.sin(rot), vx * Math.sin(rot) + vy * Math.cos(rot), { h, h2, usure: rnd(0.5, 0.7), frein: 2.4 });
      }
      for (let i = 0; i < 28; i++) { const a = rnd(0, 7), v = rnd(0.1, 0.45) * V; etincelle(x, y, Math.cos(a) * v, Math.sin(a) * v, { h: 48, s: 70, usure: 0.9, frein: 2.2, taille: 1.3 }); }
      return;
    }
    const n = f.style === "chrysantheme" ? 220 : 170;
    for (let i = 0; i < n; i++) {
      // points répartis sur une sphère puis projetés : plus denses sur le bord, comme un vrai bouquet
      const t = Math.acos(rnd(-1, 1)), p = rnd(0, Math.PI * 2), v = V * rnd(0.82, 1);
      etincelle(x, y, Math.sin(t) * Math.cos(p) * v, Math.cos(t) * v, {
        h, h2, usure: rnd(0.38, 0.6), frein: 2.3, n: f.style === "chrysantheme" ? 6 : 3, pet: f.style === "chrysantheme" ? 0.55 : 0.4,
      });
    }
    // cœur (pistil) d'une autre couleur
    for (let i = 0; i < 36; i++) { const a = rnd(0, 7), v = rnd(0.12, 0.42) * V; etincelle(x, y, Math.cos(a) * v, Math.sin(a) * v, { h: h2, h2: 48, s: 85, usure: rnd(0.55, 0.8), frein: 2.4, taille: 1.4 }); }
  }

  function couleur(e) {
    const t = 1 - e.vie; // 0 = naissance, 1 = mort
    const h = t > 0.5 ? e.h2 : e.h;
    let l;
    if (t < 0.1) l = 96 - (t / 0.1) * 32; // incandescence blanche
    else l = 64 - (t - 0.1) * 28; // puis refroidissement vers la braise
    const hue = t > 0.82 ? h + (20 - h) * ((t - 0.82) / 0.18) * 0.5 : h;
    return `hsl(${hue} ${t < 0.1 ? e.s * 0.4 : e.s}% ${Math.max(28, l)}%)`;
  }

  const debut = performance.now();
  let prochain = 0, dernier = debut;

  function image(maintenant) {
    const dt = Math.min(0.05, (maintenant - dernier) / 1000);
    dernier = maintenant;
    const ecoule = maintenant - debut;

    ctx.globalCompositeOperation = "destination-out";
    ctx.fillStyle = "rgba(0,0,0,0.2)";
    ctx.fillRect(0, 0, L, H);
    ctx.globalCompositeOperation = "lighter";

    if (ecoule < duree - 3500 && maintenant >= prochain) {
      nouvelleFusee();
      if (Math.random() < 0.3) nouvelleFusee();
      prochain = maintenant + rnd(320, 900);
    }

    // lueurs : le ciel s'éclaire à chaque éclatement
    for (let i = lueurs.length - 1; i >= 0; i--) {
      const g = lueurs[i];
      g.vie -= dt * 3;
      if (g.vie <= 0) { lueurs.splice(i, 1); continue; }
      const grad = ctx.createRadialGradient(g.x, g.y, 0, g.x, g.y, g.r);
      grad.addColorStop(0, `hsla(${g.h} 100% 70% / ${0.07 * g.vie})`);
      grad.addColorStop(1, `hsla(${g.h} 100% 50% / 0)`);
      ctx.fillStyle = grad;
      ctx.fillRect(g.x - g.r, g.y - g.r, g.r * 2, g.r * 2);
    }

    // fusées : montée freinée + traînée d'étincelles
    for (let i = fusees.length - 1; i >= 0; i--) {
      const f = fusees[i];
      f.vy += f.a * dt;
      f.x += f.vx * dt;
      f.y += f.vy * dt;
      etincelle(f.x, f.y, rnd(-20, 20) * ech, rnd(20, 60) * ech, { h: 32, s: 95, usure: rnd(1.8, 2.6), frein: 1.5, n: 2, taille: 1.1, pet: 0 });
      ctx.fillStyle = "#fff3d6";
      ctx.beginPath(); ctx.arc(f.x, f.y, 2, 0, 7); ctx.fill();
      if (f.vy > -30 * ech) { exploser(f); fusees.splice(i, 1); }
    }

    // étincelles
    ctx.lineCap = "round";
    for (let i = etincelles.length - 1; i >= 0; i--) {
      const e = etincelles[i];
      e.hist.push(e.x, e.y);
      if (e.hist.length > e.n * 2) e.hist.splice(0, 2);
      const k = Math.exp(-e.frein * dt);
      e.vx *= k; e.vy *= k;
      e.vy += G * e.grav * dt;
      e.x += e.vx * dt; e.y += e.vy * dt;
      e.vie -= e.usure * dt;
      if (e.vie <= 0 || e.y > H + 20) { etincelles.splice(i, 1); continue; }
      let alpha = Math.min(1, e.vie * 2.4);
      if (e.vie < e.pet * 0.45 && e.pet > 0) alpha *= Math.random() < 0.5 ? 1 : 0.12; // pétillement
      ctx.globalAlpha = alpha;
      ctx.strokeStyle = couleur(e);
      ctx.lineWidth = e.taille * (0.6 + e.vie * 0.6);
      ctx.beginPath();
      ctx.moveTo(e.hist[0] ?? e.x, e.hist[1] ?? e.y);
      ctx.lineTo(e.x, e.y);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;

    if (ecoule < duree || etincelles.length || fusees.length || lueurs.length) requestAnimationFrame(image);
    else canvas.remove();
  }
  requestAnimationFrame(image);
}
