// Petits sons du grand moment (tic, explosion, carillon) générés en Web Audio. Silencieux si le
// navigateur n'autorise pas encore le son (aucun geste de l'utilisateur) : jamais d'erreur.
let ctx = null;
function ac() {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  ctx ??= new AC();
  if (ctx.state === "suspended") ctx.resume().catch(() => {});
  return ctx.state === "running" ? ctx : null;
}
function env(c, t, pic, dur) {
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(pic, t + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  g.connect(c.destination);
  return g;
}
export function tic(dernier = false) {
  const c = ac(); if (!c) return;
  const t = c.currentTime, o = c.createOscillator();
  o.type = "sine"; o.frequency.value = dernier ? 1320 : 880;
  o.connect(env(c, t, 0.12, 0.18)); o.start(t); o.stop(t + 0.2);
}
export function boum() {
  const c = ac(); if (!c) return;
  const t = c.currentTime;
  const o = c.createOscillator();
  o.type = "sine"; o.frequency.setValueAtTime(140, t); o.frequency.exponentialRampToValueAtTime(34, t + 0.9);
  o.connect(env(c, t, 0.45, 1.1)); o.start(t); o.stop(t + 1.2);
  const n = c.createBuffer(1, c.sampleRate * 0.8, c.sampleRate), d = n.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length) ** 2;
  const s = c.createBufferSource(); s.buffer = n;
  const lp = c.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.setValueAtTime(3000, t); lp.frequency.exponentialRampToValueAtTime(200, t + 0.7);
  s.connect(lp).connect(env(c, t, 0.3, 0.8)); s.start(t);
}
export function carillon() {
  const c = ac(); if (!c) return;
  [1046.5, 1318.5, 1568, 2093, 1568, 2093].forEach((f, i) => {
    const t = c.currentTime + 0.12 * i;
    for (const [m, g] of [[1, 0.1], [2.76, 0.03], [5.4, 0.012]]) {
      const o = c.createOscillator(); o.type = "sine"; o.frequency.value = f * m;
      o.connect(env(c, t, g, 1.6)); o.start(t); o.stop(t + 1.7);
    }
  });
}

// Détonation lointaine d'un feu d'artifice : le son arrive après la lumière, plus sourd si c'est loin.
let dernierBang = 0;
export function bang({ delai = 0.4, force = 1 } = {}) {
  const c = ac(); if (!c) return;
  const maintenant = performance.now();
  if (maintenant - dernierBang < 90) return; // évite l'empilement de sons
  dernierBang = maintenant;
  const t = c.currentTime + delai;
  const n = c.createBuffer(1, Math.floor(c.sampleRate * 0.9), c.sampleRate), d = n.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length) ** 3;
  const s = c.createBufferSource(); s.buffer = n;
  const lp = c.createBiquadFilter(); lp.type = "lowpass";
  lp.frequency.setValueAtTime(900 + 700 * force, t); lp.frequency.exponentialRampToValueAtTime(90, t + 0.8);
  s.connect(lp).connect(env(c, t, 0.16 * force, 0.85)); s.start(t);
  const o = c.createOscillator(); o.type = "sine";
  o.frequency.setValueAtTime(95, t); o.frequency.exponentialRampToValueAtTime(38, t + 0.5);
  o.connect(env(c, t, 0.14 * force, 0.6)); o.start(t); o.stop(t + 0.7);
  // crépitement des étincelles qui retombent
  for (let i = 0; i < 6; i++) {
    const tc = t + 0.25 + Math.random() * 0.9;
    const b = c.createBuffer(1, Math.floor(c.sampleRate * 0.03), c.sampleRate), e = b.getChannelData(0);
    for (let k = 0; k < e.length; k++) e[k] = (Math.random() * 2 - 1) * (1 - k / e.length);
    const cs = c.createBufferSource(); cs.buffer = b;
    const hp = c.createBiquadFilter(); hp.type = "highpass"; hp.frequency.value = 2500;
    cs.connect(hp).connect(env(c, tc, 0.03 * force, 0.04)); cs.start(tc);
  }
}
