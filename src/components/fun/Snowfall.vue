<template>
  <canvas
    v-if="actif"
    ref="canvas"
    aria-hidden="true"
    class="pointer-events-none fixed inset-0 h-full w-full"
    style="z-index: 1"
  ></canvas>
</template>

<script setup>
import { modeEco } from "@/config/economie";
// Neige en canvas : flocons de tailles différentes (profondeur), dérive sinusoïdale,
// vent qui varie doucement et réagit au mouvement du pointeur ou du doigt.
// Désactivée si l'utilisateur a demandé de réduire les animations. En pause si l'onglet est masqué.
import { ref, onMounted, onBeforeUnmount } from "vue";

const actif = !window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
const canvas = ref(null);

let ctx, largeur, hauteur, dpr, flocons, sprite, raf, dernier, ventPointeur = 0, ventCible = 0, vent = 0, dernierX = null;

function creerSprite() {
  const t = 64;
  const c = document.createElement("canvas");
  c.width = c.height = t;
  const g = c.getContext("2d");
  const d = g.createRadialGradient(t / 2, t / 2, 0, t / 2, t / 2, t / 2);
  d.addColorStop(0, "rgba(255,255,255,1)");
  d.addColorStop(0.35, "rgba(255,255,255,0.8)");
  d.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = d;
  g.fillRect(0, 0, t, t);
  return c;
}

function nouveauFlocon(y) {
  const z = Math.random() ** 1.8; // plus de petits flocons lointains que de gros proches
  return {
    x: Math.random() * largeur,
    y: y ?? Math.random() * hauteur,
    z,
    taille: 3 + z * 15, // diamètre du sprite en px
    vy: 18 + z * 70, // px / seconde
    phase: Math.random() * Math.PI * 2,
    vitessePhase: 0.4 + Math.random() * 0.9,
    amplitude: 8 + z * 22,
    alpha: 0.35 + z * 0.6,
  };
}

function ajuster() {
  dpr = modeEco ? 1 : Math.min(window.devicePixelRatio || 1, 2);
  largeur = window.innerWidth;
  hauteur = window.innerHeight;
  canvas.value.width = largeur * dpr;
  canvas.value.height = hauteur * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const nombre = Math.round(Math.min(220, Math.max(70, (largeur * hauteur) / 8000)) * (modeEco ? 0.45 : 1));
  flocons = Array.from({ length: nombre }, () => nouveauFlocon());
}

function image(maintenant) {
  raf = requestAnimationFrame(image);
  const dt = Math.min(0.05, (maintenant - (dernier ?? maintenant)) / 1000);
  dernier = maintenant;

  // Rafales douces + influence du pointeur, lissées pour éviter les à-coups.
  ventPointeur *= 0.97;
  ventCible = Math.sin(maintenant / 3500) * 14 + Math.sin(maintenant / 1300) * 5 + ventPointeur;
  vent += (ventCible - vent) * Math.min(1, dt * 1.5);

  ctx.clearRect(0, 0, largeur, hauteur);
  for (const f of flocons) {
    f.phase += f.vitessePhase * dt;
    f.y += f.vy * dt;
    f.x += (Math.sin(f.phase) * f.amplitude * 0.6 + vent * (0.3 + f.z)) * dt;
    if (f.y - f.taille > hauteur) Object.assign(f, nouveauFlocon(-f.taille));
    if (f.x < -f.taille) f.x = largeur + f.taille;
    else if (f.x > largeur + f.taille) f.x = -f.taille;
    ctx.globalAlpha = f.alpha;
    ctx.drawImage(sprite, f.x - f.taille / 2, f.y - f.taille / 2, f.taille, f.taille);
  }
}

function surPointeur(e) {
  const x = e.touches ? e.touches[0].clientX : e.clientX;
  if (dernierX !== null) ventPointeur = Math.max(-60, Math.min(60, ventPointeur + (x - dernierX) * 0.6));
  dernierX = x;
}
function surVisibilite() {
  cancelAnimationFrame(raf);
  if (!document.hidden) {
    dernier = null;
    raf = requestAnimationFrame(image);
  }
}

onMounted(() => {
  if (!actif) return;
  ctx = canvas.value.getContext("2d");
  sprite = creerSprite();
  ajuster();
  raf = requestAnimationFrame(image);
  window.addEventListener("resize", ajuster);
  window.addEventListener("pointermove", surPointeur, { passive: true });
  window.addEventListener("touchmove", surPointeur, { passive: true });
  document.addEventListener("visibilitychange", surVisibilite);
});
onBeforeUnmount(() => {
  cancelAnimationFrame(raf);
  window.removeEventListener("resize", ajuster);
  window.removeEventListener("pointermove", surPointeur);
  window.removeEventListener("touchmove", surPointeur);
  document.removeEventListener("visibilitychange", surVisibilite);
});
</script>
