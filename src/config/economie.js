// Mode économe : connexion lente, « économiseur de données » activé, ou appareil modeste.
// Dans ce mode, on n'ajoute que le strict nécessaire : pas de traîneau (image à télécharger),
// moins de flocons et d'étincelles, pas de rendu haute densité.
const co = typeof navigator !== "undefined" ? navigator.connection : undefined;

export const modeEco = Boolean(
  co?.saveData ||
    /(^|-)2g$/.test(co?.effectiveType || "") ||
    (navigator.deviceMemory && navigator.deviceMemory <= 2) ||
    (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2)
);
