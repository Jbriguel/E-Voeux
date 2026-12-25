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
          ["Statistiques de visite", "Nous tenons des statistiques simples pour savoir combien de personnes visitent le site et de quels pays. L'adresse IP sert uniquement à ne pas compter deux fois la même personne et n'est pas enregistrée en clair. Ces statistiques ne sont reliées ni à votre nom ni à vos vœux, et le site n'utilise pas de cookies publicitaires."],
          ["Services tiers", "Les polices (Google Fonts) sont chargées depuis les serveurs de Google, qui voit alors votre adresse IP. Il en va de même pour une image d'accueil (Cloudinary) et pour le service qui indique le pays et la ville (ipinfo.io). Les données enregistrées sont hébergées par Google Firebase."],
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
          ["Visit statistics", "We keep simple statistics to know how many people visit the site and from which countries. The IP address is only used to avoid counting the same person twice and is not stored in clear. These statistics are not linked to your name or your wishes, and the site uses no advertising cookies."],
          ["Third parties", "Fonts (Google Fonts) are loaded from Google's servers, which then see your IP address. The same applies to a home page image (Cloudinary) and to the service that gives the country and city (ipinfo.io). Stored data is hosted by Google Firebase."],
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
