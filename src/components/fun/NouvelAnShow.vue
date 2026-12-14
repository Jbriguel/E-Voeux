<template>
  <Teleport to="body">
    <div v-if="visible" class="show" role="dialog" aria-live="assertive" :aria-label="textesData.getLocalizedText(43)">
      <div class="ciel"></div>
      <canvas ref="cv" class="particules"></canvas>

      <!-- 10 … 1 -->
      <div v-if="phase === 'decompte'" :key="secondes" class="grand">{{ secondes }}</div>

      <!-- Minuit -->
      <template v-if="phase === 'explosion'">
        <div class="flash"></div>
        <div class="onde"></div>
        <div class="onde onde2"></div>
        <h2 class="bonne">
          <span v-for="(l, i) in lettres" :key="i" :style="{ animationDelay: 1.2 + i * 0.07 + 's' }">{{ l === " " ? " " : l }}</span>
        </h2>
        <div class="bas">
          <p class="souhait">{{ textesData.getLocalizedText(44) }}</p>
          <button type="button" class="continuer" @click="fermer">{{ textesData.getLocalizedText(45) }}</button>
        </div>
      </template>
    </div>
  </Teleport>
</template>

<script setup>
// Le grand moment du passage à la nouvelle année : décompte géant des 10 dernières secondes, flash,
// onde de choc, feu d'artifice, et des milliers de particules dorées qui dessinent l'année avant d'éclater.
import { ref, computed, watch, nextTick, onBeforeUnmount } from "vue";
import { textesDataStore } from "@/stores";
import { ANNEE } from "@/config/saison";
import { modeEco } from "@/config/economie";
import { reste, enSimulation, maintenant, FIN } from "@/config/horloge";
import { lancerFeuArtifice } from "@/js/functions/feuArtifice";
import { lancerConfettis } from "@/js/functions/confetti";
import { tic, boum, carillon } from "@/js/functions/sonsFete";

const textesData = ref(textesDataStore());
const phase = ref("idle"); // idle | decompte | explosion | fini
const cv = ref(null);
const visible = computed(() => phase.value === "decompte" || phase.value === "explosion");
const secondes = computed(() => Math.max(1, Math.ceil(reste.value / 1000)));
const lettres = computed(() => [...textesData.value.getLocalizedText(43)]);
// Chaque visiteur a droit au spectacle UNE fois, quel que soit le jour de 2027 où il arrive.
const CLE_VU = "evoeux_show_" + ANNEE;
const dejaVu = () => { try { return localStorage.getItem(CLE_VU) === "1"; } catch (_) { return false; } };
const marquerVu = () => { try { localStorage.setItem(CLE_VU, "1"); } catch (_) { /* navigation privée : tant pis */ } };
let programme = false;

let raf = null, timers = [], particules = [], eclate = false, dern = 0, tDebut = 0, forcer = false;
const mouvementReduit = () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches && !forcer;

watch(
  reste,
  (r, avant) => {
    if (phase.value === "fini" && r > 10000) phase.value = "idle"; // simulation relancée
    if (phase.value === "decompte" && r > 10000) { phase.value = "idle"; return; }
    const rejouable = enSimulation.value; // la simulation ignore la mémoire « déjà vu »
    if (phase.value === "idle" && r > 0 && r <= 10000 && (rejouable || !dejaVu())) phase.value = "decompte";
    if (r === 0 && (phase.value === "idle" || phase.value === "decompte") && !programme) {
      if (!rejouable && (dejaVu() || maintenant.value >= FIN)) { phase.value = "fini"; return; }
      if (avant === undefined && !rejouable) {
        // visiteur qui arrive après minuit : on laisse d'abord la page s'afficher
        programme = true;
        timers.push(setTimeout(explosion, 1200));
      } else explosion();
    }
  },
  { immediate: true }
);
watch(secondes, (s) => { if (phase.value === "decompte") tic(s === 1); });

async function explosion() {
  forcer = enSimulation.value; // une simulation demandée volontairement ignore « réduire les animations »
  programme = false;
  phase.value = "explosion";
  if (!forcer) marquerVu();
  window.addEventListener("keydown", surTouche);
  boum();
  timers.push(setTimeout(carillon, 1100));
  if (mouvementReduit()) return; // message seul
  lancerFeuArtifice({ duree: 17000, z: 46, forcer });
  timers.push(setTimeout(() => lancerConfettis({ nombre: 220, duree: 4200, forcer }), 900));
  await nextTick();
  await preparer();
  tDebut = performance.now();
  dern = tDebut;
  eclate = false;
  raf = requestAnimationFrame(boucle);
  timers.push(setTimeout(() => { eclate = true; boum(); lancerConfettis({ nombre: 160, forcer }); }, 8500));
  timers.push(setTimeout(fermer, 30000));
}

async function preparer() {
  try { await document.fonts.load('700 100px "Mountains of Christmas"'); } catch (_) { /* police de secours */ }
  const L = window.innerWidth, H = window.innerHeight, dpr = modeEco ? 1 : Math.min(window.devicePixelRatio || 1, 2);
  const c = cv.value;
  c.width = L * dpr; c.height = H * dpr;
  c.getContext("2d").setTransform(dpr, 0, 0, dpr, 0, 0);
  const taille = Math.min(H * 0.3, L * 0.34);
  const off = document.createElement("canvas");
  off.width = L; off.height = H;
  const o = off.getContext("2d");
  o.font = `700 ${taille}px "Mountains of Christmas", Poppins, sans-serif`;
  o.textAlign = "center"; o.textBaseline = "middle";
  o.fillText(String(ANNEE), L / 2, H * 0.46);
  const pas = Math.max(modeEco ? 5 : 3, Math.round(taille / (modeEco ? 28 : 42)));
  const data = o.getImageData(0, 0, L, H).data;
  particules = [];
  for (let y = 0; y < H; y += pas)
    for (let x = 0; x < L; x += pas)
      if (data[(y * L + x) * 4 + 3] > 128) {
        const h = 38 + Math.random() * 16, l = 52 + Math.random() * 28;
        particules.push({
          tx: x, ty: y,
          x: Math.random() * L, y: H + 20 + Math.random() * H * 0.35,
          vx: 0, vy: 0, vie: 1, delai: Math.random() * 2.2,
          r: 1.3 + Math.random() * 1.5, ph: Math.random() * 6.28,
          couleur: `hsl(${h} 100% ${l}%)`,
        });
      }
}

function boucle(now) {
  raf = requestAnimationFrame(boucle);
  const c = cv.value;
  if (!c) return;
  const ctx = c.getContext("2d");
  const L = window.innerWidth, H = window.innerHeight;
  const dt = Math.min(0.05, (now - dern) / 1000);
  dern = now;
  const t = (now - tDebut) / 1000;
  ctx.clearRect(0, 0, L, H);
  ctx.globalCompositeOperation = "lighter";
  let vivantes = 0;
  for (const p of particules) {
    let alpha;
    if (!eclate) {
      if (t < p.delai) continue;
      const k = 1 - Math.exp(-dt * 3.4);
      p.x += (p.tx - p.x) * k;
      p.y += (p.ty - p.y) * k;
      alpha = 0.6 + 0.4 * Math.sin(now / 170 + p.ph);
      vivantes++;
    } else {
      if (p.vx === 0 && p.vy === 0) {
        const a = Math.atan2(p.y - H * 0.46, p.x - L / 2) + (Math.random() - 0.5) * 0.7;
        const v = 120 + Math.random() * 420;
        p.vx = Math.cos(a) * v; p.vy = Math.sin(a) * v; p.vie = 0.9 + Math.random() * 0.8;
      }
      p.vy += 170 * dt; p.vx *= 0.992; p.x += p.vx * dt; p.y += p.vy * dt; p.vie -= dt * 0.5;
      if (p.vie <= 0) continue;
      alpha = Math.min(1, p.vie);
      vivantes++;
    }
    ctx.globalAlpha = alpha;
    ctx.fillStyle = p.couleur;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, 7);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  if (eclate && vivantes === 0) { cancelAnimationFrame(raf); raf = null; ctx.clearRect(0, 0, L, H); }
}

function surTouche(e) { if (e.key === "Escape" || e.key === "Enter") fermer(); }
function nettoyer() {
  timers.forEach(clearTimeout); timers = [];
  if (raf) cancelAnimationFrame(raf);
  raf = null; particules = [];
  window.removeEventListener("keydown", surTouche);
}
function fermer() {
  nettoyer();
  phase.value = "fini";
}
onBeforeUnmount(nettoyer);
</script>

<style scoped>
.show { position: fixed; inset: 0; z-index: 44; display: flex; align-items: center; justify-content: center; overflow: hidden; }
.ciel { position: absolute; inset: 0; background: radial-gradient(ellipse at 50% 55%, rgb(18 28 78 / 0.96), rgb(2 6 23 / 0.99)); animation: fondu 1.2s ease-out both; }
.particules { position: absolute; inset: 0; width: 100%; height: 100%; z-index: 45; pointer-events: none; }

.grand {
  position: relative; z-index: 47;
  font-family: "Mountains of Christmas", serif; font-weight: 700;
  font-size: clamp(9rem, 38vw, 26rem); line-height: 1;
  background: linear-gradient(180deg, #fff7d6, #ffc83d 55%, #ff8a1f);
  -webkit-background-clip: text; background-clip: text; color: transparent;
  filter: drop-shadow(0 0 28px rgb(255 190 60 / 0.65));
  animation: pouls 1s cubic-bezier(0.2, 0.8, 0.2, 1) both;
}
@keyframes pouls { from { transform: scale(1.7); opacity: 0; } 25% { opacity: 1; } to { transform: scale(0.92); opacity: 0.95; } }
@keyframes fondu { from { opacity: 0; } to { opacity: 1; } }

.flash { position: absolute; inset: 0; z-index: 48; background: #fff; pointer-events: none; animation: eclair 1.1s ease-out forwards; }
@keyframes eclair { 0% { opacity: 0.95; } 100% { opacity: 0; } }
.onde { position: absolute; left: 50%; top: 46%; z-index: 46; width: 40px; height: 40px; margin: -20px 0 0 -20px; border-radius: 50%;
  border: 3px solid rgb(255 214 120 / 0.9); box-shadow: 0 0 40px rgb(255 190 60 / 0.8), inset 0 0 40px rgb(255 190 60 / 0.5);
  animation: onde 2s ease-out forwards; pointer-events: none; }
.onde2 { animation-delay: 0.35s; opacity: 0; animation-fill-mode: forwards; }
@keyframes onde { from { transform: scale(0.2); opacity: 1; } to { transform: scale(60); opacity: 0; } }

.bonne {
  position: absolute; z-index: 47; top: clamp(4.5rem, 13vh, 9rem); left: 0; right: 0; text-align: center;
  font-family: "Mountains of Christmas", serif; font-weight: 700; font-size: clamp(2.6rem, 9vw, 6.5rem); line-height: 1.05; padding: 0 0.5rem;
}
.bonne span {
  font-family: inherit; display: inline-block; opacity: 0;
  background: linear-gradient(180deg, #fffbe6, #ffd25a 60%, #ff9d2e);
  -webkit-background-clip: text; background-clip: text; color: transparent;
  filter: drop-shadow(0 0 16px rgb(255 190 60 / 0.55));
  animation: lettre 0.9s cubic-bezier(0.2, 0.9, 0.3, 1.3) forwards;
}
@keyframes lettre { from { opacity: 0; transform: translateY(40px) scale(0.5) rotate(-8deg); } to { opacity: 1; transform: none; } }

.bas { position: absolute; z-index: 47; bottom: clamp(3.5rem, 11vh, 7rem); left: 0; right: 0; text-align: center; padding: 0 1rem; animation: fondu 1.5s ease-out 3.2s both; }
.souhait { color: #fff; font-size: clamp(1rem, 2.6vw, 1.5rem); text-shadow: 0 2px 12px rgb(0 0 0 / 0.7); }
.continuer { margin-top: 1rem; padding: 0.65rem 1.8rem; border-radius: 9999px; color: #3a2400; font-weight: 600;
  background: linear-gradient(180deg, #ffe28a, #ffb52e); box-shadow: 0 6px 24px rgb(255 170 40 / 0.45); transition: 0.15s; }
.continuer:hover { filter: brightness(1.08); transform: translateY(-1px); }
.continuer:focus-visible { outline: 3px solid #fff; outline-offset: 3px; }
@media (prefers-reduced-motion: reduce) { .flash, .onde { display: none; } .bonne span { animation-duration: 0.01s; animation-delay: 0s !important; } .grand { animation: none; } }
</style>
