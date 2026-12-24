// utils.js

// Fonction pour nettoyer une chaîne de caractères
function sainText(str) {
    return str.trim().replace(/\\/g, '').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

// Fonction pour générer un identifiant unique basé sur le timestamp
function generateUniqueName() {
    const timestamp = new Date().getTime();
    return 'cff_' + timestamp;
}

//get Adresse du visiteur
async function getVisIpAddr() {
    // Exemple d'utilisation de l'API d'un service tiers pour récupérer l'adresse IP
    // Cet exemple utilise 'ipinfo.io' comme service d'exemple
    // Vous pouvez remplacer l'URL par d'autres services tiers qui fournissent une API similaire

    try {
        const response = await fetch('https://ipinfo.io/json');
        const data = await response.json();
        // console.log("getVisIpAddr data ",data)
        // return data.ip;
        return data;
    } catch (error) {
        console.error('Erreur lors de la récupération de l\'adresse IP :', error);
        return null;
    }
}

//Récuperation de la langue 
// 1. Interface du navigateur en français : français, même si l'anglais est en tête des « langues préférées »
//    (cas courant dans Chrome, dont navigator.language renvoie cette liste et non la langue de l'interface).
// 2. Sinon, ordre de préférence du navigateur (ex. ["es", "en"] donne "en") ; français si aucune langue connue.
function langueInterface() {
    try { return Intl.DateTimeFormat().resolvedOptions().locale || ''; } catch { return ''; }
}
function getBrowserLanguage() {
    if (/^fr\b/i.test(langueInterface())) return 'fr';
    const preferees = navigator.languages?.length ? navigator.languages : [navigator.language || navigator.userLanguage || 'fr'];
    for (const l of preferees) {
        const code = String(l).toLowerCase();
        if (code.startsWith('fr')) return 'fr';
        if (code.startsWith('en')) return 'en';
    }
    return 'fr';
}

// Export des fonctions pour les rendre disponibles dans d'autres fichiers
export { sainText, generateUniqueName, getVisIpAddr, getBrowserLanguage };