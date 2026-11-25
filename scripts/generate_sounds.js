const fs = require('fs');
const path = require('path');

const soundsDir = path.join(__dirname, '../assets/sounds');
if (!fs.existsSync(soundsDir)) {
  fs.mkdirSync(soundsDir, { recursive: true });
}

function createWavBuffer(sampleRate, durationSec, sampleFn) {
  const numSamples = Math.floor(sampleRate * durationSec);
  const dataSize = numSamples * 2;
  const buffer = Buffer.alloc(44 + dataSize);

  // RIFF Chunk
  buffer.write('RIFF', 0);
  buffer.writeUInt32LE(36 + dataSize, 4);
  buffer.write('WAVE', 8);

  // fmt subchunk
  buffer.write('fmt ', 12);
  buffer.writeUInt32LE(16, 16); // SubChunk1Size (16 for PCM)
  buffer.writeUInt16LE(1, 20); // AudioFormat (1 = PCM)
  buffer.writeUInt16LE(1, 22); // NumChannels (1 = mono)
  buffer.writeUInt32LE(sampleRate, 24); // SampleRate
  buffer.writeUInt32LE(sampleRate * 2, 28); // ByteRate
  buffer.writeUInt16LE(2, 32); // BlockAlign
  buffer.writeUInt16LE(16, 34); // BitsPerSample

  // data subchunk
  buffer.write('data', 36);
  buffer.writeUInt32LE(dataSize, 40);

  for (let i = 0; i < numSamples; i++) {
    const t = i / sampleRate;
    const sample = Math.max(-1, Math.min(1, sampleFn(t, durationSec)));
    const intSample = Math.floor(sample < 0 ? sample * 32768 : sample * 32767);
    buffer.writeInt16LE(intSample, 44 + i * 2);
  }

  return buffer;
}

const sampleRate = 22050;

// 1. Connect chimes: 8 ascending notes on pentatonic scale
const scale = [587.33, 659.25, 783.99, 880.0, 987.77, 1174.66, 1318.51, 1567.98];
scale.forEach((freq, idx) => {
  const buf = createWavBuffer(sampleRate, 0.22, (t) => {
    // Fundamental + subtle 2nd harmonic with smooth exponential decay
    const env = Math.exp(-t * 14);
    const wave = Math.sin(2 * Math.PI * freq * t) * 0.75 + Math.sin(4 * Math.PI * freq * t) * 0.25;
    return wave * env * 0.65;
  });
  fs.writeFileSync(path.join(soundsDir, `connect_${idx + 1}.wav`), buf);
});

// 2. Button click
const buttonBuf = createWavBuffer(sampleRate, 0.05, (t) => {
  const env = Math.exp(-t * 60);
  const freq = 450 - t * 3000;
  return Math.sin(2 * Math.PI * freq * t) * env * 0.55;
});
fs.writeFileSync(path.join(soundsDir, 'button.wav'), buttonBuf);

// 3. Invalid move buzz
const invalidBuf = createWavBuffer(sampleRate, 0.1, (t) => {
  const env = Math.exp(-t * 18);
  // Sawtooth-like low buzz at 130 Hz
  const phase = (t * 130) % 1;
  const wave = (phase - 0.5) * 2;
  return wave * env * 0.45;
});
fs.writeFileSync(path.join(soundsDir, 'invalid.wav'), invalidBuf);

// 4. Victory fanfare: 4 chord progression
const victoryBuf = createWavBuffer(sampleRate, 0.65, (t) => {
  let sample = 0;
  const chords = [
    { start: 0.0, dur: 0.14, freqs: [523.25, 659.25] }, // C5 + E5
    { start: 0.14, dur: 0.14, freqs: [659.25, 783.99] }, // E5 + G5
    { start: 0.28, dur: 0.14, freqs: [783.99, 1046.5] }, // G5 + C6
    { start: 0.42, dur: 0.23, freqs: [1046.5, 1318.5] }, // C6 + E6 finale
  ];

  for (const chord of chords) {
    if (t >= chord.start && t < chord.start + chord.dur) {
      const ct = t - chord.start;
      const env = Math.exp(-ct * (chord.start >= 0.42 ? 6 : 14));
      let chordWave = 0;
      for (const f of chord.freqs) {
        chordWave += Math.sin(2 * Math.PI * f * ct) * 0.5;
      }
      sample += chordWave * env * 0.6;
    }
  }

  return sample;
});
fs.writeFileSync(path.join(soundsDir, 'victory.wav'), victoryBuf);

console.log('Successfully generated all WAV sound files in assets/sounds/');
