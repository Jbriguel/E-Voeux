<script>
import pageFooter from "@/components/pageComponents/pageFooter.vue";
import pageHeader from "@/components/pageComponents/pageHeader.vue";
import { ref, reactive, watchEffect, computed } from "vue";
import createvoeuxbtn from "@/components/buttons/createvoeuxbtn.vue";
import Loading from "vue-loading-overlay";
import "vue-loading-overlay/dist/css/index.css";
import { getVoeuxFormOnline, saveVoeux, printTime } from "../js/firebase/firbaseFunctions";
import linkCopyModal from "../components/modals/linkCopyModal.vue";

import { textesDataStore } from "@/stores";
import { CARTES, urlCarte as getImageUrl } from "@/config/cartes";
export default {
  name: "AddUserView",
  props: {},

  setup(props) {
    const targetRef = ref(null);
    const textesData = ref(textesDataStore());
    const imageIndex = ref("1");
    const prenom = ref("");
    const monVoeux = ref("");


    return { getImageUrl, cartesNoel: CARTES.filter((c) => c.theme === "noel"), cartesAn: CARTES.filter((c) => c.theme === "an"), imageIndex, prenom, monVoeux,textesData };
  },
  mounted() {},
  data() {
    return {
      showLoader: false,
      showLink: false,
      erreurEnvoi: false,
      erreurChamps: false,
      isLoading: false,
      fullPage: true,
      idVoeux: new Date().toLocaleTimeString(),
      lienPartage: "https://",
    };
  },

  components: {
    pageFooter,
    pageHeader,
    createvoeuxbtn,
    Loading,
    linkCopyModal,
  },
  watch: {
    prenom() { this.erreurChamps = false; },
    monVoeux() { this.erreurChamps = false; },
  },
  methods: {
//  e.preventDefault();
checkForm: async function (e) {
  if (this.isLoading) return;
  this.erreurChamps = false;
  if (this.prenom.trim() !== "" && this.monVoeux.trim() !== "") { 
    this.isLoading = true;
    this.erreurEnvoi = false;
    // Identifiant sûr pour Firestore et l'URL : lettres et chiffres uniquement (pas de / & # ? espaces)
    this.idVoeux = (this.prenom.trim().replace(/[^\p{L}\p{N}]/gu, '') || "voeu") + "." + printTime();
    try {
      let value = await saveVoeux(this.idVoeux, this.monVoeux, this.prenom, this.imageIndex);
      if (value !== null) {
        //this.idVoeux = value;
        this.showLink = true;
         console.log("idVoeuxf : ", this.idVoeux);
      } else {
        this.showLink = false;
        this.erreurEnvoi = true;
        console.log("erreur idVoeux : ");
      }
    } catch (error) {
      console.error("Erreur lors de la sauvegarde des vœux :", error);
      this.showLink = false;
      this.erreurEnvoi = true;
    } finally {
      console.log("ended "); 
      this.isLoading = false;
    }
  } else {
    this.erreurChamps = true;
    this.isLoading = false;
  }
},
    submit() {
      let loader = this.$loading.show({
        // Optional parameters
        container: this.fullPage ? null : this.$refs.formContainer,
        canCancel: true,
        onCancel: this.onCancel,
      });
      // simulate AJAX
      setTimeout(() => {
        loader.hide();
      }, 5000);
    },
    genereLien() {
      this.lienPartage = `https://e-voeux.web.app/?m=${this.imageIndex}&v=202&l=en&p=${encodeURIComponent(this.prenom)}&s=${encodeURIComponent(this.idVoeux)}`;

      return this.lienPartage;
    },
    onCancel() {
      console.log("User cancelled the loader.");
    },
  },
};
</script>

<template>
  <linkCopyModal  :link="genereLien()" v-if="showLink==true" @close="showLink=false" :prenom="prenom" />
  <section class="w-full h-full py-5 m-0 bg-transparent relative">
    <img
      src="@/assets/images/bg/bg_6.webp"
      loading="lazy"
      alt="Photo"
      class="fixed inset-0 h-full w-full object-cover object-center"
    />


    <div class="fixed inset-0 bg-slate-900/25 pointer-events-none"></div>
    <!-- <div class="snow mix-blend-multiply absolute inset-0 bg-slate-900 bg-opacity-30">
      <div></div>
    </div> -->
    <div class="h-full w-full flex flex-col bg-transparent z-10 relative">
      <header>
        <nav
          class="fixed top-0 z-20 flex w-full items-center justify-between bg-gray-900/40 p-1 text-white backdrop-blur-md"
        >
          <span class="navbar-brand text-white-50 font-medium ml-3"
            ><i class="fab fa-edge"></i>-<i class="fab fa-vimeo-v"></i>oeux</span
          >
          <a
            class="inline-block mx-8 my-1 mr-4 text-xs font-medium text-center uppercase align-middle"
            href="/"
          >
            <button
              class="px-6 py-2 font-medium text-blue-100 rounded bg-gradient-to-br from-red-600 to-red-400"
            >
            {{ textesData.getLocalizedText(25) }}
            </button></a
          >
        </nav>
      </header>
      <main  >
         
        <div class="mt-5 md:p-4 p-2 bg-transparent flex items-center justify-center">
          <div class="w-full mx-auto">
            <h1
              class="topText text-center bg-gradient-to-r from-green-300 via-blue-200 to-purple-200 bg-clip-text text-3xl font-extrabold text-transparent sm:text-5xl"
            >
            {{ textesData.getLocalizedText(20) }}
            </h1>
            <p class="my-4 text-center text-white md:text-lg text-md">
              <span class="font-medium text-center"
                > {{ textesData.getLocalizedText(21) }}</span
              >
            </p>
            <!--  -->
            <div class="mx-auto grid max-w-5xl gap-6 xl:grid-cols-5">
              <!-- Aperçu en direct de la carte -->
              <div class="xl:col-span-2">
                <div class="relative overflow-hidden rounded-2xl border border-white/30 shadow-2xl">
                  <img
                    :src="getImageUrl(imageIndex)"
                    alt=""
                    class="block h-72 w-full object-cover object-center xl:h-96"
                  />
                  <div class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/55 to-transparent px-4 pb-3 pt-12 text-white">
                    <p class="line-clamp-4 text-center text-sm leading-snug">
                      {{ monVoeux.trim() || textesData.getLocalizedText(22) }}
                    </p>
                    <p v-if="prenom.trim()" class="mt-1 text-right text-xs italic opacity-90">→ {{ prenom }}</p>
                  </div>
                </div>
              </div>

              <!-- Formulaire -->
              <div class="xl:col-span-3">
                <form
                  novalidate
                  class="space-y-4 rounded-2xl border border-white/20 bg-slate-900/50 p-4 shadow-xl backdrop-blur-md sm:p-6"
                  @submit.prevent="checkForm"
                >
                  <div class="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label for="imagesListe" class="mb-1 block text-sm text-slate-100">{{ textesData.getLocalizedText(6) }}</label>
                      <select
                        id="imagesListe"
                        v-model="imageIndex"
                        class="w-full rounded-lg border-transparent bg-gray-100 px-4 py-3 text-sm text-slate-700 focus:border-blue-400 focus:ring focus:ring-blue-300/40"
                      >
                        <optgroup :label="textesData.getLocalizedText(52)">
                          <option v-for="(c, i) in cartesNoel" :key="c.id" :value="String(c.id)">{{ textesData.getLocalizedText(54) }} {{ i + 1 }}</option>
                        </optgroup>
                        <optgroup :label="textesData.getLocalizedText(53)">
                          <option v-for="(c, i) in cartesAn" :key="c.id" :value="String(c.id)">{{ textesData.getLocalizedText(54) }} {{ i + 1 }}</option>
                        </optgroup>
                      </select>
                    </div>
                    <div>
                      <label for="prenom" class="mb-1 block text-sm text-slate-100">{{ textesData.getLocalizedText(8) }}</label>
                      <input
                        v-model="prenom"
                        id="prenom"
                        type="text"
                        maxlength="40"
                        autocomplete="given-name"
                        :placeholder="textesData.getLocalizedText(8)"
                        class="w-full rounded-lg border-transparent bg-gray-100 px-4 py-3 text-sm text-slate-700 placeholder-gray-400/70 focus:border-blue-400 focus:ring focus:ring-blue-300/40"
                      />
                    </div>
                  </div>

                  <div>
                    <label for="monVoeux" class="sr-only">{{ textesData.getLocalizedText(22) }}</label>
                    <textarea
                      id="monVoeux"
                      v-model="monVoeux"
                      maxlength="500"
                      :placeholder="textesData.getLocalizedText(22)"
                      class="block h-48 w-full rounded-lg border-transparent bg-gray-100 px-4 py-3 text-sm text-slate-700 placeholder-gray-400/70 focus:border-blue-400 focus:ring focus:ring-blue-300/40"
                    ></textarea>
                    <div class="mt-1 flex items-start justify-between gap-3 text-xs text-gray-200">
                      <p>{{ textesData.getLocalizedText(23) }}</p>
                      <span class="shrink-0 tabular-nums" aria-live="off">{{ monVoeux.length }}/500</span>
                    </div>
                  </div>

                  <p
                    v-if="erreurChamps || erreurEnvoi"
                    class="mx-auto w-fit rounded-md bg-red-900/80 px-3 py-1 text-center font-medium text-white"
                    role="alert"
                  >
                    {{ textesData.getLocalizedText(erreurChamps ? 37 : 26) }}
                  </p>

                  <div class="text-center">
                    <button
                      type="submit"
                      :disabled="isLoading"
                      class="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-b from-red-500 to-rose-700 px-6 py-3 font-semibold text-white shadow-lg transition hover:brightness-110 active:scale-95 disabled:cursor-wait disabled:opacity-70 sm:w-auto"
                    >
                      <svg v-if="isLoading" class="h-5 w-5 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="3" opacity="0.3" />
                        <path d="M21 12a9 9 0 00-9-9" stroke="currentColor" stroke-width="3" stroke-linecap="round" />
                      </svg>
                      {{ textesData.getLocalizedText(isLoading ? 38 : 24) }}
                    </button>
                  </div>
                </form>
              </div>
            </div>

            <!--  -->
          </div>
        </div>
      </main>
      <!-- <createvoeuxbtn /> -->
      <div class="h-14" aria-hidden="true"></div>
      <pageFooter class="fixed bottom-0"/>
    </div>
  </section>

  
</template>

<style>
@import url("https://fonts.googleapis.com/css2?family=Mountains+of+Christmas&display=swap");
.topText {
  font-family: "Mountains of Christmas", serif;
}



</style>
