// src/store/index.js
import { defineStore } from 'pinia';
import { getBrowserLanguage } from '../js/functions/allFonctions';
export const textesDataStore = defineStore('textesData', {
  state: () => ({
    text: {
      "fr": [
        "Vos voeux avec vous",
        "Joyeux Noël & Bonne année",
        "Appuie ici pour créer ton vœu",
        "Création de Joys Floresco",
        "Tous droits reservés",
        "Partager via WhatsApp",
        "Choisir l'image",
        "Choisir le vœu",
        "Votre prenom",
        "Fermer"
        , "Créez et Partagez Vos Vœux Personnalisés!",
        "Essayer Aussi",
        "Créer un vœu Personnel",
        "Appuie ici pour créer un vœu",
        "Partager via Facebook",
        "Veuillez saisir le prénom avant",
        "Lien copié",
        "Obligatoire",
        "Créez votre vœu",
        "Carte de vœux",
        "Vœux personnalisés",
        "Exprimez votre créativité dans vos vœux !",
          "Écrire ses vœux...",
        "Que ces fêtes de fin d'année vous apportent joie et bonheur !",
        "Créer ton vœu Personnel",
        "Accueil",
        "Une erreur est survenue. Veuillez réessayer.",
        "Partager le vœu",
        "Choisir une langue",
        "Un cadeau vous attend !",
        "Touchez pour l'ouvrir",
        "Jours",
        "Heures",
        "Minutes",
        "Secondes",
        "avant le 1er janvier",
        "C'est l'année ! Bonne année à vous !",
        "Veuillez renseigner votre prénom et votre vœu.",
        "Envoi en cours…",
        "Activer la musique de Noël",
        "Couper la musique",
        "Simuler le Nouvel An",
        "Revenir au vrai compte à rebours",
        "Bonne année",
        "Que cette nouvelle année vous apporte joie, santé et réussite.",
        "Continuer",
        "Partenaire",
        "Tout ce qu'il faut pour construire.",
        "Arduino, ESP32, capteurs et kits robotique, livrés partout au Togo.",
        "Voir le catalogue",
        "Un cadeau pour les makers ? Kits Arduino & ESP32 chez KODA",
        "Écrire sur WhatsApp",
        "Noël",
        "Nouvel An",
        "Carte",
        "Confidentialité",
        "Choisissez une carte",
        "Choisissez un message",
        "Langue du message",
        "Votre prénom (il signera la carte)",
        "Entrez votre prénom pour obtenir le lien à partager.",
        "Copier le lien",
        "Partager…",
        "Lien copié !",
        "Aperçu de votre carte",
        "Changer le message",
        "Carte précédente",
        "Carte suivante"
      ],
      "en": [
        "Your wishes with you.",
        "Merry Christmas & Happy New Year",
        "Press here to create your wish.",
        "Created by Joys Floresco",
        "All rights reserved.",
        "Share via WhatsApp",
        "Choose image",
        "Choose your wish",
        "Your name",
        "Cancel",
        "Create and Share Your Personalized Wishes!",
        "Try it too",
        "Create a Personal wish", 
        "Click here to create a wish",
        "Share with Facebook",
        "Please enter the first name before",
        "link copied",
        "required",
        "Create your wish",
        "Greeting Card",
        "Personalised greetings",
        "Express your creativity in your greetings!",
        "Writing your wishes...",
        "May the festive season bring you joy and happiness!",
        "Create your own wish",
        "Home",
        "Something went wrong. Please try again.",
        "Share the wish",
        "Choose a language",
        "A gift is waiting for you!",
        "Tap to open it",
        "Days",
        "Hours",
        "Minutes",
        "Seconds",
        "until January 1st",
        "It's here! Happy New Year!",
        "Please enter your first name and your wish.",
        "Sending…",
        "Play Christmas music",
        "Mute the music",
        "Simulate New Year's Eve",
        "Back to the real countdown",
        "Happy New Year",
        "May this new year bring you joy, health and success.",
        "Continue",
        "Partner",
        "Everything you need to build.",
        "Arduino, ESP32, sensors and robotics kits, delivered across Togo.",
        "See the catalog",
        "A gift for makers? Arduino & ESP32 kits at KODA",
        "Chat on WhatsApp",
        "Christmas",
        "New Year",
        "Card",
        "Privacy",
        "Pick a card",
        "Pick a message",
        "Message language",
        "Your name (it signs the card)",
        "Enter your name to get the link to share.",
        "Copy link",
        "Share…",
        "Link copied!",
        "Your card preview",
        "Change the message",
        "Previous card",
        "Next card"
      ],
    },
    images: [
      "@/assets/images/imgs/image_1.png",
      "@/assets/images/imgs/image_1.png",
    ],
   "voeux": {
  "fr": [
    "Que 2025 soit l'année où vos rêves prennent forme, où chaque sourire soit une victoire et chaque moment partagé une promesse d'avenir. Meilleurs vœux pour une année pleine de découvertes et de merveilles !",
    "Puissiez-vous être enveloppé(e) de lumière et de douceur, chaque jour apportant son lot de joies inattendues et d'instants précieux. Que 2025 soit une année éclatante de bonheur et de sérénité !",
    "Que cette nouvelle année soit une constellation de moments magiques, où chaque étoile représente un souhait exaucé et chaque nuit une nouvelle chance. Bonne année pleine de promesses et d'étoiles filantes !",
    "Que chaque respiration soit un souffle d'inspiration, chaque pas une avancée vers l'accomplissement de vos rêves les plus chers. Que 2025 soit une danse joyeuse vers votre bonheur !",
    "Que cette année vous guide vers des instants qui font briller vos yeux et chauffer votre cœur, chaque souvenir étant une pépite précieuse à chérir. Meilleurs vœux pour une année empreinte de lumière et d'amour !",
    "Puissent vos journées être remplies de rires sincères, d'instants suspendus dans le temps et de rencontres enrichissantes. Bonne année 2025, pleine d'émotions et de partages !",
    "Que chaque aurore de 2025 soit une promesse d'espoir et chaque coucher de soleil une invitation à la paix intérieure. Meilleurs vœux pour une année apaisée et pleine de joie !",
    "Puissiez-vous créer des souvenirs si puissants qu'ils marqueront votre âme et inspireront ceux qui vous entourent. Bonne année, riche en émotions et en récits à raconter !",
    "Que chaque émotion vécue en 2025 soit un rayon de couleur dans le tableau de votre vie, créant une œuvre vibrante et pleine d'amour. Meilleurs vœux pour une année colorée et émotive !",
    "Que chaque instant de cette année soit une note de musique qui résonne en harmonie avec vos rêves, chaque mélodie étant un hommage à votre voyage intérieur. Meilleurs vœux pour une année riche en émotions et en accomplissements !",
    "Que la magie de Noël illumine votre foyer et réchauffe chaque cœur. Joyeux Noël à vous et à tous les vôtres !",
    "Puisse cette nuit de Noël vous apporter paix, douceur et sourires partagés. Joyeux Noël !",
    "Que les lumières des fêtes éclairent votre chemin et que chaque petit bonheur devienne un souvenir précieux. Joyeux Noël !",
    "Entre les rires, les chocolats chauds et les chants de Noël, que vos fêtes soient aussi belles que vos rêves. Joyeux Noël !",
    "Que cette fin d'année vous apporte chaleur, réconfort et moments simples à partager en famille. Joyeux Noël !",
    "Noël est le temps des retrouvailles : que l'année qui vient vous rapproche de ceux que vous aimez. Joyeux Noël !",
    "Que la nouvelle année s'ouvre sur la lumière de vos plus beaux projets et la douceur de ceux qui vous aiment. Bonne année !",
    "Au seuil de cette nouvelle année, je vous souhaite santé, joie et réussite. Bonne année et belle route !",
    "Que chaque minuit vous offre une page blanche et de belles surprises. Bonne et heureuse année !",
    "Que le compte à rebours s'achève dans les éclats de rire, et que la nouvelle année tienne toutes ses promesses. Bonne année !",
    "Que vos résolutions prennent vie, que vos proches restent près de vous et que cette année soit lumineuse. Bonne année !",
    "Que vos rêves prennent forme, un pas après l'autre, avec courage et bonheur. Bonne et heureuse année !",
    "Que la neige douce de décembre recouvre vos soucis et laisse toute la place à la joie des tables bien remplies. Joyeux Noël !",
    "Une étoile, une bougie, un sourire : il suffit de peu pour faire un grand Noël. Que le vôtre soit magique. Joyeux Noël !",
    "Que cette nouvelle année soit douce, généreuse et pleine de belles surprises, de celles qui font sourire sans raison. Bonne année !",
    "Merci pour cette année passée ensemble. Que la prochaine nous réserve encore plus de rires et de belles rencontres. Bonne année !"
  ],
  "en": [
    "May 2025 be the year where your dreams come true, where every smile is a victory and every shared moment a promise for the future. Best wishes for a year full of discoveries and wonders!",
    "May you be surrounded by light and gentleness, with each day bringing unexpected joys and precious moments. May 2025 be a year shining with happiness and serenity!",
    "May this new year be a constellation of magical moments, where each star represents a wish fulfilled and every night a new opportunity. Happy New Year filled with promises and shooting stars!",
    "May each breath be a source of inspiration, each step a movement toward fulfilling your deepest dreams. May 2025 be a joyful dance toward your happiness!",
    "May this year lead you to moments that make your eyes sparkle and warm your heart, each memory a precious gem to cherish. Best wishes for a year full of light and love!",
    "May your days be filled with genuine laughter, moments suspended in time, and enriching encounters. Happy 2025, full of emotions and connections!",
    "May every dawn of 2025 bring a promise of hope, and every sunset be an invitation to inner peace. Best wishes for a year peaceful and full of joy!",
    "May you create memories so powerful that they touch your soul and inspire those around you. Happy New Year, full of emotions and stories to tell!",
    "May every emotion you feel in 2025 be a ray of color on the canvas of your life, creating a vibrant and love-filled masterpiece. Best wishes for a colorful and emotional year!",
    "May every moment of this year be a note of music resonating in harmony with your dreams, each melody a tribute to your inner journey. Best wishes for a year full of emotions and achievements!",
    "May the magic of Christmas light up your home and warm every heart. Merry Christmas to you and all your loved ones!",
    "May this Christmas night bring you peace, gentleness and shared smiles. Merry Christmas!",
    "May the festive lights guide your way and every little joy become a precious memory. Merry Christmas!",
    "Between laughter, hot chocolate and Christmas carols, may your holidays be as beautiful as your dreams. Merry Christmas!",
    "May this end of the year bring you warmth, comfort and simple moments to share with family. Merry Christmas!",
    "Christmas is a time for reunions: may the year ahead bring you closer to those you love. Merry Christmas!",
    "May the new year open with the light of your best plans and the kindness of those who love you. Happy New Year!",
    "On the threshold of this new year, I wish you health, joy and success. Happy New Year, and may your path be bright!",
    "May every midnight offer you a blank page and lovely surprises. Happy New Year!",
    "May the countdown end in bursts of laughter, and the new year keep all its promises. Happy New Year!",
    "May your resolutions come true, your loved ones stay close and this year shine bright. Happy New Year!",
    "May your dreams take shape, one step at a time, with courage and happiness. Happy New Year!",
    "May December's soft snow cover your worries and leave all the room for the joy of a full table. Merry Christmas!",
    "A star, a candle, a smile: it takes so little to make a great Christmas. May yours be magical. Merry Christmas!",
    "May this new year be gentle, generous and full of lovely surprises, the kind that make you smile for no reason. Happy New Year!",
    "Thank you for this year we shared. May the next one bring even more laughter and wonderful encounters. Happy New Year!"
  ]
}

  }),
  actions: {
    // addConcept(type) {
    //   this.concepts.push({
    //     conceptName: '',
    //     contentType: type,
    //     paragraphContent: '',
    //     listItems: '',
    //     question: '',
    //     options: '',
    //     answer: '',
    //   });
    // },

    getLocalizedText(index) {
      const language = getBrowserLanguage(); // Récupère la langue du navigateur
      const messages = this.text[language] || this.text['fr']; // Utilise la langue détectée, sinon français par défaut

      if (index >= 0 && index < messages.length) {
        return messages[index];
      } else {
        return '---';
      }
    },
    getVoeuxText(index, language) {
      const lesVoeux = this.voeux[language] || this.voeux['fr']; // Utilise la langue détectée, sinon français par défaut

      if (index >= 0 && index < lesVoeux.length) {
        return lesVoeux[index];
      } else {
        return '---';
      }
    },
    getImage(index) {

      if (index >= 0 && index < this.images.length) {
        return this.images[index];
      } else {
        return '@/assets/images/imgs/image_1.png';
      }
    }
    // generateJSON() {
    //   const jsonData = {
    //     module: this.moduleName,
    //     concepts: this.concepts,
    //   };
    //   return JSON.stringify(jsonData, null, 2);
    // },
  },
});
