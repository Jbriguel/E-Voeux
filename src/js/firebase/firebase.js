// Firebase est chargé à la demande (import dynamique) : la page d'accueil n'en a pas besoin,
// seuls la création et la lecture d'un vœu enregistré le téléchargent.
const firebaseConfig = {
  apiKey: "AIzaSyCkpr7hcocyw2kuaKDdiAypxO7KJ3vV2Tc",
  authDomain: "e-voeux.firebaseapp.com",
  projectId: "e-voeux",
  storageBucket: "e-voeux.appspot.com",
  messagingSenderId: "927280062343",
  appId: "1:927280062343:web:0b1ffb478195b4b955fd22",
};

let promesse;
// Retourne { db, ...fonctions Firestore } une fois Firebase chargé (une seule fois).
export function chargerFirestore() {
  promesse ??= Promise.all([import("firebase/app"), import("firebase/firestore")]).then(([app, fs]) => ({
    db: fs.getFirestore(app.initializeApp(firebaseConfig)),
    ...fs,
  }));
  return promesse;
}

export const visiteurCollection = 'visiteurs_dec2024';
export const paysCollection = 'paysDesVisiteurs_dec2024';
export const personnalVoeuxCollection = 'personnalsVoeuxCollection_dec2024';
