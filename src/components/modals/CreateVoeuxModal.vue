<template>
  <ModalShell persistent @close="$emit('close')">
    <template #header>
      <div class="flex items-center gap-2 text-lg font-semibold text-slate-700">
        <span aria-hidden="true">🎁</span>{{ t(18) }}
      </div>
    </template>

    <template #body>
      <!-- Aperçu en direct : c'est ce que la personne recevra -->
      <section class="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm" :aria-label="t(64)">
        <img :src="getImageUrl(imageIndex)" alt="" class="block h-40 w-full object-cover object-center sm:h-52" />
        <div class="px-4 py-3 text-center">
          <p class="text-sm leading-relaxed text-slate-600 sm:text-base">{{ texteVoeu(voeuxIndex) }}</p>
          <p class="mt-2 min-h-[1.5rem] text-right text-sm italic text-slate-400">
            <template v-if="prenomNet">→ {{ prenomNet }}</template>
            <span v-else class="opacity-60">→ {{ t(8) }}…</span>
          </p>
        </div>
      </section>

      <!-- 1. Carte -->
      <section class="mt-5">
        <h3 class="etiquette"><span class="num">1</span>{{ t(56) }}</h3>
        <div class="onglets" role="tablist">
          <button v-for="o in ONGLETS" :key="o.theme" type="button" role="tab"
            :aria-selected="onglet === o.theme" :class="['onglet', { actif: onglet === o.theme }]"
            @click="choisirOnglet(o.theme)">
            {{ o.icone }} {{ t(o.texte) }}
          </button>
        </div>
        <div class="vignettes" role="radiogroup" :aria-label="t(56)">
          <button v-for="(c, i) in cartesAffichees" :key="c.id" type="button" role="radio"
            :aria-checked="imageIndex === String(c.id)" :aria-label="`${t(54)} ${i + 1}`"
            :class="['vignette', { choisie: imageIndex === String(c.id) }]" @click="imageIndex = String(c.id)">
            <img :src="urlMiniature(c.id)" alt="" loading="lazy" draggable="false" />
          </button>
        </div>
      </section>

      <!-- 2. Message -->
      <section class="mt-5">
        <div class="flex items-center justify-between gap-3">
          <h3 class="etiquette mb-0"><span class="num">2</span>{{ t(57) }}</h3>
          <div class="langues" role="radiogroup" :aria-label="t(58)">
            <button v-for="l in LANGUES" :key="l.code" type="button" role="radio" :aria-checked="language === l.code"
              :class="['langue', { actif: language === l.code }]" @click="language = l.code">{{ l.label }}</button>
          </div>
        </div>
        <ul class="messages" role="radiogroup" :aria-label="t(57)">
          <li v-for="n in voeuxMenu" :key="n">
            <button type="button" role="radio" :aria-checked="voeuxIndex === n"
              :class="['message', { choisi: voeuxIndex === n }]" @click="voeuxIndex = n">
              <span class="coche" aria-hidden="true">{{ voeuxIndex === n ? "✓" : "" }}</span>
              <span class="texte">{{ texteVoeu(n) }}</span>
            </button>
          </li>
        </ul>
      </section>

      <!-- 3. Prénom -->
      <section class="mt-5">
        <label for="prenom" class="etiquette"><span class="num">3</span>{{ t(59) }}</label>
        <input id="prenom" v-model="prenom" type="text" maxlength="40" autocomplete="given-name" :placeholder="t(8)"
          class="champ" />
      </section>

      <!-- 4. Partage -->
      <section class="mt-5 rounded-2xl bg-slate-50 p-3">
        <div class="lien">
          <input id="lienv" type="text" readonly :value="peutPartager ? lien : ''" :placeholder="t(60)" class="lien-champ"
            aria-label="Link" @focus="$event.target.select()" />
          <button type="button" class="copier" :disabled="!peutPartager" @click="copier">
            <i class="fas fa-copy" aria-hidden="true"></i>
            <span class="hidden sm:inline">{{ t(61) }}</span>
          </button>
        </div>
        <p class="mt-1 h-5 text-xs" aria-live="polite">
          <span v-if="copie" class="text-green-600">{{ t(63) }}</span>
          <span v-else-if="!peutPartager" class="text-slate-400">{{ t(60) }}</span>
        </p>

        <div class="mt-1 grid grid-cols-1 gap-2 sm:grid-cols-2">
          <ShareNetwork v-if="peutPartager" network="whatsapp" :url="lien" title="E-Voeux" :description="descriptionPartage"
            media="https://e-voeux.web.app/evoeux.jpg" class="block">
            <span class="partage wa">{{ t(5) }} <i class="fab fa-whatsapp" aria-hidden="true"></i></span>
          </ShareNetwork>
          <span v-else class="partage off">{{ t(5) }} <i class="fas fa-ban" aria-hidden="true"></i></span>

          <ShareNetwork v-if="peutPartager" network="facebook" :url="lien" title="E-Voeux" :description="descriptionPartage"
            media="https://e-voeux.web.app/evoeux.jpg" class="block">
            <span class="partage fb">{{ t(14) }} <i class="fab fa-facebook" aria-hidden="true"></i></span>
          </ShareNetwork>
          <span v-else class="partage off">{{ t(14) }} <i class="fas fa-ban" aria-hidden="true"></i></span>
        </div>

        <button v-if="peutPartager && partageNatif" type="button" class="partage natif mt-2 w-full" @click="partagerNatif">
          {{ t(62) }}
        </button>
      </section>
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

const ONGLETS = [
  { theme: "noel", icone: "🎄", texte: 52 },
  { theme: "an", icone: "🎆", texte: 53 },
];
const LANGUES = [
  { code: "fr", label: "Français" },
  { code: "en", label: "English" },
];

const imageIndex = ref("1");
const onglet = ref(themeDeCarte("1"));
const language = ref(getBrowserLanguage()); // langue du vœu proposée par défaut : celle du navigateur
const voeuxIndex = ref(String(VOEUX_PAR_THEME[onglet.value][0]));
const prenom = ref("");
const copie = ref(false);

const cartesAffichees = computed(() => CARTES.filter((c) => c.theme === onglet.value));
// Les vœux proposés suivent le thème de la carte choisie (Noël ↔ Nouvel An).
const voeuxMenu = computed(() => VOEUX_PAR_THEME[themeDeCarte(imageIndex.value)].map(String));
const prenomNet = computed(() => prenom.value.trim());
const peutPartager = computed(() => prenomNet.value !== "");
const partageNatif = typeof navigator !== "undefined" && typeof navigator.share === "function";

const lien = computed(
  () =>
    `https://e-voeux.web.app/?m=${imageIndex.value}&v=${voeuxIndex.value}&l=${language.value}&p=${encodeURIComponent(prenomNet.value)}&s=1`
);
const descriptionPartage = computed(() =>
  language.value === "en"
    ? `A wish is waiting for you from ${prenomNet.value} to celebrate Christmas and the New Year! Open the link to read it.`
    : `Un vœu vous attend de la part de ${prenomNet.value} pour célébrer Noël et le Nouvel An ! Ouvrez le lien pour le découvrir.`
);

function texteVoeu(numero) {
  return textesData.getVoeuxText(parseInt(numero, 10) - 1, language.value);
}

function choisirOnglet(theme) {
  if (onglet.value === theme) return;
  onglet.value = theme;
  // On passe directement à la première carte du thème : image et message restent assortis.
  imageIndex.value = String(CARTES.find((c) => c.theme === theme).id);
}

// Si le thème de la carte change, on propose un message du même thème.
watch(voeuxMenu, (liste) => {
  if (!liste.includes(voeuxIndex.value)) voeuxIndex.value = liste[0];
});

let minuteur;
async function copier() {
  if (!peutPartager.value) return;
  try {
    await navigator.clipboard.writeText(lien.value);
  } catch {
    const champ = document.getElementById("lienv");
    champ?.select();
    document.execCommand("copy");
  }
  copie.value = true;
  clearTimeout(minuteur);
  minuteur = setTimeout(() => (copie.value = false), 2000);
}

function partagerNatif() {
  navigator.share({ title: "E-Voeux", text: descriptionPartage.value, url: lien.value }).catch(() => {});
}
</script>

<style scoped>
.etiquette { display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.5rem; font-size: 0.875rem; font-weight: 600; color: #334155; }
.num { display: inline-grid; place-items: center; width: 1.4rem; height: 1.4rem; border-radius: 9999px; font-size: 0.75rem; color: #fff; background: linear-gradient(135deg, #16a34a, #2563eb); }

.onglets { display: inline-flex; padding: 0.2rem; border-radius: 9999px; background: #f1f5f9; }
.onglet { padding: 0.35rem 0.9rem; border-radius: 9999px; font-size: 0.8rem; color: #64748b; transition: 0.15s; }
.onglet.actif { color: #0f172a; font-weight: 600; background: #fff; box-shadow: 0 1px 3px rgb(0 0 0 / 0.15); }

.vignettes { display: flex; gap: 0.5rem; margin-top: 0.6rem; padding: 0.25rem; overflow-x: auto; scroll-snap-type: x proximity; -webkit-overflow-scrolling: touch; }
.vignette { flex: none; width: 5.5rem; height: 3.6rem; padding: 0; overflow: hidden; border: 2px solid transparent; border-radius: 0.75rem; background: #e2e8f0; scroll-snap-align: start; transition: 0.15s; opacity: 0.8; }
.vignette img { display: block; width: 100%; height: 100%; object-fit: cover; }
.vignette:hover { opacity: 1; }
.vignette.choisie { opacity: 1; border-color: #2563eb; box-shadow: 0 0 0 3px rgb(37 99 235 / 0.25); }

.langues { display: inline-flex; padding: 0.15rem; border-radius: 9999px; background: #f1f5f9; }
.langue { padding: 0.25rem 0.7rem; border-radius: 9999px; font-size: 0.75rem; color: #64748b; }
.langue.actif { color: #0f172a; font-weight: 600; background: #fff; box-shadow: 0 1px 3px rgb(0 0 0 / 0.15); }

.messages { display: grid; gap: 0.4rem; max-height: 13rem; margin-top: 0.6rem; padding: 0.15rem; overflow-y: auto; list-style: none; }
.message { display: flex; align-items: flex-start; gap: 0.6rem; width: 100%; padding: 0.55rem 0.7rem; text-align: left; border: 1.5px solid #e2e8f0; border-radius: 0.75rem; background: #fff; transition: 0.15s; }
.message:hover { border-color: #93c5fd; }
.message.choisi { border-color: #2563eb; background: #eff6ff; }
.coche { display: grid; flex: none; place-items: center; width: 1.1rem; height: 1.1rem; margin-top: 0.1rem; font-size: 0.7rem; color: #fff; border: 1.5px solid #cbd5e1; border-radius: 9999px; }
.message.choisi .coche { border-color: #2563eb; background: #2563eb; }
.texte { font-size: 0.8rem; line-height: 1.35; color: #475569; display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; }

.champ { width: 100%; padding: 0.7rem 0.9rem; font-size: 0.95rem; color: #1e293b; border: 1.5px solid #e2e8f0; border-radius: 0.75rem; background: #f8fafc; }
.champ:focus { outline: none; border-color: #2563eb; background: #fff; box-shadow: 0 0 0 3px rgb(37 99 235 / 0.15); }

.lien { display: flex; gap: 0.5rem; }
.lien-champ { flex: 1; min-width: 0; padding: 0.6rem 0.75rem; font-size: 0.75rem; color: #334155; border: 1.5px solid #e2e8f0; border-radius: 0.75rem; background: #fff; text-overflow: ellipsis; }
.lien-champ::placeholder { color: #94a3b8; }
.copier { display: inline-flex; flex: none; align-items: center; gap: 0.4rem; padding: 0 0.9rem; font-size: 0.8rem; font-weight: 600; color: #fff; border-radius: 0.75rem; background: #334155; transition: 0.15s; }
.copier:hover:not(:disabled) { background: #0f172a; }
.copier:disabled { opacity: 0.35; cursor: not-allowed; }

.partage { display: flex; align-items: center; justify-content: center; gap: 0.5rem; width: 100%; min-height: 2.9rem; padding: 0 0.75rem; font-size: 0.875rem; font-weight: 600; border-radius: 0.75rem; transition: 0.15s; }
.partage.wa { color: #fff; background: #22c55e; }
.partage.wa:hover { background: #16a34a; }
.partage.fb { color: #fff; background: #2563eb; }
.partage.fb:hover { background: #1d4ed8; }
.partage.off { color: #94a3b8; border: 1.5px dashed #cbd5e1; cursor: not-allowed; }
.partage.natif { color: #334155; background: #fff; border: 1.5px solid #cbd5e1; }

.fermer { width: 100%; padding: 0.7rem; font-weight: 600; color: #475569; border-radius: 0.75rem; background: #f1f5f9; transition: 0.15s; }
.fermer:hover { background: #e2e8f0; }

.vignette:focus-visible, .message:focus-visible, .onglet:focus-visible, .langue:focus-visible, .copier:focus-visible, .fermer:focus-visible { outline: 2px solid #2563eb; outline-offset: 2px; }
</style>
