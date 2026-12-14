<script setup>
import { computed } from "vue";
import { RouterLink } from "vue-router";
import { CONTACT_EMAIL } from "@/config/site";
import { getBrowserLanguage } from "@/js/functions/allFonctions";
import pageFooter from "@/components/pageComponents/pageFooter.vue";

const fr = getBrowserLanguage() === "fr";
const T = computed(() =>
  fr
    ? {
        titre: "Confidentialité",
        retour: "← Retour à l'accueil",
        blocs: [
          ["Ce que nous enregistrons", "Quand vous créez un vœu personnalisé, nous enregistrons le prénom, le message et l'image choisie, afin de pouvoir afficher le vœu à la personne qui reçoit le lien. Les vœux créés avec le simple formulaire de partage ne sont pas enregistrés : tout est contenu dans le lien."],
          ["Qui peut les lire", "Seules les personnes qui possèdent le lien du vœu. Il n'existe pas de liste publique des vœux."],
          ["Durée de conservation", "Un vœu personnalisé est conservé tant que le service existe. Vous pouvez demander sa suppression à tout moment."],
          ["Pas de suivi", "Le site n'utilise ni cookies publicitaires ni outil de mesure d'audience, et n'enregistre plus aucune information sur les visiteurs. Votre navigateur garde seulement deux préférences en local : musique coupée ou non, et le fait d'avoir déjà vu le spectacle du Nouvel An."],
          ["Services tiers", "Les polices (Google Fonts) sont chargées depuis les serveurs de Google, qui voit alors votre adresse IP. Les vœux enregistrés sont hébergés par Google Firebase."],
          ["Lien partenaire", "Le site affiche un lien discret vers KODA Tech, un projet de l'équipe d'E-Voeux. Aucune donnée personnelle n'est transmise ; le lien contient seulement une indication d'origine (utm_source=e-voeux)."],
        ],
        contact: "Pour toute demande (suppression d'un vœu, question) :",
      }
    : {
        titre: "Privacy",
        retour: "← Back to home",
        blocs: [
          ["What we store", "When you create a personalised wish, we store the first name, the message and the chosen image, so the wish can be shown to the person who receives the link. Wishes made with the simple share form are not stored: everything is inside the link."],
          ["Who can read it", "Only people who have the wish link. There is no public list of wishes."],
          ["Retention", "A personalised wish is kept for as long as the service exists. You can ask for its deletion at any time."],
          ["No tracking", "The site uses no advertising cookies and no audience-measurement tool, and no longer records anything about visitors. Your browser only keeps two local preferences: music muted or not, and whether you have already seen the New Year show."],
          ["Third parties", "Fonts (Google Fonts) are loaded from Google's servers, which then see your IP address. Stored wishes are hosted by Google Firebase."],
          ["Partner link", "The site shows a discreet link to KODA Tech, a project by the E-Voeux team. No personal data is sent; the link only carries a source tag (utm_source=e-voeux)."],
        ],
        contact: "For any request (wish deletion, questions):",
      }
);
</script>

<template>
  <section class="relative min-h-screen bg-slate-900 text-slate-100">
    <div class="mx-auto max-w-2xl px-5 pb-24 pt-10">
      <RouterLink to="/" class="text-sm text-slate-300 hover:text-white">{{ T.retour }}</RouterLink>
      <h1 class="mt-4 text-3xl font-bold text-white">{{ T.titre }}</h1>
      <div v-for="[titre, texte] in T.blocs" :key="titre" class="mt-6">
        <h2 class="text-lg font-semibold text-amber-200">{{ titre }}</h2>
        <p class="mt-1 leading-relaxed text-slate-200">{{ texte }}</p>
      </div>
      <p v-if="CONTACT_EMAIL" class="mt-8 text-slate-200">
        {{ T.contact }} <a :href="`mailto:${CONTACT_EMAIL}`" class="underline">{{ CONTACT_EMAIL }}</a>
      </p>
    </div>
    <pageFooter class="fixed bottom-0" />
  </section>
</template>
