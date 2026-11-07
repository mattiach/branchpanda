// Synthesises the video's audio into public/audio as 16-bit stereo WAV.
// No samples, no downloads: everything here is sine waves, noise and a small
// Schroeder reverb, so the soundtrack carries no licence of its own.
//
//   node scripts/generate-audio.mjs

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const SR = 44_100;
const OUT = join(
  dirname(fileURLToPath(import.meta.url)),
  "..",
  "public",
  "audio"
);
const TAU = Math.PI * 2;

const writeWav = (name, left, right) => {
  const n = left.length;
  const buf = Buffer.alloc(44 + n * 4);
  buf.write("RIFF", 0);
  buf.writeUInt32LE(36 + n * 4, 4);
  buf.write("WAVEfmt ", 8);
  buf.writeUInt32LE(16, 16);
  buf.writeUInt16LE(1, 20);
  buf.writeUInt16LE(2, 22);
  buf.writeUInt32LE(SR, 24);
  buf.writeUInt32LE(SR * 4, 28);
  buf.writeUInt16LE(4, 32);
  buf.writeUInt16LE(16, 34);
  buf.write("data", 36);
  buf.writeUInt32LE(n * 4, 40);
  for (let i = 0; i < n; i += 1) {
    const l = Math.max(-1, Math.min(1, left[i]));
    const r = Math.max(-1, Math.min(1, right[i]));
    buf.writeInt16LE(Math.round(l * 32_767), 44 + i * 4);
    buf.writeInt16LE(Math.round(r * 32_767), 46 + i * 4);
  }
  writeFileSync(join(OUT, name), buf);
};

const normalize = (left, right, peak) => {
  let max = 0;
  for (let i = 0; i < left.length; i += 1) {
    max = Math.max(max, Math.abs(left[i]), Math.abs(right[i]));
  }
  const k = max > 0 ? peak / max : 1;
  for (let i = 0; i < left.length; i += 1) {
    left[i] *= k;
    right[i] *= k;
  }
};

// Schroeder reverb: four damped combs into two allpasses, per channel.
const reverb = (input, offset, feedback = 0.84, damp = 0.35) => {
  const out = new Float32Array(input.length);
  for (const d of [1557, 1617, 1491, 1422]) {
    const size = d + offset;
    const line = new Float32Array(size);
    let idx = 0;
    let store = 0;
    for (let i = 0; i < input.length; i += 1) {
      const y = line[idx];
      store = y * (1 - damp) + store * damp;
      line[idx] = input[i] + store * feedback;
      out[i] += y / 4;
      idx = (idx + 1) % size;
    }
  }
  for (const d of [225, 556]) {
    const size = d + offset;
    const line = new Float32Array(size);
    let idx = 0;
    for (let i = 0; i < out.length; i += 1) {
      const buffered = line[idx];
      const x = out[i];
      out[i] = buffered - x;
      line[idx] = x + buffered * 0.5;
      idx = (idx + 1) % size;
    }
  }
  return out;
};

const withReverb = (left, right, wet) => {
  const wl = reverb(left, 0);
  const wr = reverb(right, 23);
  for (let i = 0; i < left.length; i += 1) {
    left[i] = left[i] * (1 - wet) + wl[i] * wet;
    right[i] = right[i] * (1 - wet) + wr[i] * wet;
  }
};

// --- Music: 120 BPM electronic loop -------------------------------------
// Kick on every beat, off-beat hats, sub bass and a plucked arpeggio over
// Am → F → C → G. One bar is 2 s, i.e. 60 frames at 30 fps.
const MUSIC_SECONDS = 46;
const BEAT = 0.5;
const BAR = BEAT * 4;
const PROG = [
  [220.0, 261.63, 329.63],
  [174.61, 220.0, 261.63],
  [261.63, 329.63, 392.0],
  [196.0, 246.94, 293.66],
];

const music = () => {
  const n = MUSIC_SECONDS * SR;
  const left = new Float32Array(n);
  const right = new Float32Array(n);
  let seed = 3;
  const random = () => {
    seed = (seed * 16_807) % 2_147_483_647;
    return seed / 2_147_483_647 - 0.5;
  };
  const add = (i, l, r) => {
    if (i < n) {
      left[i] += l;
      right[i] += r;
    }
  };
  const bars = Math.ceil(MUSIC_SECONDS / BAR);
  for (let bar = 0; bar < bars; bar += 1) {
    const chord = PROG[bar % PROG.length];
    const intro = bar < 2; // first two bars: arpeggio only
    for (let beat = 0; beat < 4; beat += 1) {
      const t0 = bar * BAR + beat * BEAT;
      const s0 = Math.floor(t0 * SR);
      if (!intro) {
        // Kick: pitch-dropping sine.
        for (let k = 0; k < 0.35 * SR; k += 1) {
          const t = k / SR;
          const f = 45 + 110 * Math.exp(-t * 28);
          const v = 0.9 * Math.exp(-t * 9) * Math.sin(TAU * f * t);
          add(s0 + k, v, v);
        }
        // Off-beat hat: short high-passed noise burst.
        const h0 = Math.floor((t0 + BEAT / 2) * SR);
        let prev = 0;
        for (let k = 0; k < 0.06 * SR; k += 1) {
          const x = random();
          const v = 0.16 * (x - prev) * Math.exp((-k / SR) * 70);
          prev = x;
          add(h0 + k, v * 0.8, v);
        }
        // Sub bass on the root, ducked by the kick.
        const root = chord[0] / 4;
        for (let k = 0; k < BEAT * SR; k += 1) {
          const t = k / SR;
          const duck = Math.min(1, t / 0.12);
          const v = 0.28 * duck * Math.sin(TAU * root * (t0 + t));
          add(s0 + k, v, v);
        }
      }
      // Arpeggio: 8th-note plucks, up the chord and an octave.
      for (let e = 0; e < 2; e += 1) {
        const step = beat * 2 + e;
        const f = chord[step % 3] * (step >= 3 && step < 6 ? 2 : 1);
        const p0 = Math.floor((t0 + e * (BEAT / 2)) * SR);
        const pan = step % 2 ? 0.65 : 0.35;
        for (let k = 0; k < 0.4 * SR; k += 1) {
          const t = k / SR;
          const env = Math.exp(-t * 9) * Math.min(1, t / 0.003);
          const v =
            0.13 *
            env *
            (Math.sin(TAU * f * t) + 0.35 * Math.sin(TAU * f * 2 * t + 0.5));
          add(p0 + k, v * (1 - pan) * 2, v * pan * 2);
        }
      }
    }
  }
  withReverb(left, right, 0.18);
  for (let i = 0; i < n; i += 1) {
    const t = i / SR;
    const g = Math.min(1, t / 0.5, (MUSIC_SECONDS - t) / 3);
    left[i] *= g;
    right[i] *= g;
  }
  normalize(left, right, 0.8);
  writeWav("music.wav", left, right);
};

mkdirSync(OUT, { recursive: true });
music();
