// Composes ORIGINAL audio for the site (no samples, no third-party recordings),
// so there are no copyright or licensing concerns. Everything is synthesised
// from maths: a Tamil mangala isai piece (nadaswaram, thavil, ottu drone and
// jalra cymbals in raga Hamsadhwani), plus soft chimes and a temple bell.
//
//   npm run assets:audio      (needs ffmpeg on PATH to encode MP3)
//
// Outputs: public/assets/audio/background-music.mp3, door-open.mp3, temple-bell.mp3
import { writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

const SR = 44100;
const OUT = 'public/assets/audio';
mkdirSync(OUT, { recursive: true });

// deterministic random so every build is identical
let seed = 20270120;
const rand = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);

const sa = 277.18; // tonic (C#)
const ratio = { S: 1, R: 9 / 8, G: 5 / 4, P: 3 / 2, D: 5 / 3 };
const note = (n, oct = 0) => sa * ratio[n] * 2 ** oct;

function stereo(len) { return [new Float32Array(len), new Float32Array(len)]; }
function addMono(buf, i, v, pan = 0) {
  if (i < 0 || i >= buf[0].length) return;
  buf[0][i] += v * Math.cos((pan + 1) * Math.PI / 4);
  buf[1][i] += v * Math.sin((pan + 1) * Math.PI / 4);
}

// ---------- instruments ----------
function tanpuraPluck(buf, t, f, amp, pan) {
  const start = Math.floor(t * SR), len = Math.floor(5.5 * SR);
  for (let i = 0; i < len; i++) {
    const s = i / SR;
    const env = Math.min(1, s / 0.02) * Math.exp(-s / 2.2);
    let v = 0;
    for (let h = 1; h <= 10; h++) {
      // jawari: upper harmonics bloom slightly after the pluck
      const bloom = h > 2 ? Math.min(1, s / (0.25 + h * 0.03)) : 1;
      v += Math.sin(2 * Math.PI * f * h * s * (1 + 0.0004 * h)) * bloom / (h ** 1.15);
    }
    addMono(buf, start + i, v * env * amp, pan);
  }
}

function flute(buf, t, dur, f, amp, glideFrom) {
  const start = Math.floor(t * SR), len = Math.floor((dur + 0.6) * SR);
  let phase = 0;
  for (let i = 0; i < len; i++) {
    const s = i / SR;
    const att = Math.min(1, s / 0.18);
    const rel = s > dur ? Math.exp(-(s - dur) / 0.18) : 1;
    const vib = 1 + 0.006 * Math.sin(2 * Math.PI * 5.2 * s) * Math.min(1, s / 0.6);
    const g = glideFrom ? glideFrom + (f - glideFrom) * Math.min(1, s / 0.16) : f;
    phase += 2 * Math.PI * g * vib / SR;
    const tone = Math.sin(phase) + 0.18 * Math.sin(2 * phase) + 0.05 * Math.sin(3 * phase);
    const breath = (rand() * 2 - 1) * 0.035 * att;
    addMono(buf, start + i, (tone + breath) * att * rel * amp, 0.15);
  }
}

function veena(buf, t, f, amp, pan) {
  // Karplus–Strong plucked string
  const period = Math.max(2, Math.round(SR / f));
  const line = new Float32Array(period);
  for (let i = 0; i < period; i++) line[i] = (rand() * 2 - 1);
  const start = Math.floor(t * SR), len = Math.floor(3.5 * SR);
  let idx = 0, last = 0;
  for (let i = 0; i < len; i++) {
    const cur = line[idx];
    const next = 0.996 * 0.5 * (cur + last);
    last = cur; line[idx] = next; idx = (idx + 1) % period;
    addMono(buf, start + i, cur * amp * Math.min(1, i / 60), pan);
  }
}

function bell(buf, t, f, amp, pan, decay = 3.2) {
  const partials = [[1, 1], [2.0, 0.5], [2.76, 0.32], [5.4, 0.18], [8.93, 0.08]];
  const start = Math.floor(t * SR), len = Math.floor(decay * 2.2 * SR);
  for (let i = 0; i < len; i++) {
    const s = i / SR;
    let v = 0;
    for (const [r, a] of partials) v += a * Math.sin(2 * Math.PI * f * r * s) * Math.exp(-s * r / decay);
    addMono(buf, start + i, v * amp * Math.min(1, s / 0.003), pan);
  }
}

function noiseSwell(buf, t, dur, amp, cutoffFrom, cutoffTo) {
  const start = Math.floor(t * SR), len = Math.floor(dur * SR);
  let lp1 = 0, lp2 = 0;
  for (let i = 0; i < len; i++) {
    const p = i / len;
    const cutoff = cutoffFrom + (cutoffTo - cutoffFrom) * p;
    const a = 1 - Math.exp(-2 * Math.PI * cutoff / SR);
    lp1 += a * ((rand() * 2 - 1) - lp1); lp2 += a * (lp1 - lp2);
    const env = Math.sin(Math.PI * p) ** 2;
    addMono(buf, start + i, lp2 * env * amp, (rand() - 0.5) * 0.3);
  }
}

// nadaswaram: bright double-reed tone with formants, gamaka glides and kampita shakes
function nadaswaram(buf, t, dur, f, amp, pan, fromF, shake) {
  const start = Math.floor(t * SR), len = Math.floor((dur + 0.08) * SR);
  const H = [];
  for (let h = 1; h <= 22 && h * f < 9500; h++) {
    const x = h * f;
    H.push([h, (0.35 + 1.3 * Math.exp(-(((x - 1250) / 650) ** 2)) + 0.8 * Math.exp(-(((x - 2700) / 900) ** 2))) / h ** 0.55]);
  }
  let ph = 0;
  for (let i = 0; i < len; i++) {
    const s = i / SR;
    let g = fromF ? fromF + (f - fromF) * (1 - Math.exp(-s / 0.025)) : f;
    if (shake && s > 0.25) g *= 1 - 0.028 * (0.5 + 0.5 * Math.sin(2 * Math.PI * 5.2 * (s - 0.25)));
    else g *= 1 + 0.004 * Math.sin(2 * Math.PI * 6 * s);
    ph += 2 * Math.PI * g / SR;
    let v = 0;
    for (const [h, a] of H) v += a * Math.sin(h * ph);
    const env = Math.min(1, s / 0.03) * (s > dur ? Math.exp(-(s - dur) / 0.03) : 1) * (1 + 0.15 * Math.exp(-s / 0.08));
    addMono(buf, start + i, (v * 0.22 + (rand() * 2 - 1) * 0.02) * env * amp, pan);
  }
}

// ottu: steady reed drone added straight onto a finished loop
function ottu(buf, f0, amp) {
  const n = buf[0].length, f = Math.round(f0 * n / SR) * SR / n;
  for (let i = 0; i < n; i++) {
    const ph = 2 * Math.PI * f * i / SR;
    let v = 0;
    for (let h = 1; h <= 10; h++) v += Math.sin(h * ph) / h ** 0.8;
    const sw = 1 + 0.08 * Math.sin(2 * Math.PI * i / n * 6);
    buf[0][i] += v * amp * sw * 0.7; buf[1][i] += v * amp * sw * 0.7;
  }
}

// thavil right hand: sharp, ringing finger-cap slap
function thavilR(buf, t, amp, pan) {
  const start = Math.floor(t * SR), len = Math.floor(0.15 * SR);
  let lp = 0;
  for (let i = 0; i < len; i++) {
    const s = i / SR, nz = rand() * 2 - 1;
    lp += 0.35 * (nz - lp);
    const crack = (nz - lp) * Math.exp(-s / 0.01);
    const ring = (Math.sin(2 * Math.PI * 430 * s) + 0.5 * Math.sin(2 * Math.PI * 860 * s)) * Math.exp(-s / 0.04);
    addMono(buf, start + i, (crack * 0.8 + ring * 0.6) * amp, pan);
  }
}

// thavil left hand: deep stick stroke with a falling pitch
function thavilL(buf, t, amp, pan) {
  const start = Math.floor(t * SR), len = Math.floor(0.4 * SR);
  let ph = 0;
  for (let i = 0; i < len; i++) {
    const s = i / SR;
    ph += 2 * Math.PI * (75 + 70 * Math.exp(-s / 0.03)) / SR;
    const click = (rand() * 2 - 1) * Math.exp(-s / 0.003);
    addMono(buf, start + i, (Math.sin(ph) * Math.exp(-s / 0.16) + click * 0.5) * amp, pan);
  }
}

// jalra: small hand cymbals keeping the talam
function jalra(buf, t, amp, pan) {
  const parts = [3150, 4230, 5370, 6620, 8110], start = Math.floor(t * SR), len = Math.floor(0.9 * SR);
  for (let i = 0; i < len; i++) {
    const s = i / SR;
    let v = 0;
    for (let k = 0; k < parts.length; k++) v += Math.sin(2 * Math.PI * parts[k] * s + k) / (k + 1);
    addMono(buf, start + i, (v * Math.exp(-s / 0.3) + (rand() * 2 - 1) * 0.3 * Math.exp(-s / 0.03)) * Math.min(1, s / 0.001) * amp, pan);
  }
}

// ---------- effects ----------
function reverb(buf, mix = 0.28) {
  const combs = [1557, 1617, 1491, 1422, 1277, 1356], aps = [225, 556, 441];
  for (let ch = 0; ch < 2; ch++) {
    const x = buf[ch], wet = new Float32Array(x.length), off = ch * 23;
    for (const d0 of combs) {
      const d = d0 + off, line = new Float32Array(d); let k = 0, filt = 0;
      for (let i = 0; i < x.length; i++) {
        const y = line[k]; filt = y * 0.75 + filt * 0.25;
        line[k] = x[i] + filt * 0.84; k = (k + 1) % d; wet[i] += y / combs.length;
      }
    }
    for (const d of aps) {
      const line = new Float32Array(d); let k = 0;
      for (let i = 0; i < x.length; i++) {
        const b = line[k], y = -wet[i] + b; line[k] = wet[i] + b * 0.5; k = (k + 1) % d; wet[i] = y;
      }
    }
    for (let i = 0; i < x.length; i++) x[i] = x[i] * (1 - mix) + wet[i] * mix * 2.2;
  }
}

function normalise(buf, peak = 0.89) {
  let m = 0; for (const ch of buf) for (const v of ch) m = Math.max(m, Math.abs(v));
  for (const ch of buf) for (let i = 0; i < ch.length; i++) ch[i] = ch[i] / m * peak;
}

function writeMp3(name, buf, kbps = 96) {
  const n = buf[0].length, data = Buffer.alloc(44 + n * 4);
  data.write('RIFF', 0); data.writeUInt32LE(36 + n * 4, 4); data.write('WAVEfmt ', 8);
  data.writeUInt32LE(16, 16); data.writeUInt16LE(1, 20); data.writeUInt16LE(2, 22);
  data.writeUInt32LE(SR, 24); data.writeUInt32LE(SR * 4, 28); data.writeUInt16LE(4, 32);
  data.writeUInt16LE(16, 34); data.write('data', 36); data.writeUInt32LE(n * 4, 40);
  for (let i = 0; i < n; i++) for (let c = 0; c < 2; c++)
    data.writeInt16LE(Math.round(Math.max(-1, Math.min(1, buf[c][i])) * 32767), 44 + i * 4 + c * 2);
  const wav = `${OUT}/${name}.wav`;
  writeFileSync(wav, data);
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', wav, '-codec:a', 'libmp3lame', '-b:a', `${kbps}k`, `${OUT}/${name}.mp3`]);
  rmSync(wav);
  console.log('✓', `${name}.mp3`);
}

// ---------- 1. background music: Tamil "mangala isai" (auspicious music) ----------
// An ORIGINAL composition in the style played at Tamil housewarmings and
// weddings: two nadaswaram reeds playing a melody in raga Hamsadhwani
// (S R2 G3 P N3, the raga of Lord Vinayaka), an ottu reed drone, thavil
// drum strokes and jalra cymbals in adi talam (8 beats). ~58 s seamless loop.
{
  const BEAT = 0.6;                      // 100 beats per minute
  const CYCLES = 12, L = CYCLES * 8 * BEAT, TAIL = 6;
  const buf = stereo(Math.round((L + TAIL) * SR));
  const hz = { S: 1, R: 9 / 8, G: 5 / 4, P: 3 / 2, N: 15 / 8 };
  const sw = (n, o = 0) => sa * hz[n] * 2 ** o;

  // melody: [swara, octave, eighths]; each line is one 8-beat cycle (16 eighths)
  const tune = [
    [['G',0,2],['P',0,2],['N',0,4],['S',1,4],['N',0,2],['P',0,2]],
    [['G',0,2],['R',0,2],['G',0,2],['P',0,2],['R',0,4],['S',0,4]],
    [['S',0,2],['R',0,2],['G',0,2],['P',0,2],['N',0,2],['S',1,2],['R',1,2],['S',1,2]],
    [['N',0,2],['P',0,2],['G',0,2],['P',0,2],['N',0,8]],
    [['S',1,4],['R',1,2],['G',1,2],['R',1,4],['S',1,4]],
    [['N',0,2],['S',1,2],['R',1,2],['S',1,2],['N',0,2],['P',0,2],['G',0,4]],
    [['P',0,2],['G',0,2],['R',0,2],['G',0,2],['P',0,4],['N',0,2],['P',0,2]],
    [['G',0,4],['R',0,2],['S',0,2],['R',0,4],['S',0,4]],
    [['P',-1,2],['N',-1,2],['S',0,4],['R',0,2],['G',0,2],['P',0,4]],
    [['N',0,2],['S',1,2],['N',0,2],['P',0,2],['G',0,2],['P',0,2],['N',0,4]],
    [['S',1,2],['N',0,2],['P',0,2],['G',0,2],['R',0,2],['G',0,2],['P',0,4]],
    [['G',0,2],['R',0,2],['S',0,4],['S',0,8]],
  ];
  const E = BEAT / 2;
  let t = 0, prev = null;
  for (const cycle of tune) for (const [n, o, e] of cycle) {
    const f = sw(n, o), d = e * E;
    const glide = prev && prev !== f ? prev : null;
    const shake = d >= 1.1 && (n === 'G' || n === 'N' || n === 'R');
    nadaswaram(buf, t, d, f, 0.10, -0.2, glide, shake);
    nadaswaram(buf, t + 0.012, d, f * 1.002, 0.07, 0.25, glide, shake); // second player
    prev = f; t += d;
  }

  // thavil (right hand taps, left stick strokes) and jalra cymbals
  const R = [0, 2, 3, 5, 6, 8, 10, 11, 13, 14], Lh = [0, 6, 8, 12];
  for (let c = 0; c < CYCLES; c++) {
    const c0 = c * 8 * BEAT;
    const fill = c % 4 === 3;
    for (const k of R) if (!(fill && k >= 12)) thavilR(buf, c0 + k * E, k % 4 === 0 ? 0.32 : 0.22, 0.3);
    for (const k of Lh) thavilL(buf, c0 + k * E, k === 0 ? 0.55 : 0.4, -0.1);
    if (fill) for (let q = 0; q < 8; q++) thavilR(buf, c0 + 6 * BEAT + q * E / 2, 0.16 + q * 0.025, 0.3);
    for (let b = 0; b < 8; b++) jalra(buf, c0 + b * BEAT, b === 0 || b === 4 || b === 6 ? 0.07 : 0.035, -0.45);
  }

  reverb(buf, 0.2);
  for (const ch of buf) for (let i = 0; i < TAIL * SR; i++) ch[i] += ch[Math.round(L * SR) + i];
  const loop = buf.map((ch) => ch.slice(0, Math.round(L * SR)));
  // ottu drone (Sa + Pa), tuned so whole cycles fit the loop: seamless
  ottu(loop, sw('S', -1), 0.045);
  ottu(loop, sw('P', -1), 0.03);
  normalise(loop, 0.85);
  writeMp3('background-music', loop, 128);
}

// ---------- 2. door opening: soft air swell + chimes ----------
{
  const buf = stereo(4.5 * SR);
  // gentle wooden release thump
  for (let i = 0; i < 0.5 * SR; i++) {
    const s = i / SR;
    addMono(buf, i, Math.sin(2 * Math.PI * 70 * s) * Math.exp(-s / 0.09) * 0.5, 0);
  }
  noiseSwell(buf, 0.1, 2.6, 0.6, 300, 2400);
  [note('S', 2), note('G', 2), note('P', 2), note('D', 2), note('S', 3)]
    .forEach((f, i) => bell(buf, 0.6 + i * 0.16, f, 0.06, -0.6 + i * 0.3, 1.2));
  reverb(buf, 0.35);
  normalise(buf, 0.7);
  writeMp3('door-open', buf, 96);
}

// ---------- 3. temple bell ----------
{
  const buf = stereo(6 * SR);
  bell(buf, 0, note('S', 1), 0.5, 0, 3.8);
  bell(buf, 0, note('S', 1) * 1.003, 0.25, 0.2, 3.6); // slight beating, like real brass
  reverb(buf, 0.3);
  normalise(buf, 0.6);
  writeMp3('temple-bell', buf, 96);
}
