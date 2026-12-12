// Musique de Noël générée avec la Web Audio API : aucun fichier audio à télécharger.
// Deux airs du domaine public enchaînés en boucle : « Douce Nuit » (valse lente, accompagnement
// en arpèges + nappes) puis « Jingle Bells » (bondissant, avec clochettes de traîneau).
// Son : piano/célesta doux, réverbération, légère humanisation du jeu, volume discret.

const SEMITONS = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
const hz = (n) => 440 * 2 ** ((12 * (Number(n[1]) + 1) + SEMITONS[n[0]] - 69) / 12);
const melodie = (txt) => txt.trim().split(/\s+/).map((t) => ({ f: hz(t), d: parseFloat(t.slice(2)) }));

// Accords : basse, notes de l'arpège/accord, nappe.
const ACCORDS = {
  C: { basse: hz("C3"), mi: [hz("E4"), hz("G4")], pad: ["C4", "E4", "G4"].map(hz) },
  G: { basse: hz("G3"), mi: [hz("B3"), hz("D4")], pad: ["B3", "D4", "G4"].map(hz) },
  F: { basse: hz("F3"), mi: [hz("A3"), hz("C4")], pad: ["A3", "C4", "F4"].map(hz) },
};
const barres = (s) => s.trim().split(/\s+/);

const JB_L1 = "E5:1 E5:1 E5:2 E5:1 E5:1 E5:2 E5:1 G5:1 C5:1.5 D5:.5 E5:4";
const JB_A = "F5:1 F5:1 F5:1.5 F5:.5 F5:1 E5:1 E5:1 E5:.5 E5:.5 E5:1 D5:1 D5:1 E5:1 D5:2 G5:2";
const JB_B = "F5:1 F5:1 F5:1.5 F5:.5 F5:1 E5:1 E5:1 E5:.5 E5:.5 G5:1 G5:1 F5:1 D5:1 C5:4";
// (les notes sont écrites NOTE+octave:durée ; on retire le « : » avant de lire la durée)
const norm = (s) => s.replace(/:/g, "");

const CHANSONS = [
  {
    nom: "Douce Nuit",
    temps: 0.82, // secondes par temps (valse lente)
    mesure: 3,
    style: "valse",
    notes: melodie(norm(
      "G4:1.5 A4:.5 G4:1 E4:3 G4:1.5 A4:.5 G4:1 E4:3 D5:2 D5:1 B4:3 C5:2 C5:1 G4:3 " +
      "A4:2 A4:1 C5:1.5 B4:.5 A4:1 G4:1.5 A4:.5 G4:1 E4:3 A4:2 A4:1 C5:1.5 B4:.5 A4:1 G4:1.5 A4:.5 G4:1 E4:3 " +
      "D5:2 D5:1 F5:1.5 D5:.5 B4:1 C5:3 E5:3 C5:1 G4:1 E4:1 G4:1.5 F4:.5 D4:1 C4:3"
    )),
    accords: barres("C C C C G G C C F F C C F F C C G G C C C G C"),
  },
  {
    nom: "Jingle Bells",
    temps: 0.4,
    mesure: 4,
    style: "oompah",
    cloches: true,
    notes: melodie(norm([JB_L1, JB_A, JB_L1, JB_B].join(" "))),
    accords: barres("C C C C F C C G C C C C F C G C"),
  },
];

// --- Construction de la liste d'événements d'un air (temps exprimés en « temps » musicaux) ---
function construire(c) {
  const ev = [];
  let pos = 0;
  for (const n of c.notes) {
    ev.push({ t: pos, type: "m", f: n.f, d: n.d, vel: pos % c.mesure === 0 ? 0.3 : 0.24 });
    pos += n.d;
  }
  const total = c.accords.length * c.mesure;
  c.accords.forEach((nom, b) => {
    const a = ACCORDS[nom];
    const t0 = b * c.mesure;
    if (c.style === "valse") {
      ev.push({ t: t0, type: "b", f: a.basse, d: 3, vel: 0.2 });
      ev.push({ t: t0 + 1, type: "a", f: a.mi[0], d: 2, vel: 0.1 });
      ev.push({ t: t0 + 2, type: "a", f: a.mi[1], d: 2, vel: 0.1 });
      a.pad.forEach((f) => ev.push({ t: t0, type: "p", f, d: 3.2, vel: 0.035 }));
    } else {
      ev.push({ t: t0, type: "b", f: a.basse, d: 1.5, vel: 0.2 });
      ev.push({ t: t0 + 2, type: "b", f: a.basse * (nom === "C" ? 1.5 : 1), d: 1.5, vel: 0.16 });
      for (const tt of [1, 3]) a.mi.forEach((f, i) => ev.push({ t: tt + t0 + i * 0.03, type: "a", f, d: 1, vel: 0.085 }));
    }
  });
  if (c.cloches) for (let t = 0; t < total; t += 0.5) ev.push({ t, type: "k", vel: t % 1 === 0 ? 0.05 : 0.028 });
  ev.sort((x, y) => x.t - y.t);
  return { ev, total };
}
const PROGRAMME = CHANSONS.map((c) => ({ ...c, ...construire(c) }));

// --- Moteur audio ---
let ctx = null, master = null, entree = null, bruit = null;
let minuteur = null, jouant = false;
let idx = 0, curseur = 0, debut = 0;

function reverb(contexte) {
  const long = Math.floor(contexte.sampleRate * 2.8);
  const buf = contexte.createBuffer(2, long, contexte.sampleRate);
  for (let c = 0; c < 2; c++) {
    const d = buf.getChannelData(c);
    for (let i = 0; i < long; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / long) ** 2.6;
  }
  const conv = contexte.createConvolver();
  conv.buffer = buf;
  return conv;
}

function construireGraphe(contexte) {
  const compresseur = contexte.createDynamicsCompressor();
  compresseur.threshold.value = -20;
  compresseur.ratio.value = 4;
  const sortie = contexte.createGain();
  sortie.gain.value = 0;
  const entreeLocale = contexte.createGain();
  const sec = contexte.createGain(); sec.gain.value = 0.8;
  const humide = contexte.createGain(); humide.gain.value = 0.42;
  const rev = reverb(contexte);
  const doux = contexte.createBiquadFilter(); doux.type = "lowpass"; doux.frequency.value = 6500;
  entreeLocale.connect(sec).connect(doux);
  entreeLocale.connect(rev).connect(humide).connect(doux);
  doux.connect(compresseur).connect(sortie).connect(contexte.destination);
  const b = contexte.createBuffer(1, Math.floor(contexte.sampleRate * 0.2), contexte.sampleRate);
  const d = b.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  return { sortie, entreeLocale, b };
}

function note(f, t, dur, vel, { partiels, filtre = true }) {
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vel, t + 0.007);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  let sortieNode = g;
  if (filtre) {
    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.setValueAtTime(Math.min(9000, f * 8), t);
    lp.frequency.exponentialRampToValueAtTime(Math.max(700, f * 1.8), t + dur * 0.8);
    g.connect(lp);
    sortieNode = lp;
  }
  sortieNode.connect(entree);
  const detune = (Math.random() - 0.5) * 6;
  partiels.forEach(([mult, gain], i) => {
    const o = ctx.createOscillator();
    const pg = ctx.createGain();
    o.type = "sine";
    o.frequency.value = f * mult;
    o.detune.value = detune + i * 1.5;
    pg.gain.value = gain;
    o.connect(pg).connect(g);
    o.start(t);
    o.stop(t + dur + 0.05);
  });
}

const PIANO = { partiels: [[1, 1], [2, 0.38], [3, 0.16], [4, 0.08], [5.01, 0.03]] };
const HARPE = { partiels: [[1, 1], [2, 0.28], [3, 0.1]] };
const BASSE = { partiels: [[1, 1], [2, 0.18]] };

function nappe(f, t, dur, vel) {
  // Nappe douce : attaque et relâchement lents pour lier les mesures.
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(vel, t + 0.5);
  g.gain.linearRampToValueAtTime(vel * 0.7, t + dur * 0.7);
  g.gain.linearRampToValueAtTime(0.0001, t + dur + 0.9);
  g.connect(entree);
  for (const dt of [-4, 4]) {
    const o = ctx.createOscillator();
    o.type = "triangle";
    o.frequency.value = f;
    o.detune.value = dt;
    o.connect(g);
    o.start(t);
    o.stop(t + dur + 1);
  }
}

function clochette(t, vel) {
  const s = ctx.createBufferSource();
  s.buffer = bruit;
  const bp = ctx.createBiquadFilter();
  bp.type = "bandpass";
  bp.frequency.value = 6800 + Math.random() * 1500;
  bp.Q.value = 1.4;
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vel, t + 0.003);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.11);
  s.connect(bp).connect(g).connect(entree);
  s.start(t);
  s.stop(t + 0.15);
}

function jouer(e, t, c) {
  const beat = c.temps;
  const hum = e.type === "p" || e.type === "k" ? 0 : (Math.random() - 0.5) * 0.012; // humanisation
  const tt = Math.max(t + hum, ctx.currentTime);
  switch (e.type) {
    case "m": note(e.f, tt, Math.min(3.2, e.d * beat * 1.5 + 0.6), e.vel * (0.92 + Math.random() * 0.16), PIANO); break;
    case "b": note(e.f, tt, e.d * beat * 1.3 + 0.4, e.vel, { ...BASSE }); break;
    case "a": note(e.f, tt, e.d * beat * 1.4 + 0.5, e.vel, HARPE); break;
    case "p": nappe(e.f, tt, e.d * beat, e.vel); break;
    case "k": clochette(tt, e.vel * (0.85 + Math.random() * 0.3)); break;
  }
}

function planifier() {
  if (!jouant) return;
  const maintenant = ctx.currentTime;
  for (;;) {
    const c = PROGRAMME[idx];
    if (curseur < c.ev.length) {
      const e = c.ev[curseur];
      const t = debut + e.t * c.temps;
      if (t > maintenant + 1.5) break;
      jouer(e, t, c);
      curseur++;
    } else {
      const fin = debut + (c.total + 3) * c.temps; // courte respiration entre deux airs
      if (fin > maintenant + 1.5) break;
      debut = fin;
      idx = (idx + 1) % PROGRAMME.length;
      curseur = 0;
    }
  }
  minuteur = setTimeout(planifier, 300);
}

let enDemarrage = null;

// Démarre la musique. Sans geste de l'utilisateur, le navigateur refuse : la promesse reste alors
// en attente. Chaque appel relance resume() ; celui fait pendant un geste (clic, touche) aboutit,
// et tous les appels partagent le même démarrage.
export function demarrerMusique() {
  if (jouant) return Promise.resolve(true);
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return Promise.resolve(false);
  if (!ctx) {
    ctx = new AC();
    const g = construireGraphe(ctx);
    master = g.sortie;
    entree = g.entreeLocale;
    bruit = g.b;
  }
  const reprise = ctx.resume();
  enDemarrage ??= reprise
    .then(() => {
      if (jouant) return true;
      jouant = true;
      idx = 0;
      curseur = 0;
      debut = ctx.currentTime + 0.15;
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setValueAtTime(master.gain.value, ctx.currentTime);
      master.gain.linearRampToValueAtTime(0.6, ctx.currentTime + 1.5); // entrée en douceur
      planifier();
      return true;
    })
    .finally(() => { enDemarrage = null; });
  return enDemarrage;
}

export function arreterMusique() {
  if (!jouant) return;
  jouant = false;
  clearTimeout(minuteur);
  master.gain.cancelScheduledValues(ctx.currentTime);
  master.gain.setValueAtTime(master.gain.value, ctx.currentTime);
  master.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.6);
  setTimeout(() => !jouant && ctx.suspend(), 900);
}

export const estEnCours = () => jouant;

// Rendu hors ligne (pour vérifier le signal sans haut-parleurs) : renvoie crête, niveau et part de silence.
export async function rendreApercu(secondes = 30) {
  const off = new OfflineAudioContext(2, 44100 * secondes, 44100);
  const sauve = { ctx, master, entree, bruit, jouant, idx, curseur, debut };
  ctx = off;
  const g = construireGraphe(off);
  master = g.sortie; entree = g.entreeLocale; bruit = g.b;
  master.gain.value = 0.6;
  // On planifie tout d'avance (OfflineAudioContext : currentTime = 0).
  let temps = 0;
  const resultat = [];
  for (const c of PROGRAMME) {
    for (const e of c.ev) {
      const t = temps + e.t * c.temps;
      if (t < secondes - 1) jouer(e, t, c);
    }
    temps += (c.total + 3) * c.temps;
    resultat.push([c.nom, Math.round(temps * 10) / 10]);
    if (temps > secondes) break;
  }
  const rendu = await off.startRendering();
  const d = rendu.getChannelData(0);
  let crete = 0, somme = 0, calmes = 0;
  const fen = 4410;
  for (let i = 0; i < d.length; i += fen) {
    let m = 0;
    for (let j = i; j < Math.min(i + fen, d.length); j++) { const a = Math.abs(d[j]); if (a > m) m = a; somme += d[j] * d[j]; }
    if (m < 0.002) calmes++;
    if (m > crete) crete = m;
  }
  ({ ctx, master, entree, bruit, jouant, idx, curseur, debut } = sauve);
  return { crete: +crete.toFixed(3), rms: +Math.sqrt(somme / d.length).toFixed(4), fenetresSilencieuses: calmes, fenetres: Math.ceil(d.length / fen), airs: resultat };
}
