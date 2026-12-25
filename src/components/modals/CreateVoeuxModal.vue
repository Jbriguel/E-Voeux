<template>
  <ModalShell persistent feuille @close="$emit('close')">
    <template #header>
      <div class="flex items-center gap-2 text-lg font-semibold text-slate-700">
        <span aria-hidden="true">🎁</span>{{ t(18) }}
      </div>
    </template>

    <template #body>
      <div class="creation">
      <!-- Galerie : la carte en grand, on glisse (ou on touche les flèches) pour passer à la suivante -->
      <div>
      <div class="galerie" role="region" :aria-label="t(56)">
        <div ref="piste" class="piste" tabindex="0" @scroll.passive="surDefilement"
          @keydown.left.prevent="aller(courant - 1)" @keydown.right.prevent="aller(courant + 1)">
          <div v-for="(c, i) in CARTES" :key="c.id" class="slide">
            <CarteImage :src="proche(i) ? getImageUrl(c.id) : urlMiniature(c.id)" class="visuel" />
          </div>
        </div>

        <span class="theme">{{ themeCourant === "noel" ? "🎄" : "🎆" }} {{ t(themeCourant === "noel" ? 52 : 53) }}</span>
        <div class="langues" role="radiogroup" aria-label="Language">
          <button v-for="l in LANGUES" :key="l" type="button" role="radio" :aria-checked="language === l"
            :class="['langue', { actif: language === l }]" @click="language = l">{{ l.toUpperCase() }}</button>
        </div>
        <button v-if="courant > 0" type="button" class="fleche gauche" :aria-label="t(66)" @click="aller(courant - 1)">‹</button>
        <button v-if="courant < CARTES.length - 1" type="button" class="fleche droite" :aria-label="t(67)" @click="aller(courant + 1)">›</button>
      </div>

      <div class="points" aria-hidden="true">
        <span v-for="(c, i) in CARTES" :key="c.id" :class="['point', { actif: i === courant }]"></span>
      </div>
      </div>

      <!-- Message de la carte, avec la signature -->
      <div class="message">
        <p>{{ texteVoeu }}</p>
        <div class="pied">
          <button type="button" class="autre" @click="autreMessage">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M20 11a8 8 0 0 0-14.3-4L4 9M4 4v5h5M4 13a8 8 0 0 0 14.3 4L20 15M20 20v-5h-5" />
            </svg>{{ t(65) }}
          </button>
          <span class="signature">
            <template v-if="prenomNet">→ {{ prenomNet }}</template>
            <span v-else class="opacity-60">→ {{ t(8) }}…</span>
          </span>
        </div>
      </div>
      </div>
    </template>

    <template #footer>
      <!-- Toujours visible : le prénom et le partage ne défilent pas avec la carte -->
      <div class="actions">
      <input id="prenom" ref="champPrenom" v-model="prenom" type="text" maxlength="40" autocomplete="given-name" enterkeyhint="done" @keydown.enter="$event.target.blur()" :placeholder="t(59)"
        :aria-label="t(8)" class="champ" />

      <div class="envoi">
        <ShareNetwork v-if="peutPartager" network="whatsapp" :url="lien" title="E-Voeux" :description="descriptionPartage"
          media="https://e-voeux.web.app/partage-evoeux.jpg" class="wa-lien">
          <span class="bouton wa">{{ t(5) }} <i class="fab fa-whatsapp" aria-hidden="true"></i></span>
        </ShareNetwork>
        <button v-else type="button" class="bouton off indice wa-lien" @click="champPrenom?.focus()">{{ t(60) }}</button>

        <button type="button" class="bouton second" :disabled="!peutPartager" :title="t(61)" :aria-label="t(61)" @click="copier">
          <i class="fas fa-copy" aria-hidden="true"></i>
        </button>
        <ShareNetwork v-if="peutPartager" network="facebook" :url="lien" title="E-Voeux" :description="descriptionPartage"
          media="https://e-voeux.web.app/partage-evoeux.jpg" class="block" :aria-label="t(14)">
          <span class="bouton fb"><i class="fab fa-facebook" aria-hidden="true"></i></span>
        </ShareNetwork>
        <span v-else class="bouton off petit"><i class="fas fa-ban" aria-hidden="true"></i></span>
      </div>
      <p class="aide" aria-live="polite"><span v-if="copie">{{ t(63) }}</span></p>
      </div>
    </template>
  </ModalShell>
</template>

<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount } from "vue";
import CarteImage from "../fun/CarteImage.vue";
import ModalShell from "../fun/ModalShell.vue";
import { textesDataStore } from "@/stores";
import { getBrowserLanguage } from "@/js/functions/allFonctions";
import { CARTES, VOEUX_PAR_THEME, urlCarte as getImageUrl, urlMiniature } from "@/config/cartes";

defineEmits(["close"]);

const textesData = textesDataStore();
const t = (i) => textesData.getLocalizedText(i);
const LANGUES = ["fr", "en"];

const piste = ref(null);
const champPrenom = ref(null);
const courant = ref(0); // position de la carte affichée dans la galerie
const decalage = ref(0); // « changer le message » : décale le choix dans la liste du thème
const language = ref(getBrowserLanguage()); // langue du vœu : celle du navigateur par défaut
const prenom = ref("");
const copie = ref(false);

const carte = computed(() => CARTES[courant.value]);
const themeCourant = computed(() => carte.value.theme);
const imageIndex = computed(() => String(carte.value.id));

// Chaque carte a son message, propre à son thème (Noël ↔ Nouvel An) ; « Changer le message » en propose un autre.
const voeuxIndex = computed(() => {
  const liste = VOEUX_PAR_THEME[themeCourant.value];
  const rang = CARTES.filter((c) => c.theme === themeCourant.value).findIndex((c) => c.id === carte.value.id);
  return String(liste[(rang + decalage.value) % liste.length]);
});
const texteVoeu = computed(() => textesData.getVoeuxText(parseInt(voeuxIndex.value, 10) - 1, language.value));

const prenomNet = computed(() => prenom.value.trim());
const peutPartager = computed(() => prenomNet.value !== "");

const lien = computed(
  () =>
    `https://e-voeux.web.app/?m=${imageIndex.value}&v=${voeuxIndex.value}&l=${language.value}&p=${encodeURIComponent(prenomNet.value)}&s=1`
);
const descriptionPartage = computed(() =>
  language.value === "en"
    ? `A wish is waiting for you from ${prenomNet.value} to celebrate Christmas and the New Year! Open the link to read it.`
    : `Un vœu vous attend de la part de ${prenomNet.value} pour célébrer Noël et le Nouvel An ! Ouvrez le lien pour le découvrir.`
);

// Seules la carte affichée et ses voisines chargent l'image complète ; les autres restent en vignette (économie de données).
const proche = (i) => Math.abs(i - courant.value) <= 1;

watch(courant, () => (decalage.value = 0));

// Téléphone tourné ou fenêtre redimensionnée : la carte choisie reste affichée, bien centrée.
let largeur = 0;
let observateur;
onMounted(() => {
  largeur = piste.value.clientWidth;
  observateur = new ResizeObserver(() => {
    const p = piste.value;
    if (!p || p.clientWidth === largeur) return;
    largeur = p.clientWidth;
    p.scrollTo({ left: courant.value * largeur, behavior: "instant" });
  });
  observateur.observe(piste.value);
});
onBeforeUnmount(() => observateur?.disconnect());

function surDefilement() {
  const p = piste.value;
  if (p?.clientWidth && p.clientWidth === largeur) courant.value = Math.min(CARTES.length - 1, Math.max(0, Math.round(p.scrollLeft / p.clientWidth)));
}
function aller(i) {
  const p = piste.value;
  if (!p || i < 0 || i > CARTES.length - 1) return;
  const calme = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  p.scrollTo({ left: i * p.clientWidth, behavior: calme ? "auto" : "smooth" });
}
function autreMessage() {
  decalage.value++;
}

let minuteur;
async function copier() {
  if (!peutPartager.value) return;
  try {
    await navigator.clipboard.writeText(lien.value);
  } catch {
    const tmp = document.createElement("input");
    tmp.value = lien.value;
    document.body.appendChild(tmp);
    tmp.select();
    document.execCommand("copy");
    tmp.remove();
  }
  copie.value = true;
  clearTimeout(minuteur);
  minuteur = setTimeout(() => (copie.value = false), 2000);
}
</script>

<style scoped>
.galerie { position: relative; overflow: hidden; border-radius: 1rem; background: #0f172a; box-shadow: 0 6px 20px rgb(15 23 42 / 0.25); }
.piste { display: flex; overflow-x: auto; scroll-snap-type: x mandatory; scrollbar-width: none; -webkit-overflow-scrolling: touch; outline: none; }
.piste::-webkit-scrollbar { display: none; }
.slide { flex: none; width: 100%; scroll-snap-align: center; scroll-snap-stop: always; }
.visuel { width: 100%; height: clamp(9rem, 100vh - 28.5rem, 19rem); height: clamp(9rem, 100dvh - 28.5rem, 19rem); }
.piste:focus-visible { outline: 2px solid #2563eb; outline-offset: -2px; }

.theme { position: absolute; left: 0.6rem; top: 0.6rem; padding: 0.15rem 0.6rem; font-size: 0.72rem; font-weight: 600; color: #fff; border-radius: 9999px; background: rgb(15 23 42 / 0.55); backdrop-filter: blur(4px); pointer-events: none; }
.langues { position: absolute; top: 0.6rem; right: 0.6rem; display: inline-flex; padding: 0.15rem; border-radius: 9999px; background: rgb(15 23 42 / 0.55); backdrop-filter: blur(4px); }
.langue { min-width: 2.4rem; min-height: 2rem; padding: 0 0.6rem; border-radius: 9999px; font-size: 0.7rem; font-weight: 600; color: #e2e8f0; }
.langue.actif { color: #0f172a; background: #fff; }

.fleche { position: absolute; top: 50%; display: grid; place-items: center; width: 2.75rem; height: 2.75rem; margin-top: -1.375rem; padding-bottom: 0.2rem; font-size: 2.1rem; font-weight: 300; line-height: 1; color: #fff; border-radius: 9999px; background: rgb(15 23 42 / 0.5); backdrop-filter: blur(4px); transition: 0.15s; }
.fleche:hover { background: rgb(15 23 42 / 0.75); }
.fleche.gauche { left: 0.5rem; }
.fleche.droite { right: 0.5rem; }

.points { display: flex; justify-content: center; gap: 0.3rem; margin: 0.6rem 0 0; }
.point { width: 0.4rem; height: 0.4rem; border-radius: 9999px; background: #cbd5e1; transition: 0.2s; }
.point.actif { width: 1.1rem; background: #2563eb; }

.creation { display: grid; gap: 0.6rem; }
.creation > * { min-width: 0; }
.message { padding: 0.7rem 0.9rem 0.5rem; text-align: center; border-radius: 0.9rem; background: #f8fafc; }
.message p { min-height: 4.2rem; font-size: 0.92rem; line-height: 1.5; color: #475569; }
.pied { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 0.4rem 0.75rem; margin-top: 0.4rem; }
.signature { max-width: 100%; margin-left: auto; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 0.85rem; font-style: italic; color: #64748b; }
.autre { display: inline-flex; flex: none; align-items: center; gap: 0.4rem; min-height: 2.75rem; padding: 0 0.9rem; font-size: 0.82rem; font-weight: 600; color: #1d4ed8; border: 1.5px solid #bfdbfe; border-radius: 9999px; background: #eff6ff; transition: 0.15s; }
.autre:hover { background: #dbeafe; }
.autre:active { transform: scale(0.96); }

.champ { width: 100%; min-width: 0; padding: 0.7rem 0.95rem; font-size: 1rem; color: #1e293b; border: 1.5px solid #e2e8f0; border-radius: 0.8rem; background: #f8fafc; }
.champ:focus { outline: none; border-color: #2563eb; background: #fff; box-shadow: 0 0 0 3px rgb(37 99 235 / 0.15); }

.champ::placeholder { font-size: 0.92rem; }
.actions { position: relative; display: grid; gap: 0.6rem; }
.envoi { display: flex; gap: 0.5rem; min-width: 0; }
.aide { position: absolute; bottom: calc(100% + 1.1rem); left: 0; right: 0; text-align: center; pointer-events: none; }
.aide span { display: inline-block; padding: 0.35rem 0.9rem; font-size: 0.8rem; font-weight: 600; color: #fff; border-radius: 9999px; background: #15803d; box-shadow: 0 4px 12px rgb(15 23 42 / 0.3); }
.wa-lien { display: block; flex: 1; min-width: 0; }
.bouton { display: flex; align-items: center; justify-content: center; gap: 0.5rem; width: 100%; min-height: 3rem; padding: 0 0.9rem; font-size: 0.9rem; font-weight: 600; line-height: 1.2; text-align: center; border-radius: 0.8rem; transition: 0.15s; }
.bouton.wa { color: #fff; background: #22c55e; }
.bouton.wa:hover { background: #16a34a; }
.bouton.fb { color: #fff; background: #2563eb; width: 3rem; padding: 0; }
.bouton.fb:hover { background: #1d4ed8; }
.bouton.second { color: #fff; background: #334155; width: 3rem; padding: 0; }
.bouton.second:hover:not(:disabled) { background: #0f172a; }
.bouton.second:disabled { opacity: 0.35; cursor: not-allowed; }
.bouton.off { color: #94a3b8; border: 1.5px dashed #cbd5e1; cursor: not-allowed; }
.bouton.off.indice { font-size: 0.78rem; font-weight: 500; color: #64748b; cursor: pointer; }
.bouton.off.petit { width: 3rem; padding: 0; }

@media (max-width: 359px) { .envoi:has(.indice) .petit { display: none; } }
@media (max-width: 575px) {
  .message { padding: 0.6rem 0.7rem 0.5rem; }
  .message p { min-height: 0; }
}
/* Téléphone couché : la carte à gauche, le message à droite, prénom et partage sur une seule ligne. */
@media (min-width: 576px) and (max-height: 500px) {
  .creation { grid-template-columns: 1fr 1fr; gap: 1rem; }
  .visuel { height: clamp(8rem, 47vh, 15rem); height: clamp(8rem, 47dvh, 15rem); }
  .points { margin-top: 0.4rem; }
  .message { display: flex; flex-direction: column; justify-content: center; }
  .message p { min-height: 0; }
  .actions { grid-template-columns: 1fr 1.2fr; }
}

.langue:focus-visible, .fleche:focus-visible, .autre:focus-visible, .bouton:focus-visible { outline: 2px solid #2563eb; outline-offset: 2px; }
</style>
