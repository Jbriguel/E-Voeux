<script>
import pageFooter from "@/components/pageComponents/pageFooter.vue";
import pageHeader from "@/components/pageComponents/pageHeader.vue";
import { FwbButton, FwbModal } from "flowbite-vue";
import { ref, reactive, watchEffect, onMounted, computed } from "vue";
import CreateVoeuxModal from "@/components/modals/CreateVoeuxModal.vue";
import showVoeuxModalVue from "../components/modals/showVoeuxModal.vue";
import showPersoVoeuxModal from "../components/modals/showPersoVoeuxModal.vue";
import createvoeuxbtn from "@/components/buttons/createvoeuxbtn.vue";
import {
  getVoeuxFormOnline,
  getVoeuxData,
} from "../js/firebase/firbaseFunctions";
import adsCard from "../components/cards/adsCard.vue";
import pubCardVue from "../components/pubCard.vue";
import { RouterLink, RouterView, useRoute, useRouter } from "vue-router";
import { voeuxData } from "../js/firebase/voeuxConverter";
import { textesDataStore } from "../stores";
import { ANNEE } from "../config/saison";
import { apresMinuit } from "../config/horloge";
import CompteARebours from "../components/fun/CompteARebours.vue";
import KodaPromo from "../components/fun/KodaPromo.vue";
export default {
  name: "Accueil",
  props: {},
  setup(props) {
    const textesData = ref(textesDataStore());
    const router = useRouter();
    const route = useRoute();

    const isShowModal = ref(false);
    const imageIndex = ref("1");
    const voeuxIndex = ref("1");
    const lang = ref("fr");
    const prenom = ref("");
    const contenu_VoeuxPerso = ref("");
    const showVoeux = ref(false);
    const showVoeux3 = ref(false);

    function closeModal() {
      isShowModal.value = false;
    }
    function showModal() {
      isShowModal.value = true;
    }

    function closeModal2() {
      showVoeux.value = false;
      imageIndex.value = "";
      voeuxIndex.value = "";
      lang.value = "fr";
      prenom.value = "";
    }

    function closeModal3() {
      showVoeux3.value = false;
      imageIndex.value = "";
      contenu_VoeuxPerso.value = "";
      voeuxIndex.value = "";
      lang.value = "fr";
      prenom.value = "";
    }

    onMounted(() => {
      getUrlQueryParams();
    });

    async function getUrlQueryParams() {
      //router is async so we wait for it to be ready
      await router.isReady();
      //once its ready we can access the query params
      console.log(route.query);

      if (route.query.s == "1") {
        imageIndex.value = route.query.m;
        voeuxIndex.value = route.query.v;
        lang.value = route.query.l;
        prenom.value = decodeURIComponent(route.query.p);
        if (
          voeuxIndex.value.trim !== "" &&
          lang.value.trim != "" &&
          prenom.value.trim != "" &&
          imageIndex.trim != ""
        ) {
          showVoeux.value = true;
        }
      } else if (route.query.s) {
        getVoeuxData(route.query.s).then(
          /**
           *  @param {voeuxData} value
           */
          function (value) {
            console.log("value : ", value);
            if (value !== null) {
              imageIndex.value = value.imageIndex;
              voeuxIndex.value = "202";
              lang.value = "202";
              prenom.value = value.prenom;
              contenu_VoeuxPerso.value = value.contenu;
              if (
                voeuxIndex.value.trim !== "" &&
                lang.value.trim != "" &&
                prenom.value.trim != "" &&
                imageIndex.trim != ""
              ) {
                showVoeux3.value = true;
              }
            }
          }
        );
      }
    }
    watchEffect(() => {}); // expose the state to the template
    return {
      closeModal,
      showModal,
      isShowModal,
      imageIndex,
      voeuxIndex,
      lang,
      prenom,
      showVoeux,
      showVoeux3,
      closeModal2,
      closeModal3,
      contenu_VoeuxPerso,
      textesData,
      annee: ANNEE,
      apresMinuit,
    };
  },
  data() {
    return {};
  },
  methods: {},
  components: {
    pageFooter,
    pageHeader,
    FwbButton,
    FwbModal,
    CreateVoeuxModal,
    showVoeuxModalVue,
    showPersoVoeuxModal,
    createvoeuxbtn,
    CompteARebours,
    KodaPromo,
    pubCardVue,
    adsCard,
  },
};
</script>

<template>
  <section class="m-0">
    <img
      src="@/assets/images/bg/bg_1.webp"
      loading="lazy"
      alt="Photo"
      class="w-full h-full object-cover object-center inset-0 fixed"
    />

    <div class="mix-blend-multiply fixed inset-0 bg-slate-900 bg-opacity-30"></div>
   <div
      class="accueil relative flex flex-col items-center justify-center text-white"
    >
      <pageHeader class="fixed w-full top-0" />
      <main class="contenu w-full bg-transparent">
        <div
          class="mx-auto flex w-full max-w-screen-xl items-center justify-center px-4"
        >
          <div class="w-full text-center md:max-w-3xl">
            <h1
              class="topText font-extrabold py-2 bg-gradient-to-r from-green-300 via-blue-200 to-purple-200 bg-clip-text text-3xl text-transparent sm:text-5xl"
            >
            {{ textesData.getLocalizedText(apresMinuit ? 43 : 1) }}

              <span
                class="annee sm:block sm:mt-3 text-3xl font-extrabold text-transparent sm:text-5xl topText"
              >
                {{ annee }}
              </span>
            </h1>

            <p class="mx-auto mt-4 max-w-xl sm:text-xl/relaxed">
              {{ textesData.getLocalizedText(10) }}
            </p>

            <CompteARebours />

            <div class="choix mt-7">
              <button
                @click="showModal"
                class="animate-bounce button"
                type="button"
              >
                {{ textesData.getLocalizedText(13) }}
                <img
                  class="button-hat"
                  src="https://res.cloudinary.com/freecodez/image/upload/v1701705719/images/guidvrtf8kre7pc3jdk5.webp"
                  alt=""
                />
              </button>

              <createvoeuxbtn
                :btnLinkTo="'/personnalVoeux'"
                :btnTexte="textesData.getLocalizedText(12)"
              />
            </div>
            <KodaPromo variante="carte" />
            <!-- <pubCardVue class="mt-6 md:mx-4 mx-1" /> -->
          </div>
        </div>
      </main>

      <pageFooter class="fixed bottom-0" />
    </div>  
  </section>

  <CreateVoeuxModal v-if="isShowModal" @close="closeModal" class="my-2" />
  <showVoeuxModalVue
    v-if="showVoeux"
    @close="closeModal2"
    class="my-2"
    :imageIndex="imageIndex"
    :voeuxIndex="voeuxIndex"
    :lang="lang"
    :prenom="prenom"
  />
  <showPersoVoeuxModal
    v-if="showVoeux3"
    @close="closeModal3"
    class="my-2"
    :imageIndex="imageIndex"
    :contenu="contenu_VoeuxPerso"
    :prenom="prenom"
  />
</template>

<style scoped>
@import url("https://fonts.googleapis.com/css2?family=Mountains+of+Christmas&display=swap");

body {
  background-color: #061123;
  height: 100%;
  justify-content: center;
  align-content: center;
}

.topText {
  font-family: "Mountains of Christmas", serif;
}

  

/*  */
/* .button {
  position: relative;
  border: 1px solid transparent;
  border-radius: 6px;
  padding: 8px 16px;
  min-width: 8em;
  text-align: center;
  color: #fff;
  font-family: "Poppins";
  background-image: linear-gradient(to bottom, #f12828, #c7003c, #cc1943),
    linear-gradient(to bottom, #e00446, #af1077);
  background-clip: padding-box, border-box;
  background-origin: padding-box, border-box;
  box-shadow: inset 0 1px rgb(255 255 255 / 0.25), inset 0 -1px rgb(0 0 0 / 0.1),
    0 2px 4px rgb(0 0 0 / 0.25);
  transition: 0.2s;
  will-change: transform;
} */

/* Style de base */
.button {
  position: relative;
  border: 1px solid transparent;
  border-radius: 6px;
  padding: 8px 16px;
  min-width: 8em;
  text-align: center;
  color: #fff;
  font-family: "Poppins";
  background-image: linear-gradient(to bottom, #f12828, #c7003c, #cc1943),
    linear-gradient(to bottom, #e00446, #af1077);
  background-clip: padding-box, border-box;
  background-origin: padding-box, border-box;
  box-shadow: inset 0 1px rgb(255 255 255 / 0.25), inset 0 -1px rgb(0 0 0 / 0.1),
    0 2px 4px rgb(0 0 0 / 0.25);
  transition: 0.2s;
  will-change: transform;
  width: min(100%, 300px);
  min-height: 3rem;
}

/* Place réservée à l'en-tête et au pied de page, qui sont fixes. */
.accueil { min-height: 100vh; min-height: 100dvh; }
.contenu { padding: 5rem 0 4.5rem; }

/* Téléphone couché : titre sur une ligne, boutons côte à côte, pied de page à la suite. */
@media (min-width: 576px) and (max-height: 500px) {
  .contenu { padding: 3.75rem 0 1rem; }
  .contenu h1, .annee { font-size: 2rem; line-height: 1.2; }
  .contenu h1 { padding: 0; }
  .contenu h1 + p { margin-top: 0.25rem; font-size: 1rem; }
  .annee { display: inline; }
  .contenu :deep([role="timer"]) { margin-top: 0.5rem; }
  .choix { display: flex; align-items: center; justify-content: center; gap: 1.5rem; margin-top: 1.25rem; }
  .choix > * { flex: 0 1 300px; margin: 0; }
}

.button:active {
  transform: scale(0.92);
  filter: brightness(0.8);
}

.button-hat {
  position: absolute;
  top: -15px;
  left: -17px;
  height: 44px;
  filter: drop-shadow(0 2px 1px rgb(0 0 0 / 0.25));
}
</style>
