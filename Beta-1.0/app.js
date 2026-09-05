const bands = [
  { id: 0, label: '31 Hz', frequency: 31, gain: 0, q: 0.7 },
  { id: 1, label: '63 Hz', frequency: 63, gain: 0, q: 0.9 },
  { id: 2, label: '125 Hz', frequency: 125, gain: 0, q: 1.1 },
  { id: 3, label: '250 Hz', frequency: 250, gain: 0, q: 1.3 },
  { id: 4, label: '500 Hz', frequency: 500, gain: 0, q: 1.4 },
  { id: 5, label: '1 kHz', frequency: 1000, gain: 0, q: 1.5 },
  { id: 6, label: '2 kHz', frequency: 2000, gain: 0, q: 1.6 },
  { id: 7, label: '4 kHz', frequency: 4000, gain: 0, q: 1.8 },
  { id: 8, label: '8 kHz', frequency: 8000, gain: 0, q: 2.2 },
  { id: 9, label: '16 kHz', frequency: 16000, gain: 0, q: 2.5 },
];

const presets = {
  flat: bands.map((band) => ({ ...band, gain: 0 })),
  bass: [
    { id: 0, label: '31 Hz', frequency: 31, gain: 4, q: 0.8 },
    { id: 1, label: '63 Hz', frequency: 63, gain: 5, q: 1.0 },
    { id: 2, label: '125 Hz', frequency: 125, gain: 3.5, q: 1.2 },
    { id: 3, label: '250 Hz', frequency: 250, gain: 1.5, q: 1.2 },
    { id: 4, label: '500 Hz', frequency: 500, gain: 0, q: 1.4 },
    { id: 5, label: '1 kHz', frequency: 1000, gain: 0, q: 1.5 },
    { id: 6, label: '2 kHz', frequency: 2000, gain: -1, q: 1.6 },
    { id: 7, label: '4 kHz', frequency: 4000, gain: -1.5, q: 1.8 },
    { id: 8, label: '8 kHz', frequency: 8000, gain: -2, q: 2.3 },
    { id: 9, label: '16 kHz', frequency: 16000, gain: -2.5, q: 2.7 },
  ],
  vocal: [
    { id: 0, label: '31 Hz', frequency: 31, gain: 0, q: 0.8 },
    { id: 1, label: '63 Hz', frequency: 63, gain: 0.5, q: 1.1 },
    { id: 2, label: '125 Hz', frequency: 125, gain: 1, q: 1.2 },
    { id: 3, label: '250 Hz', frequency: 250, gain: 2, q: 1.5 },
    { id: 4, label: '500 Hz', frequency: 500, gain: 3, q: 1.5 },
    { id: 5, label: '1 kHz', frequency: 1000, gain: 4.2, q: 1.6 },
    { id: 6, label: '2 kHz', frequency: 2000, gain: 5.5, q: 2.2 },
    { id: 7, label: '4 kHz', frequency: 4000, gain: 4.8, q: 2.5 },
    { id: 8, label: '8 kHz', frequency: 8000, gain: 1.5, q: 2.6 },
    { id: 9, label: '16 kHz', frequency: 16000, gain: 0.5, q: 2.7 },
  ],
  rock: [
    { id: 0, label: '31 Hz', frequency: 31, gain: 2.5, q: 0.9 },
    { id: 1, label: '63 Hz', frequency: 63, gain: 3.5, q: 0.9 },
    { id: 2, label: '125 Hz', frequency: 125, gain: 4, q: 1.1 },
    { id: 3, label: '250 Hz', frequency: 250, gain: 1.5, q: 1.2 },
    { id: 4, label: '500 Hz', frequency: 500, gain: 2, q: 1.5 },
    { id: 5, label: '1 kHz', frequency: 1000, gain: 2.5, q: 1.6 },
    { id: 6, label: '2 kHz', frequency: 2000, gain: 3.2, q: 2 },
    { id: 7, label: '4 kHz', frequency: 4000, gain: 3.8, q: 2.1 },
    { id: 8, label: '8 kHz', frequency: 8000, gain: 4.5, q: 2.4 },
    { id: 9, label: '16 kHz', frequency: 16000, gain: 3.5, q: 2.5 },
  ],
  jazz: [
    { id: 0, label: '31 Hz', frequency: 31, gain: 1, q: 0.9 },
    { id: 1, label: '63 Hz', frequency: 63, gain: 2.5, q: 1 },
    { id: 2, label: '125 Hz', frequency: 125, gain: 3.5, q: 1.1 },
    { id: 3, label: '250 Hz', frequency: 250, gain: 2.8, q: 1.3 },
    { id: 4, label: '500 Hz', frequency: 500, gain: 1.5, q: 1.5 },
    { id: 5, label: '1 kHz', frequency: 1000, gain: 1.2, q: 1.6 },
    { id: 6, label: '2 kHz', frequency: 2000, gain: 0.5, q: 1.8 },
    { id: 7, label: '4 kHz', frequency: 4000, gain: 1.8, q: 2 },
    { id: 8, label: '8 kHz', frequency: 8000, gain: 2.5, q: 2.4 },
    { id: 9, label: '16 kHz', frequency: 16000, gain: 2.2, q: 2.7 },
  ],
  podcast: [
    { id: 0, label: '31 Hz', frequency: 31, gain: 0.5, q: 0.8 },
    { id: 1, label: '63 Hz', frequency: 63, gain: 1.4, q: 0.9 },
    { id: 2, label: '125 Hz', frequency: 125, gain: 1.8, q: 1.1 },
    { id: 3, label: '250 Hz', frequency: 250, gain: 2.2, q: 1.3 },
    { id: 4, label: '500 Hz', frequency: 500, gain: 2.6, q: 1.5 },
    { id: 5, label: '1 kHz', frequency: 1000, gain: 4.5, q: 1.7 },
    { id: 6, label: '2 kHz', frequency: 2000, gain: 5.2, q: 2.1 },
    { id: 7, label: '4 kHz', frequency: 4000, gain: 3.8, q: 2.2 },
    { id: 8, label: '8 kHz', frequency: 8000, gain: 1.5, q: 2.5 },
    { id: 9, label: '16 kHz', frequency: 16000, gain: 0.8, q: 2.7 },
  ],
  mastering: [
    { id: 0, label: '31 Hz', frequency: 31, gain: 2.0, q: 0.7 },
    { id: 1, label: '63 Hz', frequency: 63, gain: 1.5, q: 1.0 },
    { id: 2, label: '125 Hz', frequency: 125, gain: 0.8, q: 1.1 },
    { id: 3, label: '250 Hz', frequency: 250, gain: 0.4, q: 1.4 },
    { id: 4, label: '500 Hz', frequency: 500, gain: 1.0, q: 1.4 },
    { id: 5, label: '1 kHz', frequency: 1000, gain: 1.6, q: 1.7 },
    { id: 6, label: '2 kHz', frequency: 2000, gain: 2.3, q: 1.9 },
    { id: 7, label: '4 kHz', frequency: 4000, gain: 2.8, q: 2.0 },
    { id: 8, label: '8 kHz', frequency: 8000, gain: 3.4, q: 2.4 },
    { id: 9, label: '16 kHz', frequency: 16000, gain: 2.6, q: 2.7 },
  ],
};

const state = {
  bands: structuredClone(bands),
  filters: [],
  audioContext: null,
  analyser: null,
  masterGain: null,
  eqInput: null,
  bypassInput: null,
  inputGain: null,
  isBypassed: false,
  demoOsc: null,
  audioPlayer: null,
  mediaSource: null,
  isInitialized: false,
  peakHoldEnabled: false,
  peakHoldValue: 0,
  peakHoldDecay: 0.95,
  lufsValue: -Infinity,
};

const eqGrid = document.getElementById('eqGrid');
const themeSelect = document.getElementById('themeSelect');
const presetSelect = document.getElementById('presetSelect');
const resetButton = document.getElementById('resetButton');
const bypassToggle = document.getElementById('bypassToggle');
const playButton = document.getElementById('playButton');
const stopButton = document.getElementById('stopButton');
const demoButton = document.getElementById('demoButton');
const audioFileInput = document.getElementById('audioFile');
const audioPlayer = document.getElementById('audioPlayer');
const masterGainInput = document.getElementById('masterGain');
const masterValueLabel = document.getElementById('masterValue');
const peakHoldToggle = document.getElementById('peakHoldToggle');
const lufsValueLabel = document.getElementById('lufsValue');
state.audioPlayer = audioPlayer;

function dbToGain(value) {
  return Math.pow(10, value / 20);
}

function formatDb(value) {
  return `${value.toFixed(1)} dB`;
}

function ensureAudioGraph() {
  if (state.isInitialized) {
    return;
  }

  const AudioCtor = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtor) {
    alert('This browser does not support Web Audio API.');
    return;
  }

  state.audioContext = new AudioCtor();
  state.masterGain = state.audioContext.createGain();
  state.masterGain.gain.value = 1;

  state.analyser = state.audioContext.createAnalyser();
  state.analyser.fftSize = 8192;
  state.analyser.smoothingTimeConstant = 0.85;

  state.eqInput = state.audioContext.createGain();
  state.bypassInput = state.audioContext.createGain();
  state.inputGain = state.audioContext.createGain();

  state.eqInput.gain.value = 1;
  state.bypassInput.gain.value = 0;

  state.inputGain.connect(state.eqInput);
  state.inputGain.connect(state.bypassInput);

  let previous = state.eqInput;
  state.filters = state.bands.map((band) => {
    const filter = state.audioContext.createBiquadFilter();
    filter.type = 'peaking';
    filter.frequency.value = band.frequency;
    filter.gain.value = band.gain;
    filter.Q.value = band.q;
    previous.connect(filter);
    previous = filter;
    return filter;
  });

  previous.connect(state.masterGain);
  state.bypassInput.connect(state.masterGain);
  state.masterGain.connect(state.analyser);
  state.analyser.connect(state.audioContext.destination);

  state.isInitialized = true;
  drawVisualizer();
}

function renderBands() {
  eqGrid.innerHTML = '';

  state.bands.forEach((band) => {
    const card = document.createElement('article');
    card.className = 'band-card';
    card.dataset.id = String(band.id);

    card.innerHTML = `
      <div class="band-header">
        <span class="band-name">${band.label}</span>
        <span class="band-value" data-value-for="gain">${band.gain.toFixed(1)} dB</span>
      </div>

      <div class="slider-group">
        <div class="slider-row">
          <label>Gain</label>
          <span>${band.gain.toFixed(1)} dB</span>
        </div>
        <input type="range" min="-12" max="12" step="0.1" value="${band.gain}" data-type="gain" data-band-id="${band.id}" />
      </div>

      <div class="slider-group">
        <div class="slider-row">
          <label>Freq</label>
          <span>${formatFrequency(band.frequency)}</span>
        </div>
        <input type="range" min="20" max="20000" step="1" value="${band.frequency}" data-type="frequency" data-band-id="${band.id}" />
      </div>

      <div class="slider-group">
        <div class="slider-row">
          <label>Q</label>
          <span>${band.q.toFixed(1)}</span>
        </div>
        <input type="range" min="0.1" max="10" step="0.1" value="${band.q}" data-type="q" data-band-id="${band.id}" />
      </div>
    `;

    eqGrid.appendChild(card);
  });

  eqGrid.querySelectorAll('input[type="range"]').forEach((input) => {
    input.addEventListener('input', handleRangeInput);
  });
}

function formatFrequency(value) {
  if (value >= 1000) {
    return `${(value / 1000).toFixed(1)} kHz`;
  }
  return `${Math.round(value)} Hz`;
}

function handleRangeInput(event) {
  const target = event.target;
  const bandId = Number(target.dataset.bandId);
  const type = target.dataset.type;
  const band = state.bands.find((item) => item.id === bandId);
  if (!band) {
    return;
  }

  const value = Number(target.value);
  band[type] = value;

  if (state.audioContext && state.filters[bandId]) {
    const filter = state.filters[bandId];
    if (type === 'gain') {
      filter.gain.value = value;
    }
    if (type === 'frequency') {
      filter.frequency.value = value;
    }
    if (type === 'q') {
      filter.Q.value = value;
    }
  }

  updateBandLabels();
}

function updateBandLabels() {
  const cards = eqGrid.querySelectorAll('.band-card');
  cards.forEach((card) => {
    const bandId = Number(card.dataset.id);
    const band = state.bands.find((item) => item.id === bandId);
    if (!band) {
      return;
    }

    const gainValue = card.querySelector('[data-value-for="gain"]');
    const gainSlider = card.querySelector('input[data-type="gain"]');
    const gainRow = gainSlider?.closest('.slider-group')?.querySelector('.slider-row span');
    const freqSlider = card.querySelector('input[data-type="frequency"]');
    const qSlider = card.querySelector('input[data-type="q"]');

    if (gainValue) gainValue.textContent = formatDb(band.gain);
    if (gainSlider) gainSlider.value = String(band.gain);
    if (gainRow) gainRow.textContent = formatDb(band.gain);
    if (freqSlider) {
      freqSlider.value = String(band.frequency);
      const nextLabel = freqSlider.closest('.slider-group')?.querySelector('.slider-row span');
      if (nextLabel) nextLabel.textContent = formatFrequency(band.frequency);
    }
    if (qSlider) {
      qSlider.value = String(band.q);
      const nextLabel = qSlider.closest('.slider-group')?.querySelector('.slider-row span');
      if (nextLabel) nextLabel.textContent = band.q.toFixed(1);
    }
  });
}

function applyPreset(name) {
  const preset = presets[name];
  if (!preset) {
    return;
  }

  state.bands = preset.map((band) => ({ ...band }));
  renderBands();

  if (state.audioContext && state.filters.length) {
    state.filters.forEach((filter, index) => {
      const band = state.bands[index];
      filter.gain.value = band.gain;
      filter.frequency.value = band.frequency;
      filter.Q.value = band.q;
    });
  }
}

function setupPresetSelector() {
  presetSelect.addEventListener('change', (event) => {
    const presetName = event.target.value;
    applyPreset(presetName);
  });

  resetButton.addEventListener('click', () => {
    presetSelect.value = 'flat';
    applyPreset('flat');
  });
}

function updateMasterDisplay() {
  const value = Number(masterGainInput.value);
  masterValueLabel.textContent = formatDb(value);
  if (state.masterGain) {
    state.masterGain.gain.value = dbToGain(value);
  }
}

function toggleBypass() {
  ensureAudioGraph();
  state.isBypassed = !state.isBypassed;
  state.eqInput.gain.value = state.isBypassed ? 0 : 1;
  state.bypassInput.gain.value = state.isBypassed ? 1 : 0;
  bypassToggle.textContent = `Bypass: ${state.isBypassed ? 'On' : 'Off'}`;
}

function stopDemoTone() {
  if (!state.demoOsc) {
    return;
  }

  const osc = state.demoOsc;
  const now = state.audioContext.currentTime;
  const gainNode = osc._eqGainNode;

  if (gainNode) {
    gainNode.gain.cancelScheduledValues(now);
    gainNode.gain.setValueAtTime(gainNode.gain.value || 0.0001, now);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);
  }

  osc.stop(now + 0.12);
  osc.disconnect();
  if (gainNode) {
    gainNode.disconnect();
  }
  state.demoOsc = null;
}

function playDemoTone() {
  ensureAudioGraph();
  stopDemoTone();
  if (!state.audioContext) {
    return;
  }

  const osc = state.audioContext.createOscillator();
  const gainNode = state.audioContext.createGain();
  osc.type = 'sawtooth';
  osc.frequency.value = 220;

  const now = state.audioContext.currentTime;
  gainNode.gain.setValueAtTime(0.0001, now);
  gainNode.gain.exponentialRampToValueAtTime(0.18, now + 0.02);
  gainNode.gain.exponentialRampToValueAtTime(0.0001, now + 0.38);

  osc._eqGainNode = gainNode;
  osc.connect(gainNode);
  gainNode.connect(state.inputGain);
  osc.start();
  state.demoOsc = osc;

  osc.stop(now + 0.39);
  document.getElementById('audioPlayer').pause();
}

function stopPlayback() {
  const player = state.audioPlayer;
  if (player) {
    player.pause();
    player.currentTime = 0;
  }

  stopDemoTone();
}

async function playCurrentAudio() {
  ensureAudioGraph();
  if (!state.audioContext) {
    return;
  }

  if (state.audioContext.state === 'suspended') {
    await state.audioContext.resume();
  }

  stopDemoTone();

  if (state.audioPlayer.src) {
    await state.audioPlayer.play();
    return;
  }

  playDemoTone();
}

function setupAudioInput() {
  audioFileInput.addEventListener('change', async (event) => {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }

    ensureAudioGraph();
    const url = URL.createObjectURL(file);
    audioPlayer.src = url;

    if (!state.mediaSource) {
      state.mediaSource = state.audioContext.createMediaElementSource(audioPlayer);
      state.mediaSource.connect(state.inputGain);
    }
  });
}

function setupThemeSelector() {
  const savedTheme = localStorage.getItem('eq-theme') || 'default';
  themeSelect.value = savedTheme;
  applyTheme(savedTheme);

  themeSelect.addEventListener('change', (event) => {
    const theme = event.target.value;
    applyTheme(theme);
    localStorage.setItem('eq-theme', theme);
  });
}

function applyTheme(theme) {
  const root = document.documentElement;
  root.classList.remove('theme-metallic', 'theme-analog', 'theme-leather');
  
  if (theme !== 'default') {
    root.classList.add(`theme-${theme}`);
  }
}

function updateMeters() {
  if (!state.analyser) {
    return;
  }

  const preMeterLeds = document.getElementById('preMeterLeds');
  const postMeterLeds = document.getElementById('postMeterLeds');

  if (!preMeterLeds || !postMeterLeds) {
    return;
  }

  const data = new Uint8Array(state.analyser.frequencyBinCount);
  state.analyser.getByteFrequencyData(data);
  const average = data.reduce((sum, value) => sum + value, 0) / data.length;
  const level = Math.min(Math.max((average / 255), 0), 1);

  // Update peak hold
  if (state.peakHoldEnabled) {
    if (level > state.peakHoldValue) {
      state.peakHoldValue = level;
    } else {
      state.peakHoldValue *= state.peakHoldDecay;
    }
  }

  // Calculate LUFS approximation
  const rms = Math.sqrt(data.reduce((sum, val) => sum + (val / 255) ** 2, 0) / data.length);
  state.lufsValue = rms > 0.00001 ? 20 * Math.log10(rms) - 23 : -Infinity;
  
  if (lufsValueLabel) {
    if (state.lufsValue === -Infinity) {
      lufsValueLabel.textContent = '-∞';
    } else {
      lufsValueLabel.textContent = state.lufsValue.toFixed(1);
    }
  }

  const ledCount = 12;
  const activeLeds = Math.round(level * ledCount);

  for (let i = 0; i < ledCount; i++) {
    let preId = `pre-led-${i}`;
    let postId = `post-led-${i}`;

    let preLed = document.getElementById(preId);
    let postLed = document.getElementById(postId);

    if (!preLed) {
      preLed = document.createElement('div');
      preLed.id = preId;
      preLed.className = 'led';
      preMeterLeds.appendChild(preLed);
    }

    if (!postLed) {
      postLed = document.createElement('div');
      postLed.id = postId;
      postLed.className = 'led';
      postMeterLeds.appendChild(postLed);
    }

    const isActive = i < activeLeds;
    if (isActive) {
      const intensity = Math.ceil((1 - (i / ledCount)) * 4);
      preLed.className = `led pre-active-${intensity}`;
      const boostIntensity = Math.ceil((1 - (i / ledCount)) * 4);
      postLed.className = `led post-active-${Math.min(boostIntensity + 1, 4)}`;
    } else {
      preLed.className = 'led';
      postLed.className = 'led';
    }
  }
}

function drawVisualizer() {
  const canvas = document.getElementById('visualizer');
  const ctx = canvas.getContext('2d');

  function toX(freq) {
    const minFreq = 20;
    const maxFreq = 20000;
    const ratio = (Math.log10(freq) - Math.log10(minFreq)) / (Math.log10(maxFreq) - Math.log10(minFreq));
    return ratio * canvas.width;
  }

  function getResponseAt(freq) {
    let totalGain = 0;
    for (const band of state.bands) {
      const relative = Math.log2(freq / band.frequency);
      const spread = 1.15 + band.q * 0.75;
      const bump = Math.exp(-0.5 * (relative / spread) ** 2) * band.gain;
      totalGain += bump;
    }
    return totalGain;
  }

  function renderFrame() {
    requestAnimationFrame(renderFrame);

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const gradient = ctx.createLinearGradient(0, 0, canvas.width, 0);
    gradient.addColorStop(0, '#55e1ff');
    gradient.addColorStop(0.5, '#5a7bff');
    gradient.addColorStop(1, '#7ce7b6');

    ctx.fillStyle = 'rgba(10, 13, 20, 0.82)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = 'rgba(255,255,255,0.09)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 5; i += 1) {
      const y = (canvas.height / 5) * i;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(canvas.width, y);
      ctx.stroke();
    }

    if (state.analyser) {
      updateMeters();
      const bufferLength = state.analyser.frequencyBinCount;
      const dataArray = new Uint8Array(bufferLength);
      state.analyser.getByteFrequencyData(dataArray);

      const barWidth = canvas.width / bufferLength * 2.8;
      for (let i = 0; i < bufferLength; i += 1) {
        const value = dataArray[i];
        const barHeight = (value / 255) * canvas.height * 0.55;
        const x = i * barWidth;
        const y = canvas.height - barHeight;
        ctx.fillStyle = 'rgba(93, 123, 255, 0.18)';
        ctx.fillRect(x, y, barWidth, barHeight);
      }
    }

    ctx.beginPath();
    let started = false;
    for (let i = 0; i <= 220; i += 1) {
      const freq = 20 * Math.pow(2, (i / 220) * Math.log2(20000 / 20));
      const gain = getResponseAt(freq);
      const x = toX(freq);
      const y = canvas.height - ((gain + 12) / 24) * canvas.height;
      if (!started) {
        ctx.moveTo(x, y);
        started = true;
      } else {
        ctx.lineTo(x, y);
      }
    }

    ctx.lineWidth = 2.5;
    ctx.strokeStyle = '#7ce7b6';
    ctx.shadowColor = 'rgba(124, 231, 182, 0.6)';
    ctx.shadowBlur = 10;
    ctx.stroke();
    ctx.shadowBlur = 0;

    const zeroLine = canvas.height - (12 / 24) * canvas.height;
    ctx.beginPath();
    ctx.moveTo(0, zeroLine);
    ctx.lineTo(canvas.width, zeroLine);
    ctx.strokeStyle = 'rgba(255,255,255,0.22)';
    ctx.stroke();

    // Draw peak hold line
    if (state.peakHoldEnabled && state.peakHoldValue > 0) {
      const peakY = canvas.height - (state.peakHoldValue * canvas.height * 0.55);
      ctx.beginPath();
      ctx.moveTo(0, peakY);
      ctx.lineTo(canvas.width, peakY);
      ctx.strokeStyle = 'rgba(255, 125, 125, 0.6)';
      ctx.lineWidth = 2;
      ctx.stroke();
    }
  }

  renderFrame();
}

function init() {
  renderBands();
  setupThemeSelector();
  setupPresetSelector();
  setupAudioInput();

  masterGainInput.addEventListener('input', () => {
    if (state.audioContext) {
      updateMasterDisplay();
      return;
    }
    masterValueLabel.textContent = formatDb(Number(masterGainInput.value));
  });

  bypassToggle.addEventListener('click', toggleBypass);
  playButton.addEventListener('click', playCurrentAudio);
  stopButton.addEventListener('click', stopPlayback);
  demoButton.addEventListener('click', playDemoTone);
  
  peakHoldToggle.addEventListener('click', () => {
    state.peakHoldEnabled = !state.peakHoldEnabled;
    state.peakHoldValue = 0;
    peakHoldToggle.textContent = `Peak Hold: ${state.peakHoldEnabled ? 'On' : 'Off'}`;
  });

  presetSelect.value = 'flat';
  masterValueLabel.textContent = formatDb(Number(masterGainInput.value));
}

init();
