<template>
  <ModalShell persistent @close="$emit('close')">
    <template #header>
      <div class="flex items-center gap-2 text-lg font-semibold text-slate-700">
        <span aria-hidden="true">🎁</span>{{ t(18) }}
      </div>
    </template>

    <template #body>
      <!-- Aperçu : c'est ce que la personne recevra -->
      <section class="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm" :aria-label="t(64)">
        <div class="relative">
          <img :src="getImageUrl(imageIndex)" alt="" class="block h-40 w-full object-cover object-center sm:h-44" />
          <div class="langues" role="radiogroup" aria-label="Language">
            <button v-for="l in LANGUES" :key="l" type="button" role="radio" :aria-checked="language === l"
              :class="['langue', { actif: language === l }]" @click="language = l">{{ l.toUpperCase() }}</button>
          </div>
        </div>
        <div class="px-4 py-3 text-center">
          <p class="text-sm leading-relaxed text-slate-600 sm:text-base">{{ texteVoeu }}</p>
          <p class="mt-2 text-right text-sm italic text-slate-400">
            <template v-if="prenomNet">→ {{ prenomNet }}</template>
            <span v-else class="opacity-60">→ {{ t(8) }}…</span>
          </p>
        </div>
      </section>

      <!-- Carte : un geste pour changer, le message suit -->
      <div class="vignettes" role="radiogroup" :aria-label="t(56)">
        <button v-for="(c, i) in CARTES" :key="c.id" type="button" role="radio"
          :aria-checked="imageIndex === String(c.id)" :aria-label="`${t(54)} ${i + 1}`"
          :class="['vignette', { choisie: imageIndex === String(c.id) }]" @click="imageIndex = String(c.id)">
          <img :src="urlMiniature(c.id)" alt="" loading="lazy" draggable="false" />
        </button>
      </div>

      <button type="button" class="autre" @click="autreMessage">🔀 {{ t(65) }}</button>

      <!-- Prénom -->
      <input id="prenom" v-model="prenom" type="text" maxlength="40" autocomplete="given-name" :placeholder="t(59)"
        :aria-label="t(8)" class="champ" />

      <!-- Envoi -->
      <div class="envoi">
        <ShareNetwork v-if="peutPartager" network="whatsapp" :url="lien" title="E-Voeux" :description="descriptionPartage"
          media="https://e-voeux.web.app/evoeux.jpg" class="wa-lien">
          <span class="bouton wa">{{ t(5) }} <i class="fab fa-whatsapp" aria-hidden="true"></i></span>
        </ShareNetwork>
        <span v-else class="bouton off wa-lien">{{ t(5) }} <i class="fas fa-ban" aria-hidden="true"></i></span>

        <button type="button" class="bouton second" :disabled="!peutPartager" :title="t(61)" :aria-label="t(61)" @click="copier">
          <i class="fas fa-copy" aria-hidden="true"></i>
        </button>
        <ShareNetwork v-if="peutPartager" network="facebook" :url="lien" title="E-Voeux" :description="descriptionPartage"
          media="https://e-voeux.web.app/evoeux.jpg" class="block" :aria-label="t(14)">
          <span class="bouton fb"><i class="fab fa-facebook" aria-hidden="true"></i></span>
        </ShareNetwork>
        <span v-else class="bouton off"><i class="fas fa-ban" aria-hidden="true"></i></span>
      </div>
      <p class="mt-2 h-4 text-center text-xs" aria-live="polite">
        <span v-if="copie" class="text-green-600">{{ t(63) }}</span>
        <span v-else-if="!peutPartager" class="text-slate-400">{{ t(60) }}</span>
      </p>
    </template>

    <template #footer>
      <button type="button" class="fermer" @click="$emit('close')">{{ t(9) }}</button>
    </template>
  </ModalShell>
</template>

<script setup>
import { ref, computed, watch } from "vue";
import ModalShell from "../fun/ModalShell.vue";
import { textesDataStore } from "@/stores";
import { getBrowserLanguage } from "@/js/functions/allFonctions";
import { CARTES, VOEUX_PAR_THEME, urlCarte as getImageUrl, urlMiniature, themeDeCarte } from "@/config/cartes";

defineEmits(["close"]);

const textesData = textesDataStore();
const t = (i) => textesData.getLocalizedText(i);
const LANGUES = ["fr", "en"];

const imageIndex = ref("1");
const language = ref(getBrowserLanguage()); // langue du vœu : celle du navigateur par défaut
const voeuxIndex = ref(String(VOEUX_PAR_THEME[themeDeCarte("1")][0]));
const prenom = ref("");
const copie = ref(false);

// Les messages proposés suivent le thème de la carte (Noël ↔ Nouvel An).
const voeuxMenu = computed(() => VOEUX_PAR_THEME[themeDeCarte(imageIndex.value)].map(String));
const prenomNet = computed(() => prenom.value.trim());
const peutPartager = computed(() => prenomNet.value !== "");
const texteVoeu = computed(() => textesData.getVoeuxText(parseInt(voeuxIndex.value, 10) - 1, language.value));

const lien = computed(
  () =>
    `https://e-voeux.web.app/?m=${imageIndex.value}&v=${voeuxIndex.value}&l=${language.value}&p=${encodeURIComponent(prenomNet.value)}&s=1`
);
const descriptionPartage = computed(() =>
  language.value === "en"
    ? `A wish is waiting for you from ${prenomNet.value} to celebrate Christmas and the New Year! Open the link to read it.`
    : `Un vœu vous attend de la part de ${prenomNet.value} pour célébrer Noël et le Nouvel An ! Ouvrez le lien pour le découvrir.`
);

// Changer de carte change de thème au besoin : on passe alors à un message du même thème.
watch(voeuxMenu, (liste) => {
  if (!liste.includes(voeuxIndex.value)) voeuxIndex.value = liste[0];
});

function autreMessage() {
  const liste = voeuxMenu.value;
  voeuxIndex.value = liste[(liste.indexOf(voeuxIndex.value) + 1) % liste.length];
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
.langues { position: absolute; top: 0.5rem; right: 0.5rem; display: inline-flex; padding: 0.15rem; border-radius: 9999px; background: rgb(15 23 42 / 0.55); backdrop-filter: blur(4px); }
.langue { padding: 0.15rem 0.6rem; border-radius: 9999px; font-size: 0.7rem; font-weight: 600; color: #e2e8f0; }
.langue.actif { color: #0f172a; background: #fff; }

.vignettes { display: flex; gap: 0.5rem; margin-top: 0.9rem; padding: 0.3rem; overflow-x: auto; scroll-snap-type: x proximity; -webkit-overflow-scrolling: touch; }
.vignette { flex: none; width: 5rem; height: 3.3rem; padding: 0; overflow: hidden; border: 2px solid transparent; border-radius: 0.7rem; background: #e2e8f0; scroll-snap-align: start; transition: 0.15s; opacity: 0.75; }
.vignette img { display: block; width: 100%; height: 100%; object-fit: cover; }
.vignette:hover { opacity: 1; }
.vignette.choisie { opacity: 1; border-color: #2563eb; box-shadow: 0 0 0 3px rgb(37 99 235 / 0.25); }

.autre { display: block; margin: 0.4rem auto 0; padding: 0.35rem 0.9rem; font-size: 0.8rem; color: #475569; border-radius: 9999px; background: #f1f5f9; transition: 0.15s; }
.autre:hover { background: #e2e8f0; }

.champ { width: 100%; margin-top: 0.9rem; padding: 0.75rem 0.95rem; font-size: 1rem; color: #1e293b; border: 1.5px solid #e2e8f0; border-radius: 0.8rem; background: #f8fafc; }
.champ:focus { outline: none; border-color: #2563eb; background: #fff; box-shadow: 0 0 0 3px rgb(37 99 235 / 0.15); }

.envoi { display: flex; gap: 0.5rem; margin-top: 0.75rem; }
.wa-lien { display: block; flex: 1; min-width: 0; }
.bouton { display: flex; align-items: center; justify-content: center; gap: 0.5rem; width: 100%; min-height: 3rem; padding: 0 0.9rem; font-size: 0.9rem; font-weight: 600; border-radius: 0.8rem; transition: 0.15s; }
.bouton.wa { color: #fff; background: #22c55e; }
.bouton.wa:hover { background: #16a34a; }
.bouton.fb { color: #fff; background: #2563eb; width: 3rem; padding: 0; }
.bouton.fb:hover { background: #1d4ed8; }
.bouton.second { color: #fff; background: #334155; width: 3rem; padding: 0; }
.bouton.second:hover:not(:disabled) { background: #0f172a; }
.bouton.second:disabled { opacity: 0.35; cursor: not-allowed; }
.bouton.off { color: #94a3b8; border: 1.5px dashed #cbd5e1; cursor: not-allowed; }
span.bouton.off:not(.wa-lien) { width: 3rem; padding: 0; }

.fermer { width: 100%; padding: 0.7rem; font-weight: 600; color: #475569; border-radius: 0.75rem; background: #f1f5f9; transition: 0.15s; }
.fermer:hover { background: #e2e8f0; }

.vignette:focus-visible, .langue:focus-visible, .autre:focus-visible, .bouton:focus-visible, .fermer:focus-visible { outline: 2px solid #2563eb; outline-offset: 2px; }
</style>
