class AmbientSounds {
  constructor() {
    this.context = null;
    this.gain = null;
    this.source = null;
    this.current = "none";
    this.volume = 50;
    this.buffers = new Map();
  }

  async apply(sound, volume) {
    if (!["none", "forest", "rain", "jazz"].includes(sound) || !Number.isFinite(volume) || volume < 0 || volume > 100) {
      throw new Error("Configuração de som ambiente inválida.");
    }
    if (sound === "none") {
      if (this.source) this.source.stop();
      this.source = null;
      this.current = sound;
      this.volume = volume;
      return;
    }
    if (!this.context) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) throw new Error("Este navegador não oferece suporte a áudio.");
      this.context = new AudioContextClass();
      this.gain = this.context.createGain();
      this.gain.gain.value = 0;
      this.gain.connect(this.context.destination);
    }
    if (this.context.state !== "running") await this.context.resume();
    if (this.context.state !== "running") throw new Error("O navegador não permitiu iniciar o áudio.");
    let buffer = this.buffers.get(sound);
    if (!buffer) {
      buffer = await this.createBuffer(sound);
      this.buffers.set(sound, buffer);
    }
    const now = this.context.currentTime;
    if (sound !== this.current || !this.source) {
      const source = this.context.createBufferSource();
      source.buffer = buffer;
      source.loop = true;
      source.connect(this.gain);
      source.start();
      if (this.source) this.source.stop();
      this.source = source;
    }
    this.gain.gain.setTargetAtTime(volume / 100, now, 0.03);
    this.current = sound;
    this.volume = volume;
  }

  async createBuffer(sound) {
    const OfflineContextClass = window.OfflineAudioContext || window.webkitOfflineAudioContext;
    if (!OfflineContextClass) throw new Error("Este navegador não consegue gerar os sons ambientes.");
    const duration = 24;
    const sampleRate = 24000;
    const audio = new OfflineContextClass(2, duration * sampleRate, sampleRate);
    const output = audio.createGain();
    output.gain.setValueAtTime(0, 0);
    output.gain.linearRampToValueAtTime(0.7, 0.05);
    output.gain.setValueAtTime(0.7, duration - 0.05);
    output.gain.linearRampToValueAtTime(0, duration);
    output.connect(audio.destination);

    const noise = audio.createBuffer(1, duration * sampleRate, sampleRate);
    const samples = noise.getChannelData(0);
    for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;

    function filteredNoise(frequency, gain, type = "lowpass") {
      const source = audio.createBufferSource();
      const filter = audio.createBiquadFilter();
      const level = audio.createGain();
      source.buffer = noise;
      filter.type = type;
      filter.frequency.value = frequency;
      level.gain.value = gain;
      source.connect(filter).connect(level).connect(output);
      source.start();
    }

    function noiseBurst(time, length, frequency, volume) {
      const source = audio.createBufferSource();
      const filter = audio.createBiquadFilter();
      const level = audio.createGain();
      source.buffer = noise;
      filter.type = "bandpass";
      filter.frequency.value = frequency;
      filter.Q.value = 0.8;
      level.gain.setValueAtTime(volume, time);
      level.gain.exponentialRampToValueAtTime(0.0001, time + length);
      source.connect(filter).connect(level).connect(output);
      source.start(time, time, length);
    }

    function tone(frequency, time, length, volume, type = "sine", endFrequency = frequency) {
      const oscillator = audio.createOscillator();
      const level = audio.createGain();
      oscillator.type = type;
      oscillator.frequency.setValueAtTime(frequency, time);
      oscillator.frequency.exponentialRampToValueAtTime(endFrequency, time + length);
      level.gain.setValueAtTime(0.0001, time);
      level.gain.linearRampToValueAtTime(volume, time + Math.min(0.03, length / 4));
      level.gain.exponentialRampToValueAtTime(0.0001, time + length);
      oscillator.connect(level).connect(output);
      oscillator.start(time);
      oscillator.stop(time + length);
    }

    if (sound === "forest") {
      filteredNoise(500, 0.15);
      filteredNoise(140, 0.13);
      for (let t = 0.2; t < duration - 0.2; t += 0.12 + Math.random() * 0.28) {
        noiseBurst(t, 0.025 + Math.random() * 0.08, 700 + Math.random() * 2300, 0.08 + Math.random() * 0.1);
      }
      for (const t of [3.1, 3.4, 9.6, 14.3, 14.55, 20.2]) {
        const frequency = 1150 + Math.random() * 450;
        tone(frequency, t, 0.16, 0.008, "sine", frequency * 1.18);
      }
    } else if (sound === "rain") {
      filteredNoise(2200, 0.22);
      filteredNoise(450, 0.14);
      for (let t = 0.2; t < duration - 0.2; t += 0.1 + Math.random() * 0.18) {
        noiseBurst(t, 0.04 + Math.random() * 0.05, 1400 + Math.random() * 2500, 0.045);
      }
    } else if (sound === "jazz") {
      filteredNoise(1800, 0.008);
      const chords = [
        [48, 52, 55, 59], [45, 48, 52, 55], [50, 53, 57, 60], [43, 47, 50, 53]
      ];
      const melody = [64, 67, 69, 71, 72, 71, 67, 64, 65, 69, 72, 69, 67, 65, 62, 59];
      const frequency = note => 440 * 2 ** ((note - 69) / 12);
      for (let bar = 0; bar < 8; bar++) {
        const start = bar * 3;
        const chord = chords[bar % chords.length];
        tone(frequency(chord[0] - 12), start, 1.2, 0.09);
        tone(frequency(chord[0] - 12), start + 1.5, 1.2, 0.07);
        for (const note of chord.slice(1)) {
          tone(frequency(note), start + 0.1, 1.9, 0.028);
          tone(frequency(note) * 2, start + 0.1, 0.7, 0.007);
        }
        for (let beat = 0; beat < 2; beat++) {
          const note = melody[(bar * 2 + beat) % melody.length];
          const time = start + 0.48 + beat * 1.5;
          tone(frequency(note), time, 1.15, 0.032);
          tone(frequency(note) * 2, time, 0.4, 0.008);
        }
      }
      for (let t = 0.3; t < duration - 0.2; t += 0.25 + Math.random() * 0.8) {
        noiseBurst(t, 0.012, 2500, 0.018);
      }
    }
    return audio.startRendering();
  }
}
