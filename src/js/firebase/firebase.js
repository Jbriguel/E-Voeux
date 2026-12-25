// Firebase est chargé à la demande (import dynamique) : la page d'accueil n'en a pas besoin,
// seuls la création et la lecture d'un vœu enregistré le téléchargent.
export const firebaseConfig = {
  apiKey: "AIzaSyCkpr7hcocyw2kuaKDdiAypxO7KJ3vV2Tc",
  authDomain: "e-voeux.firebaseapp.com",
  projectId: "e-voeux",
  storageBucket: "e-voeux.appspot.com",
  messagingSenderId: "927280062343",
  appId: "1:927280062343:web:0b1ffb478195b4b955fd22",
};

// Tests locaux seulement : VITE_EMULATEUR_FIRESTORE="127.0.0.1:8085". Vide en production.
export const EMULATEUR = import.meta.env.VITE_EMULATEUR_FIRESTORE ?? "";

let promesse;
// Retourne { db, ...fonctions Firestore } une fois Firebase chargé (une seule fois).
export function chargerFirestore() {
  promesse ??= Promise.all([import("firebase/app"), import("firebase/firestore")]).then(([app, fs]) => {
    const db = fs.getFirestore(app.initializeApp(firebaseConfig));
    if (EMULATEUR) fs.connectFirestoreEmulator(db, ...EMULATEUR.split(":"));
    return { db, ...fs };
  });
  return promesse;
}

export const visiteurCollection = 'visiteurs_dec2026';
export const paysCollection = 'paysDesVisiteurs_dec2026';
export const personnalVoeuxCollection = 'personnalsVoeuxCollection2027';
// Vœux des saisons précédentes : lecture seule, pour que les liens déjà envoyés s'ouvrent encore.
export const anciensVoeuxCollection = 'personnalsVoeuxCollection_dec2024';
