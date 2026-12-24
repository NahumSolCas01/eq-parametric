// Band-count limits (Beta 4.0). Declared first: `state` below uses them.
const MIN_BANDS = 1;
const MAX_BANDS = 10;
const DEFAULT_BAND_COUNT = 1;
const BAND_COUNT_KEY = 'eq-band-count';
const BAND_MIN_FREQUENCY = 20;
const BAND_MAX_FREQUENCY = 20000;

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
  bandCount: DEFAULT_BAND_COUNT,
  vizColors: null,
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
  currentTrackId: null,
  currentObjectUrl: null,
  repeatMode: 'off',
  library: [],
  history: [],
  database: null,
  collapsedArtists: new Set(),
  collapsedAlbums: new Set(),
  selectedTrackIds: new Set(),
  playlists: [],
  playlistCreationActive: false,
  isInitialized: false,
  peakHoldEnabled: false,
  peakHoldValue: 0,
  peakHoldDecay: 0.95,
  lufsValue: -Infinity,
  bandAnalysers: [],
  bandMonitorFilters: [],
  customPresets: [],
  ffmpegInstance: null,
};

const eqGrid = document.getElementById('eqGrid');
const themeSelect = document.getElementById('themeSelect');
const presetSelect = document.getElementById('presetSelect');
const savePresetButton = document.getElementById('savePresetButton');
const customPresetNameInput = document.getElementById('customPresetName');
const confirmSavePresetButton = document.getElementById('confirmSavePresetButton');
const cancelSavePresetButton = document.getElementById('cancelSavePresetButton');
const deletePresetButton = document.getElementById('deletePresetButton');
const resetButton = document.getElementById('resetButton');
const bypassToggle = document.getElementById('bypassToggle');
const playButton = document.getElementById('playButton');
const stopButton = document.getElementById('stopButton');
const demoButton = document.getElementById('demoButton');
const loopPlaylistButton = document.getElementById('loopPlaylistButton');
const loopTrackButton = document.getElementById('loopTrackButton');
const eqViewButton = document.getElementById('eqViewButton');
const libraryViewButton = document.getElementById('libraryViewButton');
const settingsViewButton = document.getElementById('settingsViewButton');
const audioFileInput = document.getElementById('audioFile');
const folderInput = document.getElementById('folderInput');
const playlistInput = document.getElementById('playlistInput');
const zipFileInput = document.getElementById('zipInput');
const pcmSampleRateInput = document.getElementById('pcmSampleRate');
const pcmChannelsInput = document.getElementById('pcmChannels');
const pcmEncodingInput = document.getElementById('pcmEncoding');
const audioPlayer = document.getElementById('audioPlayer');
const masterGainInput = document.getElementById('masterGain');
const masterValueLabel = document.getElementById('masterValue');
const peakHoldToggle = document.getElementById('peakHoldToggle');
const lufsValueLabel = document.getElementById('lufsValue');
const libraryBody = document.getElementById('libraryBody');
const libraryCountLabel = document.getElementById('libraryCount');
const historyCountLabel = document.getElementById('historyCount');
const libraryStatusLabel = document.getElementById('libraryStatus');
const libraryFolders = document.getElementById('libraryFolders');
const playlistNameInput = document.getElementById('playlistNameInput');
const createPlaylistButton = document.getElementById('createPlaylistButton');
const playlistModeButton = document.getElementById('playlistModeButton');
const cancelPlaylistButton = document.getElementById('cancelPlaylistButton');
const playlistCreationForm = document.getElementById('playlistCreationForm');
const selectedTrackCountLabel = document.getElementById('selectedTrackCount');
const playlistList = document.getElementById('playlistList');
const nowPlayingTitleLabel = document.getElementById('nowPlayingTitle');
const nowPlayingPathLabel = document.getElementById('nowPlayingPath');
const previousTrackButton = document.getElementById('previousTrackButton');
const nextTrackButton = document.getElementById('nextTrackButton');
const previousTrackNameLabel = document.getElementById('previousTrackName');
const nextTrackNameLabel = document.getElementById('nextTrackName');
const vinylTitleLabel = document.getElementById('vinylTitle');
const vinylArtistLabel = document.getElementById('vinylArtist');
const vinylDisc = document.getElementById('vinylDisc');
const uiHideButton = document.getElementById('uiHideButton');
const playerBar = document.querySelector('.player-bar');
const playerToggle = document.getElementById('playerToggle');
const playerCurrent = document.getElementById('playerCurrent');
const playerSeek = document.getElementById('playerSeek');
const playerDuration = document.getElementById('playerDuration');
const playerMute = document.getElementById('playerMute');
const playerVolume = document.getElementById('playerVolume');
state.audioPlayer = audioPlayer;

const AUDIO_EXTENSIONS = /\.(mp3|mp4|wav|aif|aiff|aifc|pcm|flac|alac|ogg|oga|m4a|aac|webm)$/i;
const FFMPEG_AUDIO_EXTENSIONS = /\.(aif|aiff|aifc|alac|pcm)$/i;
const PLAYLIST_EXTENSIONS = /\.(m3u|m3u8)$/i;
const DATABASE_NAME = 'parametric-eq-library';
const DATABASE_VERSION = 3;
const bandCountInput = document.getElementById('bandCountInput');
const bandCountValue = document.getElementById('bandCountValue');

function dbToGain(value) {
  return Math.pow(10, value / 20);
}
async function playAlbum(track) {
  const albumTracks = [...state.library]
    .filter((item) => item.artist === track.artist && item.album === track.album && item.playable && item.file)
    .sort((first, second) => first.sortOrder - second.sortOrder);
  const firstTrack = albumTracks[0];
  if (firstTrack) {
    await playTrack(firstTrack.id);
  }
}

function getNativeMediaPlugin() {
  return window.Capacitor?.isNativePlatform?.()
    ? window.Capacitor.Plugins?.MediaSession
    : null;
}

let nativeMediaSessionCleared = false;

function syncNativeMediaSession() {
  const isPlaying = !audioPlayer.paused && !audioPlayer.ended;
  if (!isPlaying && nativeMediaSessionCleared) {
    return;
  }
  if (isPlaying) {
    nativeMediaSessionCleared = false;
  }

  const mediaPlugin = getNativeMediaPlugin();
  const track = state.library.find((item) => item.id === state.currentTrackId);
  if (!mediaPlugin || !track || !audioPlayer.src) {
    return;
  }

  const playableTracks = getPlayableTracks();
  const trackIndex = playableTracks.findIndex((item) => item.id === track.id);
  const nextTrack = trackIndex >= 0 ? getNextTrackForAlbumFlow(track) : null;
  const position = Number.isFinite(audioPlayer.currentTime) ? Math.round(audioPlayer.currentTime * 1000) : 0;
  const duration = Number.isFinite(audioPlayer.duration) ? Math.round(audioPlayer.duration * 1000) : 0;

  mediaPlugin.updateSession({
    title: getTrackDisplayName(track),
    artist: track.artist || '',
    album: track.album || '',
    playing: isPlaying,
    position,
    duration,
    hasPrevious: trackIndex > 0 || playableTracks.length === 1,
    hasNext: Boolean(nextTrack),
    repeatMode: state.repeatMode,
  }).catch((error) => {
    console.error('Unable to update the Android media session:', error);
  });
}

function clearNativeMediaSession() {
  nativeMediaSessionCleared = true;
  const mediaPlugin = getNativeMediaPlugin();
  if (!mediaPlugin) {
    return;
  }

  mediaPlugin.clearSession().catch((error) => {
    console.error('Unable to clear the Android media session:', error);
  });
}

function setupNativeMediaControls() {
  const mediaPlugin = getNativeMediaPlugin();
  if (!mediaPlugin) {
    return;
  }

  try {
    mediaPlugin.addListener('mediaAction', ({ action, position }) => {
      switch (action) {
        case 'play':
          togglePlayback();
          break;
        case 'pause':
          audioPlayer.pause();
          stopDemoTone();
          break;
        case 'stop':
          stopPlayback();
          break;
        case 'previous':
          navigateTrack(-1);
          break;
        case 'next':
          navigateTrack(1);
          break;
        case 'loopPlaylist':
          setRepeatMode('playlist');
          break;
        case 'loopTrack':
          setRepeatMode('track');
          break;
        case 'seekTo':
          if (Number.isFinite(position) && Number.isFinite(audioPlayer.duration)) {
            audioPlayer.currentTime = Math.max(0, Math.min(position, audioPlayer.duration));
          }
          break;
        case 'dismiss':
          clearNativeMediaSession();
          break;
        default:
          console.warn(`Unsupported Android media action: ${action}`);
      }
    });
  } catch (error) {
    console.error('Unable to listen for Android media actions:', error);
  }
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

  // The graph always holds MAX_BANDS filters; the ones beyond the visible
  // band count stay flat (0 dB). syncAudioFilters() maps bands to filters.
  let previous = state.eqInput;
  state.filters = Array.from({ length: MAX_BANDS }, () => {
    const filter = state.audioContext.createBiquadFilter();
    filter.type = 'peaking';
    filter.gain.value = 0;
    previous.connect(filter);
    previous = filter;
    return filter;
  });

  state.bandMonitorFilters = [];
  state.bandAnalysers = state.filters.map(() => {
    const bandFilter = state.audioContext.createBiquadFilter();
    bandFilter.type = 'bandpass';
    const analyser = state.audioContext.createAnalyser();
    analyser.fftSize = 256;
    analyser.smoothingTimeConstant = 0.75;
    state.inputGain.connect(bandFilter);
    bandFilter.connect(analyser);
    state.bandMonitorFilters.push(bandFilter);
    return analyser;
  });

  previous.connect(state.masterGain);
  state.bypassInput.connect(state.masterGain);
  state.masterGain.connect(state.analyser);
  state.analyser.connect(state.audioContext.destination);

  state.isInitialized = true;
  syncAudioFilters();
  drawVisualizer();
}

function renderBands() {
  eqGrid.innerHTML = '';

  state.bands.forEach((band) => {
    band.enabled = band.enabled !== false;
    const card = document.createElement('article');
    card.className = 'band-card';
    card.classList.toggle('band-disabled', !band.enabled);
    card.dataset.id = String(band.id);

    card.innerHTML = `
      <div class="band-header">
        <span class="band-name">${band.label}</span>
        <span class="band-value" data-value-for="gain">${band.gain.toFixed(1)} dB</span>
        <button class="band-power-toggle" type="button" aria-pressed="${band.enabled}" aria-label="${band.enabled ? 'Disable' : 'Enable'} ${band.label}">${band.enabled ? 'On' : 'Off'}</button>
      </div>

      <div class="band-meter" role="meter" aria-label="${band.label} level" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
        <span class="band-meter-fill"></span>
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
  eqGrid.querySelectorAll('.band-power-toggle').forEach((button) => {
    button.addEventListener('click', handleBandPowerToggle);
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
  if (type === 'frequency') {
    band.label = formatBandLabel(value);
    const nameLabel = target.closest('.band-card')?.querySelector('.band-name');
    if (nameLabel) {
      nameLabel.textContent = band.label;
    }
  }

  if (presetSelect.value !== 'custom') {
    presetSelect.value = 'custom';
  }

  if (state.audioContext && state.filters[bandId]) {
    const filter = state.filters[bandId];
    if (type === 'gain') {
      filter.gain.value = band.enabled ? value : 0;
    }
    if (type === 'frequency') {
      filter.frequency.value = value;
      state.bandMonitorFilters[bandId].frequency.value = value;
    }
    if (type === 'q') {
      filter.Q.value = value;
      state.bandMonitorFilters[bandId].Q.value = Math.max(0.1, value);
    }
  }

  updateBandLabels();
}

function handleBandPowerToggle(event) {
  const bandId = Number(event.currentTarget.closest('.band-card').dataset.id);
  const band = state.bands.find((item) => item.id === bandId);
  if (!band) {
    return;
  }
  band.enabled = !band.enabled;
  if (state.filters[bandId]) {
    state.filters[bandId].gain.value = band.enabled ? band.gain : 0;
  }
  if (presetSelect.value !== 'custom') {
    presetSelect.value = 'custom';
  }
  updateBandLabels();
}

function updateBandMeters() {
  state.bandAnalysers.forEach((analyser, index) => {
    const card = eqGrid.querySelector(`[data-id="${index}"]`);
    const meter = card?.querySelector('.band-meter');
    const fill = card?.querySelector('.band-meter-fill');
    if (!meter || !fill) {
      return;
    }
    const samples = new Uint8Array(analyser.fftSize);
    analyser.getByteTimeDomainData(samples);
    const rms = Math.sqrt(samples.reduce((sum, sample) => sum + ((sample - 128) / 128) ** 2, 0) / samples.length);
    const level = Math.min(100, Math.round(rms * 240));
    fill.style.width = `${level}%`;
    meter.setAttribute('aria-valuenow', String(level));
  });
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
    const powerButton = card.querySelector('.band-power-toggle');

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
    if (powerButton) {
      powerButton.textContent = band.enabled ? 'On' : 'Off';
      powerButton.setAttribute('aria-pressed', String(band.enabled));
      powerButton.setAttribute('aria-label', `${band.enabled ? 'Disable' : 'Enable'} ${band.label}`);
    }
    card.classList.toggle('band-disabled', !band.enabled);
  });
}

// ---------------------------------------------------------------------------
// Band count (Beta 4.0): the user picks 1-10 bands in Settings.
// ---------------------------------------------------------------------------

function formatBandLabel(frequency) {
  if (frequency >= 1000) {
    const kilohertz = frequency / 1000;
    return `${parseFloat(kilohertz.toFixed(1))} kHz`;
  }
  return `${Math.round(frequency)} Hz`;
}

function roundBandFrequency(frequency) {
  const step = frequency < 100 ? 1 : frequency < 1000 ? 5 : frequency < 10000 ? 50 : 100;
  return Math.round(frequency / step) * step;
}

// The audible range is split into `count` equal slices (on a log scale) and
// each band sits in the middle of its slice.
function getBandFrequencies(count) {
  return Array.from({ length: count }, (_, index) => (
    roundBandFrequency(BAND_MIN_FREQUENCY * (BAND_MAX_FREQUENCY / BAND_MIN_FREQUENCY) ** ((index + 0.5) / count))
  ));
}

// Q that makes neighbouring bands meet: wider when there are fewer bands.
function getQForBandCount(count) {
  const octaves = Math.log2(BAND_MAX_FREQUENCY / BAND_MIN_FREQUENCY) / count;
  const ratio = 2 ** octaves;
  const q = Math.sqrt(ratio) / (ratio - 1);
  return Math.round(Math.min(4, Math.max(0.3, q)) * 10) / 10;
}

// Gain of a band layout at any frequency, interpolated on a log scale.
function interpolateBandGain(sourceBands, frequency) {
  const points = sourceBands
    .map((band) => ({ frequency: band.frequency, gain: band.enabled === false ? 0 : band.gain }))
    .sort((first, second) => first.frequency - second.frequency);
  if (!points.length) {
    return 0;
  }
  if (frequency <= points[0].frequency) {
    return points[0].gain;
  }
  const last = points[points.length - 1];
  if (frequency >= last.frequency) {
    return last.gain;
  }
  const upperIndex = points.findIndex((point) => point.frequency >= frequency);
  const lower = points[upperIndex - 1];
  const upper = points[upperIndex];
  const position = Math.log(frequency / lower.frequency) / Math.log(upper.frequency / lower.frequency);
  return lower.gain + (upper.gain - lower.gain) * position;
}

// Fits any band layout (a preset, a saved preset or the current bands) to `count` bands.
function resampleBands(sourceBands, count) {
  if (sourceBands.length === count) {
    return sourceBands.map((band, index) => ({ ...band, id: index, enabled: band.enabled !== false }));
  }
  if (count === 1) {
    // A single band takes the source's strongest point, so presets still mean something.
    const strongest = sourceBands
      .filter((band) => band.enabled !== false)
      .reduce((best, band) => (Math.abs(band.gain) > Math.abs(best?.gain ?? 0) ? band : best), null);
    const frequency = strongest ? strongest.frequency : 1000;
    return [{
      id: 0,
      label: formatBandLabel(frequency),
      frequency,
      gain: strongest ? strongest.gain : 0,
      q: 0.7,
      enabled: true,
    }];
  }
  const q = getQForBandCount(count);
  return getBandFrequencies(count).map((frequency, index) => ({
    id: index,
    label: formatBandLabel(frequency),
    frequency,
    gain: Math.round(Math.min(12, Math.max(-12, interpolateBandGain(sourceBands, frequency))) * 10) / 10,
    q,
    enabled: true,
  }));
}

function syncAudioFilters() {
  if (!state.audioContext || !state.filters.length) {
    return;
  }
  state.filters.forEach((filter, index) => {
    const band = state.bands[index];
    const monitor = state.bandMonitorFilters[index];
    filter.gain.value = band && band.enabled ? band.gain : 0;
    filter.frequency.value = band ? band.frequency : 1000;
    filter.Q.value = band ? band.q : 1;
    monitor.frequency.value = band ? band.frequency : 1000;
    monitor.Q.value = band ? Math.max(0.1, band.q) : 1;
  });
}

function loadBandCount() {
  const saved = Number(localStorage.getItem(BAND_COUNT_KEY));
  return Number.isInteger(saved) && saved >= MIN_BANDS && saved <= MAX_BANDS ? saved : DEFAULT_BAND_COUNT;
}

function setBandCount(count) {
  state.bandCount = count;
  localStorage.setItem(BAND_COUNT_KEY, String(count));
  bandCountValue.textContent = String(count);

  const selected = presetSelect.value;
  if (selected.startsWith('custom:')) {
    applyCustomPreset(selected.slice('custom:'.length));
  } else if (presets[selected]) {
    applyPreset(selected);
  } else {
    state.bands = resampleBands(state.bands, count);
    renderBands();
    syncAudioFilters();
  }
}

function setupBandCountSetting() {
  bandCountInput.value = String(state.bandCount);
  bandCountValue.textContent = String(state.bandCount);
  bandCountInput.addEventListener('input', () => setBandCount(Number(bandCountInput.value)));
}

function applyPreset(name) {
  const preset = presets[name];
  if (!preset) {
    return;
  }

  state.bands = resampleBands(preset, state.bandCount);
  renderBands();
  syncAudioFilters();
}

function applyCustomPreset(presetId) {
  const preset = state.customPresets.find((item) => item.id === presetId);
  if (!preset) {
    return;
  }
  state.bands = resampleBands(preset.bands, state.bandCount);
  renderBands();
  syncAudioFilters();
}

function renderCustomPresetOptions() {
  presetSelect.querySelectorAll('[data-custom-preset]').forEach((option) => option.remove());
  state.customPresets.forEach((preset) => {
    const option = document.createElement('option');
    option.value = `custom:${preset.id}`;
    option.textContent = preset.name;
    option.dataset.customPreset = 'true';
    presetSelect.appendChild(option);
  });
  deletePresetButton.hidden = !presetSelect.value.startsWith('custom:');
}

function setPresetSaveFormVisible(visible) {
  customPresetNameInput.hidden = !visible;
  confirmSavePresetButton.hidden = !visible;
  cancelSavePresetButton.hidden = !visible;
  savePresetButton.hidden = visible;
  if (visible) {
    customPresetNameInput.focus();
  }
}

async function saveCustomPreset() {
  const name = customPresetNameInput.value.trim();
  if (!name || !state.database) {
    customPresetNameInput.focus();
    return;
  }
  const preset = {
    id: crypto.randomUUID(),
    name,
    bands: state.bands.map((band) => ({ ...band })),
    createdAt: new Date().toISOString(),
  };
  await databaseRequest('customPresets', 'readwrite', (store) => store.put(preset));
  state.customPresets.push(preset);
  renderCustomPresetOptions();
  presetSelect.value = `custom:${preset.id}`;
  customPresetNameInput.value = '';
  setPresetSaveFormVisible(false);
}

async function deleteCustomPreset() {
  const presetId = presetSelect.value.slice('custom:'.length);
  const preset = state.customPresets.find((item) => item.id === presetId);
  if (!preset || !confirm(`Delete the custom preset "${preset.name}"?`)) {
    return;
  }
  await databaseRequest('customPresets', 'readwrite', (store) => store.delete(presetId));
  state.customPresets = state.customPresets.filter((item) => item.id !== presetId);
  renderCustomPresetOptions();
  presetSelect.value = 'custom';
}

function setupPresetSelector() {
  presetSelect.addEventListener('change', (event) => {
    const presetName = event.target.value;
    if (presetName.startsWith('custom:')) {
      applyCustomPreset(presetName.slice('custom:'.length));
    } else if (presetName !== 'custom') {
      applyPreset(presetName);
    }
    deletePresetButton.hidden = !presetName.startsWith('custom:');
  });

  savePresetButton.addEventListener('click', () => setPresetSaveFormVisible(true));
  confirmSavePresetButton.addEventListener('click', saveCustomPreset);
  cancelSavePresetButton.addEventListener('click', () => setPresetSaveFormVisible(false));
  deletePresetButton.addEventListener('click', deleteCustomPreset);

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
  clearNativeMediaSession();
}

function stopPlayback() {
  const player = state.audioPlayer;
  if (player) {
    player.pause();
    player.currentTime = 0;
  }

  stopDemoTone();
  clearNativeMediaSession();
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

  const currentTrack = state.library.find((track) => track.id === state.currentTrackId);
  if (currentTrack?.file) {
    await playTrack(currentTrack.id);
    return;
  }

  if (state.audioPlayer.src) {
    await state.audioPlayer.play();
    if (currentTrack) {
      await recordTrackPlayback(currentTrack);
    }
    return;
  }

  playDemoTone();
}

function openLibraryDatabase() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DATABASE_NAME, DATABASE_VERSION);

    request.onupgradeneeded = () => {
      const database = request.result;
      if (!database.objectStoreNames.contains('tracks')) {
        const tracks = database.createObjectStore('tracks', { keyPath: 'id' });
        tracks.createIndex('sourceKey', 'sourceKey', { unique: true });
      }
      if (!database.objectStoreNames.contains('history')) {
        database.createObjectStore('history', { keyPath: 'id', autoIncrement: true });
      }
      if (!database.objectStoreNames.contains('playlists')) {
        database.createObjectStore('playlists', { keyPath: 'id' });
      }
      if (!database.objectStoreNames.contains('customPresets')) {
        database.createObjectStore('customPresets', { keyPath: 'id' });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

function databaseRequest(storeName, mode, callback) {
  return new Promise((resolve, reject) => {
    const transaction = state.database.transaction(storeName, mode);
    const request = callback(transaction.objectStore(storeName));
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

function getTrackSourceKey(file, relativePath = '') {
  return `${relativePath || file.name}|${file.size}|${file.lastModified}`;
}

function normalizeGroupName(value, fallback) {
  const normalized = String(value || '').trim().toUpperCase();
  return normalized || fallback;
}

function parseTrackName(fileName) {
  const withoutExtension = fileName.replace(/\.[^/.]+$/, '').trim();
  const separator = withoutExtension.indexOf(' - ');
  if (separator > 0) {
    return {
      artist: withoutExtension.slice(0, separator).trim(),
      title: withoutExtension.slice(separator + 3).trim(),
    };
  }
  return { artist: 'Unknown artist', title: withoutExtension || fileName };
}

function getFolderName(relativePath, fallback) {
  const parts = relativePath.split(/[\\/]/).filter(Boolean);
  return parts.length > 1 ? parts[parts.length - 2] : fallback;
}

function createTrackRecord(file, options = {}) {
  const relativePath = options.relativePath || file.webkitRelativePath || file.name;
  const parsedName = parseTrackName(file.name);
  const album = normalizeGroupName(options.album || getFolderName(relativePath, 'SINGLE TRACKS'), 'SINGLE TRACKS');
  const hasFolder = relativePath.includes('/') || relativePath.includes('\\');
  const artist = normalizeGroupName(options.artist || (hasFolder ? album : parsedName.artist), 'UNKNOWN ARTIST');
  return {
    id: options.id || crypto.randomUUID(),
    sourceKey: options.sourceKey || getTrackSourceKey(file, relativePath),
    artist,
    album,
    title: options.title || parsedName.title,
    fileName: options.fileName || file.name,
    relativePath,
    file: options.file !== undefined ? options.file : file,
    playable: Boolean(options.file !== undefined ? options.file : file),
    addedAt: options.addedAt || new Date().toISOString(),
    sortOrder: options.sortOrder ?? state.library.length,
    playedCount: options.playedCount || 0,
    lastPlayedAt: options.lastPlayedAt || null,
  };
}

async function loadLibraryDatabase() {
  try {
    state.database = await openLibraryDatabase();
    state.library = await databaseRequest('tracks', 'readonly', (store) => store.getAll());
    state.history = await databaseRequest('history', 'readonly', (store) => store.getAll());
    state.playlists = await databaseRequest('playlists', 'readonly', (store) => store.getAll());
    state.customPresets = await databaseRequest('customPresets', 'readonly', (store) => store.getAll());
    renderCustomPresetOptions();
    state.library.sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0));
    state.library.forEach((track, index) => {
      if (track.sortOrder === undefined) {
        track.sortOrder = index;
      }
      track.artist = normalizeGroupName(track.artist, 'UNKNOWN ARTIST');
      track.album = normalizeGroupName(track.album, 'SINGLE TRACKS');
    });
    await Promise.all(state.library.map((track) => databaseRequest('tracks', 'readwrite', (store) => store.put(track))));
    renderLibrary();
  } catch (error) {
    console.error('Unable to open local music database:', error);
    setLibraryStatus('The local database could not be opened in this browser.');
  }
}

async function saveTrack(track) {
  if (!state.database) {
    return null;
  }

  track.artist = normalizeGroupName(track.artist, 'UNKNOWN ARTIST');
  track.album = normalizeGroupName(track.album, 'SINGLE TRACKS');

  const existing = state.library.find((item) => (
    item.sourceKey === track.sourceKey
      || (item.fileName === track.fileName && (!item.file || item.file === track.file))
  ));
  if (existing) {
    if (!existing.file && track.file) {
      existing.file = track.file;
      existing.playable = true;
      await databaseRequest('tracks', 'readwrite', (store) => store.put(existing));
    }
    return existing;
  }

  await databaseRequest('tracks', 'readwrite', (store) => store.put(track));
  state.library.push(track);
  return track;
}

function setLibraryStatus(message) {
  if (libraryStatusLabel) {
    libraryStatusLabel.textContent = message;
  }
}

function getPlayableTracks() {
  return [...state.library]
    .filter((track) => track.playable && track.file)
    .sort(compareLibraryTracks);
}

function getAlbumTracks(track) {
  return getPlayableTracks().filter((item) => item.artist === track.artist && item.album === track.album);
}

function getArtistAlbums(track) {
  const albums = [];
  getPlayableTracks()
    .filter((item) => item.artist === track.artist)
    .forEach((item) => {
      if (!albums.some((album) => album === item.album)) {
        albums.push(item.album);
      }
    });
  return albums;
}

function getNextTrackForAlbumFlow(track) {
  const albumTracks = getAlbumTracks(track);
  const currentIndex = albumTracks.findIndex((item) => item.id === track.id);
  if (currentIndex >= 0 && currentIndex < albumTracks.length - 1) {
    return albumTracks[currentIndex + 1];
  }
  if (state.repeatMode === 'playlist') {
    return albumTracks[0] || null;
  }

  const artistAlbums = getArtistAlbums(track);
  const albumIndex = artistAlbums.indexOf(track.album);
  const nextAlbum = artistAlbums[albumIndex + 1];
  if (nextAlbum) {
    return getPlayableTracks().find((item) => item.artist === track.artist && item.album === nextAlbum);
  }

  return albumTracks[0] || null;
}

function compareLibraryTracks(first, second) {
  return first.artist.localeCompare(second.artist)
    || first.album.localeCompare(second.album)
    || first.sortOrder - second.sortOrder;
}

function getAlbumGroupKey(track) {
  return `${track.artist}::${track.album}`;
}

function toggleArtistGroup(artist) {
  if (state.collapsedArtists.has(artist)) {
    state.collapsedArtists.delete(artist);
  } else {
    state.collapsedArtists.add(artist);
  }
  renderLibrary();
}

function toggleAlbumGroup(track) {
  const groupKey = getAlbumGroupKey(track);
  if (state.collapsedAlbums.has(groupKey)) {
    state.collapsedAlbums.delete(groupKey);
  } else {
    state.collapsedAlbums.add(groupKey);
  }
  renderLibrary();
}

function updateSelectedTrackCount() {
  if (selectedTrackCountLabel) {
    selectedTrackCountLabel.textContent = `${state.selectedTrackIds.size} selected`;
  }
}

function setPlaylistCreationMode(active) {
  state.playlistCreationActive = active;
  document.body.dataset.playlistMode = active ? 'active' : 'inactive';
  playlistCreationForm.hidden = !active;
  playlistModeButton.textContent = active ? 'Close Playlist Creator' : 'Create a Playlist';
  playlistModeButton.setAttribute('aria-expanded', String(active));
  if (!active) {
    state.selectedTrackIds.clear();
    playlistNameInput.value = '';
  }
  renderLibrary();
}

function toggleTrackSelection(trackId, selected) {
  if (selected) {
    state.selectedTrackIds.add(trackId);
  } else {
    state.selectedTrackIds.delete(trackId);
  }
  updateSelectedTrackCount();
}

function renderPlaylistList() {
  if (!playlistList) {
    return;
  }

  playlistList.innerHTML = '';
  if (!state.playlists.length) {
    const empty = document.createElement('span');
    empty.className = 'playlist-empty';
    empty.textContent = 'No saved playlists yet.';
    playlistList.appendChild(empty);
    return;
  }

  state.playlists.forEach((playlist) => {
    const item = document.createElement('div');
    item.className = 'playlist-item';
    const name = document.createElement('strong');
    name.textContent = playlist.name;
    const count = document.createElement('span');
    count.textContent = `${playlist.trackIds.length} tracks`;
    item.append(name, count);
    playlistList.appendChild(item);
  });
}

async function createPlaylist() {
  const name = playlistNameInput.value.trim();
  if (!name) {
    setLibraryStatus('Enter a name for the playlist first.');
    playlistNameInput.focus();
    return;
  }
  if (!state.selectedTrackIds.size) {
    setLibraryStatus('Select at least one track to create a playlist.');
    return;
  }

  const orderedTrackIds = [...state.library]
    .sort(compareLibraryTracks)
    .map((track) => track.id)
    .filter((trackId) => state.selectedTrackIds.has(trackId));
  const playlist = {
    id: crypto.randomUUID(),
    name,
    trackIds: orderedTrackIds,
    createdAt: new Date().toISOString(),
  };
  await databaseRequest('playlists', 'readwrite', (store) => store.put(playlist));
  state.playlists.push(playlist);
  state.selectedTrackIds.clear();
  playlistNameInput.value = '';
  renderPlaylistList();
  renderLibrary();
  setLibraryStatus(`Playlist "${name}" created.`);
}

function getTrackDisplayName(track) {
  return track ? (track.title || track.fileName) : '';
}

function updateNowPlaying(track) {
  if (nowPlayingTitleLabel) {
    nowPlayingTitleLabel.textContent = track ? getTrackDisplayName(track) : 'Nothing selected';
  }
  if (nowPlayingPathLabel) {
    nowPlayingPathLabel.textContent = track ? `${track.artist} | ${track.album}` : 'Choose a track from your library';
  }
  if (vinylTitleLabel) {
    vinylTitleLabel.textContent = track ? getTrackDisplayName(track) : 'Nothing playing';
  }
  if (vinylArtistLabel) {
    vinylArtistLabel.textContent = track ? track.artist : 'Choose a track';
  }
  fitVinylText(vinylTitleLabel);
  fitVinylText(vinylArtistLabel);
  updateTrackNavigation();
}

function fitVinylText(textPath) {
  if (!textPath || typeof textPath.getComputedTextLength !== 'function') {
    return;
  }

  requestAnimationFrame(() => {
    const textLength = textPath.getComputedTextLength();
    const maxLength = 350;
    if (textLength > maxLength) {
      textPath.setAttribute('textLength', String(maxLength));
      textPath.setAttribute('lengthAdjust', 'spacingAndGlyphs');
    } else {
      textPath.removeAttribute('textLength');
      textPath.removeAttribute('lengthAdjust');
    }
  });
}

function updateTrackNavigation() {
  const playableTracks = getPlayableTracks();
  const currentIndex = playableTracks.findIndex((track) => track.id === state.currentTrackId);
  const currentTrack = currentIndex >= 0 ? playableTracks[currentIndex] : null;
  const isSingleTrackQueue = playableTracks.length === 1 && currentTrack;
  const previousTrack = currentIndex > 0
    ? playableTracks[currentIndex - 1]
    : isSingleTrackQueue ? currentTrack : null;
  const nextTrack = currentTrack ? getNextTrackForAlbumFlow(currentTrack) : playableTracks[0];

  if (previousTrackNameLabel) {
    previousTrackNameLabel.textContent = previousTrack ? getTrackDisplayName(previousTrack) : 'No previous track';
  }
  if (nextTrackNameLabel) {
    nextTrackNameLabel.textContent = nextTrack ? getTrackDisplayName(nextTrack) : 'No next track';
  }
  if (previousTrackButton) {
    previousTrackButton.disabled = !previousTrack;
    const previousLabel = isSingleTrackQueue ? 'Restart current track' : 'Previous track';
    previousTrackButton.setAttribute('aria-label', previousLabel);
    previousTrackButton.title = previousLabel;
  }
  if (nextTrackButton) {
    nextTrackButton.disabled = !nextTrack;
  }
}

async function navigateTrack(direction) {
  const playableTracks = getPlayableTracks();
  const currentIndex = playableTracks.findIndex((track) => track.id === state.currentTrackId);
  const currentTrack = currentIndex >= 0 ? playableTracks[currentIndex] : null;
  if (direction < 0 && currentTrack && playableTracks.length === 1) {
    audioPlayer.currentTime = 0;
    updatePlayerTime();
    return;
  }
  const targetTrack = direction > 0 && currentTrack
    ? getNextTrackForAlbumFlow(currentTrack)
    : playableTracks[currentIndex + direction];
  if (targetTrack) {
    await playTrack(targetTrack.id);
  }
}

function handleTrackEnded() {
  const currentTrack = state.library.find((track) => track.id === state.currentTrackId);
  const albumTracks = currentTrack ? getAlbumTracks(currentTrack) : [];
  const currentIndex = currentTrack ? albumTracks.findIndex((track) => track.id === currentTrack.id) : -1;

  if (currentTrack && state.repeatMode === 'track') {
    audioPlayer.currentTime = 0;
    audioPlayer.play().catch((error) => {
      setLibraryStatus(`Unable to repeat ${currentTrack.fileName}: ${error.message}`);
    });
    return;
  }
  if (currentTrack && currentIndex >= 0 && currentIndex < albumTracks.length - 1) {
    playTrack(albumTracks[currentIndex + 1].id);
    return;
  }
  if (currentTrack && state.repeatMode === 'playlist' && albumTracks.length > 0) {
    playTrack(albumTracks[0].id);
    return;
  }

  audioPlayer.pause();
  if (currentTrack) {
    updateNowPlaying(currentTrack);
    setLibraryStatus(`Stopped after ${currentTrack.title}. Press Next to continue the album flow.`);
  }
}

async function playAlbum(track) {
  const albumTracks = [...state.library]
    .filter((item) => item.artist === track.artist && item.album === track.album && item.playable && item.file)
    .sort((first, second) => first.sortOrder - second.sortOrder);
  const firstTrack = albumTracks[0];
  if (firstTrack) {
    await playTrack(firstTrack.id);
  }
}

function setView(view) {
  setUiHidden(false);
  document.body.dataset.view = view;
  const viewButtons = { eq: eqViewButton, library: libraryViewButton, settings: settingsViewButton };
  Object.entries(viewButtons).forEach(([name, button]) => {
    button.classList.toggle('active', name === view);
    button.setAttribute('aria-pressed', String(name === view));
  });
}

function setupViewNavigation() {
  eqViewButton.addEventListener('click', () => setView('eq'));
  libraryViewButton.addEventListener('click', () => setView('library'));
  settingsViewButton.addEventListener('click', () => setView('settings'));

  previousTrackButton.addEventListener('click', () => navigateTrack(-1));
  nextTrackButton.addEventListener('click', () => navigateTrack(1));
  setView('eq');
}

function renderLibrary() {
  if (!libraryBody) {
    return;
  }

  libraryBody.innerHTML = '';
  renderPlaylistList();
  updateSelectedTrackCount();
  if (libraryFolders) {
    libraryFolders.innerHTML = '';
    const folders = [...new Set(state.library.map((track) => track.album).filter(Boolean))];
    folders.forEach((folder) => {
      const folderTag = document.createElement('span');
      folderTag.className = 'folder-tag';
      folderTag.textContent = folder;
      libraryFolders.appendChild(folderTag);
    });
  }
  const sortedTracks = [...state.library].sort(compareLibraryTracks);

  sortedTracks.forEach((track, index) => {
    const previousTrack = sortedTracks[index - 1];
    if (!previousTrack || previousTrack.artist !== track.artist) {
      const artistRow = document.createElement('tr');
      artistRow.className = 'library-group-row artist-group-row';
      const artistCell = document.createElement('td');
      artistCell.colSpan = 8;
      const artistButton = document.createElement('button');
      artistButton.className = 'group-toggle artist-toggle';
      artistButton.type = 'button';
      artistButton.textContent = `${state.collapsedArtists.has(track.artist) ? '\u25b6' : '\u25bc'} ARTIST: ${track.artist}`;
      artistButton.setAttribute('aria-expanded', String(!state.collapsedArtists.has(track.artist)));
      artistButton.addEventListener('click', () => toggleArtistGroup(track.artist));
      artistCell.appendChild(artistButton);
      artistRow.appendChild(artistCell);
      libraryBody.appendChild(artistRow);
    }
    if (!previousTrack || previousTrack.artist !== track.artist || previousTrack.album !== track.album) {
      const albumRow = document.createElement('tr');
      albumRow.className = 'library-group-row album-group-row';
      const albumCell = document.createElement('td');
      albumCell.colSpan = 8;
      const albumButton = document.createElement('button');
      albumButton.className = 'group-toggle album-toggle';
      albumButton.type = 'button';
      const albumCollapsed = state.collapsedArtists.has(track.artist) || state.collapsedAlbums.has(getAlbumGroupKey(track));
      albumButton.textContent = `${albumCollapsed ? '\u25b6' : '\u25bc'} ALBUM / FOLDER: ${track.album}`;
      albumButton.setAttribute('aria-expanded', String(!albumCollapsed));
      albumButton.addEventListener('click', () => toggleAlbumGroup(track));
      albumCell.appendChild(albumButton);
      const albumPlayButton = document.createElement('button');
      albumPlayButton.className = 'group-play-button';
      albumPlayButton.type = 'button';
      albumPlayButton.textContent = '\u25b6 Play album';
      albumPlayButton.title = `Play ${track.album}`;
      albumPlayButton.addEventListener('click', (event) => {
        event.stopPropagation();
        playAlbum(track);
      });
      albumCell.appendChild(albumPlayButton);
      albumRow.hidden = state.collapsedArtists.has(track.artist);
      albumRow.appendChild(albumCell);
      libraryBody.appendChild(albumRow);
    }
    const row = document.createElement('tr');
    row.dataset.trackId = track.id;
    row.className = track.playable ? 'library-row playable' : 'library-row';
    if (state.collapsedArtists.has(track.artist) || state.collapsedAlbums.has(getAlbumGroupKey(track))) {
      row.hidden = true;
    }

      const selectionCell = document.createElement('td');
      selectionCell.className = 'selection-cell playlist-selection-column';
      const selectionInput = document.createElement('input');
      selectionInput.type = 'checkbox';
      selectionInput.checked = state.selectedTrackIds.has(track.id);
      selectionInput.setAttribute('aria-label', `Select ${track.title}`);
      selectionInput.addEventListener('click', (event) => event.stopPropagation());
      selectionInput.addEventListener('change', () => toggleTrackSelection(track.id, selectionInput.checked));
      selectionCell.appendChild(selectionInput);
      row.appendChild(selectionCell);

    const orderCell = document.createElement('td');
    orderCell.className = 'order-cell';
    const orderLabel = document.createElement('span');
    orderLabel.textContent = String(index + 1);
    orderCell.appendChild(orderLabel);
    [-1, 1].forEach((direction) => {
      const orderButton = document.createElement('button');
      orderButton.className = 'order-button';
      orderButton.type = 'button';
      orderButton.textContent = direction < 0 ? '\u2191' : '\u2193';
      orderButton.title = direction < 0 ? 'Move up' : 'Move down';
      orderButton.disabled = direction < 0 ? index === 0 : index === sortedTracks.length - 1;
      orderButton.addEventListener('click', (event) => {
        event.stopPropagation();
          moveTrack(track.id, direction);
      });
      orderCell.appendChild(orderButton);
    });
    row.appendChild(orderCell);

    [
      { value: track.artist, field: 'artist' },
      { value: track.album, field: 'album' },
      { value: track.title, field: 'title' },
      { value: track.fileName },
      { value: track.playedCount ? String(track.playedCount) : '-' },
    ].forEach(({ value, field }) => {
      const cell = document.createElement('td');
      if (field) {
        const input = document.createElement('input');
        input.className = 'library-edit-input';
        input.type = 'text';
        input.value = value || '';
        input.setAttribute('aria-label', field === 'artist' ? 'Artist' : field === 'album' ? 'Album or folder' : 'Song name');
        input.addEventListener('click', (event) => event.stopPropagation());
        input.addEventListener('change', () => updateTrackField(track.id, field, input.value));
        cell.appendChild(input);
      } else {
        cell.textContent = value || '-';
      }
      row.appendChild(cell);
    });

    const playCell = document.createElement('td');
    playCell.className = 'track-play-cell';
    const trackPlayButton = document.createElement('button');
    trackPlayButton.className = 'track-play-button';
    trackPlayButton.type = 'button';
    trackPlayButton.textContent = '\u25b6';
    trackPlayButton.title = `Play ${track.title}`;
    trackPlayButton.setAttribute('aria-label', `Play ${track.title}`);
    trackPlayButton.disabled = !track.playable;
    trackPlayButton.addEventListener('click', (event) => {
      event.stopPropagation();
      playTrack(track.id);
    });
    playCell.appendChild(trackPlayButton);
    row.appendChild(playCell);

    if (track.playable) {
      row.title = 'Click to play';
      row.addEventListener('click', () => playTrack(track.id));
    }
    libraryBody.appendChild(row);
  });

  if (libraryCountLabel) {
    libraryCountLabel.textContent = `${state.library.length} track${state.library.length === 1 ? '' : 's'}`;
  }
  if (historyCountLabel) {
    historyCountLabel.textContent = `${state.history.length} played`;
  }
  updateTrackNavigation();
}

async function updateTrackField(trackId, field, value) {
  const track = state.library.find((item) => item.id === trackId);
  const nextValue = ['artist', 'album'].includes(field)
    ? normalizeGroupName(value, '')
    : value.trim();
  if (!track || !nextValue || !['artist', 'album', 'title'].includes(field)) {
    renderLibrary();
    return;
  }

  const matchingTracks = ['artist', 'album'].includes(field)
    ? state.library.filter((item) => normalizeGroupName(item[field], '') === normalizeGroupName(track[field], ''))
    : [track];
  matchingTracks.forEach((item) => {
    item[field] = nextValue;
  });
  await Promise.all(matchingTracks.map((item) => databaseRequest('tracks', 'readwrite', (store) => store.put(item))));
  const currentTrack = state.library.find((item) => item.id === state.currentTrackId);
  if (currentTrack) {
    updateNowPlaying(currentTrack);
  }
  renderLibrary();
  const fieldLabel = field === 'artist' ? 'Artist' : field === 'album' ? 'Album / Folder' : 'Song name';
  const groupLabel = matchingTracks.length > 1 ? ` (${matchingTracks.length} tracks)` : '';
  setLibraryStatus(`${fieldLabel} updated${groupLabel}.`);
}

async function moveTrack(trackId, direction) {
  const orderedTracks = [...state.library].sort(compareLibraryTracks);
  const currentIndex = orderedTracks.findIndex((track) => track.id === trackId);
  const targetIndex = currentIndex + direction;
  if (currentIndex < 0 || targetIndex < 0 || targetIndex >= orderedTracks.length) {
    return;
  }

  [orderedTracks[currentIndex], orderedTracks[targetIndex]] = [orderedTracks[targetIndex], orderedTracks[currentIndex]];
  orderedTracks.forEach((track, index) => {
    track.sortOrder = index;
  });
  state.library = orderedTracks;
  await Promise.all(state.library.map((track) => databaseRequest('tracks', 'readwrite', (store) => store.put(track))));
  renderLibrary();
  setLibraryStatus('Library order updated.');
}

async function addFilesToLibrary(files) {
  if (!state.database) {
    await loadLibraryDatabase();
  }
  const audioFiles = [...files].filter((file) => AUDIO_EXTENSIONS.test(file.name));
  if (!audioFiles.length) {
    setLibraryStatus('No supported audio files were found.');
    return;
  }

  let failed = 0;
  for (const file of audioFiles) {
    try {
      const playableFile = await prepareAudioFile(file);
      const relativePath = file.webkitRelativePath || file.name;
      await saveTrack(createTrackRecord(playableFile, {
        fileName: file.name,
        relativePath,
        sourceKey: getTrackSourceKey(file, relativePath),
      }));
    } catch (error) {
      console.error(`Unable to decode ${file.name}:`, error);
      failed += 1;
    }
  }

  renderLibrary();
  const failureMessage = failed ? ` ${failed} file${failed === 1 ? '' : 's'} could not be decoded.` : '';
  setLibraryStatus(`${audioFiles.length - failed} audio file${audioFiles.length - failed === 1 ? '' : 's'} processed. Duplicates were skipped.${failureMessage}`);
  if (!state.currentTrackId) {
    const firstPlayable = state.library.find((track) => track.playable);
    if (firstPlayable) {
      state.currentTrackId = firstPlayable.id;
      updateNowPlaying(firstPlayable);
    }
  }
}

async function prepareAudioFile(file) {
  if (!FFMPEG_AUDIO_EXTENSIONS.test(file.name)) {
    return file;
  }
  return transcodeAudioFile(file);
}

async function transcodeAudioFile(file) {
  const script = document.getElementById('ffmpegScript');
  const vendorBase = script?.dataset.vendorBase;
  if (!window.FFmpegWASM?.FFmpeg || !vendorBase) {
    throw new Error('The offline audio decoder is not available.');
  }
  if (!state.ffmpegInstance) {
    state.ffmpegInstance = new window.FFmpegWASM.FFmpeg();
    await state.ffmpegInstance.load({
      coreURL: new URL(`${vendorBase}ffmpeg-core.js`, document.baseURI).href,
      wasmURL: new URL(`${vendorBase}ffmpeg-core.wasm`, document.baseURI).href,
    });
  }

  const ffmpeg = state.ffmpegInstance;
  const extension = file.name.split('.').pop().toLowerCase();
  const inputName = `source.${extension}`;
  const outputName = 'decoded.wav';
  await ffmpeg.writeFile(inputName, new Uint8Array(await file.arrayBuffer()));
  const inputOptions = extension === 'pcm'
    ? ['-f', pcmEncodingInput.value, '-ar', pcmSampleRateInput.value, '-ac', pcmChannelsInput.value]
    : [];
  await ffmpeg.exec([
    ...inputOptions,
    '-i', inputName,
    '-map', '0:a:0',
    '-vn',
    '-acodec', 'pcm_s16le',
    '-ar', '44100',
    '-ac', '2',
    '-f', 'wav',
    outputName,
  ]);
  const decoded = await ffmpeg.readFile(outputName);
  await ffmpeg.deleteFile(inputName);
  await ffmpeg.deleteFile(outputName);
  return new File([decoded], file.name.replace(/\.[^.]+$/, '.wav'), {
    type: 'audio/wav',
    lastModified: file.lastModified,
  });
}

async function addZipToLibrary(zipFile) {
  if (!state.database) {
    await loadLibraryDatabase();
  }
  if (!window.JSZip) {
    setLibraryStatus('ZIP extraction is not available in this build.');
    return;
  }
  try {
    const archive = await window.JSZip.loadAsync(zipFile);
    const entries = Object.values(archive.files).filter((entry) => !entry.dir && AUDIO_EXTENSIONS.test(entry.name));
    let added = 0;
    let failed = 0;
    for (const entry of entries) {
      try {
        const fileName = entry.name.split(/[\\/]/).pop();
        const extracted = await entry.async('blob');
        const sourceFile = new File([extracted], fileName, { lastModified: zipFile.lastModified });
        const playableFile = await prepareAudioFile(sourceFile);
        const before = state.library.length;
        await saveTrack(createTrackRecord(playableFile, {
          fileName,
          relativePath: entry.name,
          sourceKey: `zip:${zipFile.name}|${zipFile.lastModified}|${entry.name}`,
        }));
        added += state.library.length > before ? 1 : 0;
      } catch (error) {
        console.error(`Unable to extract ${entry.name}:`, error);
        failed += 1;
      }
    }
    renderLibrary();
    setLibraryStatus(`${added} audio file${added === 1 ? '' : 's'} imported from ${zipFile.name}.${failed ? ` ${failed} file${failed === 1 ? '' : 's'} failed.` : ''}`);
  } catch (error) {
    console.error('Unable to open ZIP archive:', error);
    setLibraryStatus(`Could not open ${zipFile.name}. Password-protected ZIP files are not supported.`);
  }
}

async function addPlaylistToLibrary(playlistFile) {
  if (!state.database) {
    await loadLibraryDatabase();
  }
  const text = await playlistFile.text();
  const playlistAlbum = playlistFile.name.replace(/\.(m3u8?|txt)$/i, '') || 'Playlist';
  const lines = text.split(/\r?\n/).map((line) => line.trim()).filter((line) => line && !line.startsWith('#'));
  let added = 0;

  for (const line of lines) {
    const fileName = line.split(/[\\/]/).pop() || line;
    if (!AUDIO_EXTENSIONS.test(fileName)) {
      continue;
    }

    const matchingFile = state.library.find((track) => track.fileName === fileName && track.file)?.file;
    const parsedName = parseTrackName(fileName);
    const track = createTrackRecord(matchingFile || new File([], fileName), {
      sourceKey: `playlist:${playlistFile.name}|${line}`,
      artist: parsedName.artist,
      album: playlistAlbum,
      title: parsedName.title,
      fileName,
      relativePath: line,
      file: matchingFile || null,
    });
    const before = state.library.length;
    await saveTrack(track);
    added += state.library.length > before ? 1 : 0;
  }

  renderLibrary();
  setLibraryStatus(`${added} playlist entr${added === 1 ? 'y' : 'ies'} added. Local playlist paths are playable when the matching audio folder is loaded.`);
}

async function playTrack(trackId, recordHistory = true) {
  const track = state.library.find((item) => item.id === trackId);
  if (!track) {
    return;
  }
  if (!track.file) {
    setLibraryStatus(`File not available locally: ${track.fileName}`);
    return;
  }

  ensureAudioGraph();
  if (!state.audioContext) {
    return;
  }
  if (state.audioContext.state === 'suspended') {
    await state.audioContext.resume();
  }

  stopDemoTone();
  if (!state.mediaSource) {
    state.mediaSource = state.audioContext.createMediaElementSource(audioPlayer);
    state.mediaSource.connect(state.inputGain);
  }
  if (state.currentObjectUrl) {
    URL.revokeObjectURL(state.currentObjectUrl);
  }
  state.currentObjectUrl = URL.createObjectURL(track.file);
  audioPlayer.src = state.currentObjectUrl;
  state.currentTrackId = track.id;
  updateNowPlaying(track);
  try {
    await audioPlayer.play();
  } catch (error) {
    if (error.name !== 'NotSupportedError' || track.transcodedToWav) {
      setLibraryStatus(`Unable to play ${track.fileName}: ${error.message}`);
      return;
    }
    try {
      track.file = await transcodeAudioFile(track.file);
      track.transcodedToWav = true;
      await databaseRequest('tracks', 'readwrite', (store) => store.put(track));
      if (state.currentObjectUrl) {
        URL.revokeObjectURL(state.currentObjectUrl);
      }
      state.currentObjectUrl = URL.createObjectURL(track.file);
      audioPlayer.src = state.currentObjectUrl;
      audioPlayer.load();
      setLibraryStatus(`${track.fileName} was decoded to WAV. Press Play again to start it.`);
    } catch (decodeError) {
      console.error(`Unable to decode ${track.fileName}:`, decodeError);
      setLibraryStatus(`This audio codec could not be decoded: ${track.fileName}`);
    }
    return;
  }

  if (recordHistory) {
    await recordTrackPlayback(track);
  }
}

async function recordTrackPlayback(track) {
  track.playedCount = (track.playedCount || 0) + 1;
  track.lastPlayedAt = new Date().toISOString();
  await databaseRequest('tracks', 'readwrite', (store) => store.put(track));
  const historyEntry = {
    trackId: track.id,
    title: track.title,
    fileName: track.fileName,
    playedAt: track.lastPlayedAt,
  };
  await databaseRequest('history', 'readwrite', (store) => store.add(historyEntry));
  state.history.push(historyEntry);
  renderLibrary();
}

function setupAudioInput() {
  audioFileInput.addEventListener('change', async (event) => {
    await addFilesToLibrary(event.target.files || []);
    event.target.value = '';
  });

  folderInput.addEventListener('change', async (event) => {
    await addFilesToLibrary(event.target.files || []);
    event.target.value = '';
  });

  zipFileInput.addEventListener('change', async (event) => {
    for (const zipFile of event.target.files || []) {
      await addZipToLibrary(zipFile);
    }
    event.target.value = '';
  });

  playlistInput.addEventListener('change', async (event) => {
    const playlistFiles = [...(event.target.files || [])].filter((file) => PLAYLIST_EXTENSIONS.test(file.name));
    for (const playlistFile of playlistFiles) {
      await addPlaylistToLibrary(playlistFile);
    }
    event.target.value = '';
  });

  audioPlayer.addEventListener('ended', handleTrackEnded);
  audioPlayer.addEventListener('play', syncNativeMediaSession);
  audioPlayer.addEventListener('pause', syncNativeMediaSession);
  audioPlayer.addEventListener('loadedmetadata', syncNativeMediaSession);
  audioPlayer.addEventListener('durationchange', syncNativeMediaSession);
  let lastMediaPositionUpdate = 0;
  audioPlayer.addEventListener('timeupdate', () => {
    const now = Date.now();
    if (now - lastMediaPositionUpdate >= 1000) {
      lastMediaPositionUpdate = now;
      syncNativeMediaSession();
    }
  });
  // Lets skins animate while music plays (e.g. the spinning record in Analog).
  audioPlayer.addEventListener('play', () => document.body.classList.add('is-playing'));
  ['pause', 'ended', 'emptied'].forEach((eventName) => {
    audioPlayer.addEventListener(eventName, () => document.body.classList.remove('is-playing'));
  });
}

function updateRepeatButtons() {
  const repeatButtons = [
    { button: loopPlaylistButton, mode: 'playlist', label: 'Loop album' },
    { button: loopTrackButton, mode: 'track', label: 'Loop current track' },
  ];
  repeatButtons.forEach(({ button, mode, label }) => {
    const active = state.repeatMode === mode;
    button.setAttribute('aria-pressed', String(active));
    button.setAttribute('aria-label', active ? `${label} on` : label);
    button.title = `${label}: ${active ? 'On' : 'Off'}`;
  });
}

function setRepeatMode(mode) {
  state.repeatMode = state.repeatMode === mode ? 'off' : mode;
  updateRepeatButtons();
  syncNativeMediaSession();
}

function setupRepeatControls() {
  loopPlaylistButton.addEventListener('click', () => setRepeatMode('playlist'));
  loopTrackButton.addEventListener('click', () => setRepeatMode('track'));
  updateRepeatButtons();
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
  state.vizColors = readVisualizerColors();
}

// Analyzer canvas colors come from CSS variables so each skin can restyle it.
function readVisualizerColors() {
  const styles = getComputedStyle(document.documentElement);
  const read = (name, fallback) => styles.getPropertyValue(name).trim() || fallback;
  return {
    background: read('--viz-bg', 'rgba(10, 13, 20, 0.82)'),
    grid: read('--viz-grid', 'rgba(255,255,255,0.09)'),
    bars: read('--viz-bars', 'rgba(93, 123, 255, 0.18)'),
    curve: read('--viz-curve', '#7ce7b6'),
    glow: read('--viz-glow', 'rgba(124, 231, 182, 0.6)'),
    zero: read('--viz-zero', 'rgba(255,255,255,0.22)'),
    peak: read('--viz-peak', 'rgba(255, 125, 125, 0.6)'),
  };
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
  const yAxisLabels = [
    document.getElementById('visualizerYTop'),
    document.getElementById('visualizerYUpper'),
    document.getElementById('visualizerYZero'),
    document.getElementById('visualizerYLower'),
    document.getElementById('visualizerYBottom'),
  ];

  function toX(freq) {
    const minFreq = 20;
    const maxFreq = 20000;
    const ratio = (Math.log10(freq) - Math.log10(minFreq)) / (Math.log10(maxFreq) - Math.log10(minFreq));
    return ratio * canvas.width;
  }

  function getResponseAt(freq) {
    let totalGain = 0;
    for (const band of state.bands) {
      if (band.enabled === false) {
        continue;
      }
      const relative = Math.log2(freq / band.frequency);
      const spread = 1.15 + band.q * 0.75;
      const bump = Math.exp(-0.5 * (relative / spread) ** 2) * band.gain;
      totalGain += bump;
    }
    return totalGain;
  }

  function getResponseRange() {
    let maximum = 0;
    for (let i = 0; i <= 220; i += 1) {
      const freq = 20 * Math.pow(2, (i / 220) * Math.log2(20000 / 20));
      maximum = Math.max(maximum, Math.abs(getResponseAt(freq)));
    }
    return Math.max(12, Math.ceil((maximum + 3) / 6) * 6);
  }

  function updateYAxis(range) {
    const labels = [range, range / 2, 0, -range / 2, -range];
    yAxisLabels.forEach((label, index) => {
      if (label) {
        label.textContent = `${labels[index] > 0 ? '+' : ''}${labels[index]} dB`;
      }
    });
  }

  function renderFrame() {
    requestAnimationFrame(renderFrame);
    updateBandMeters();

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const colors = state.vizColors || readVisualizerColors();
    ctx.fillStyle = colors.background;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = colors.grid;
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
        ctx.fillStyle = colors.bars;
        ctx.fillRect(x, y, barWidth, barHeight);
      }
    }

    const responseRange = getResponseRange();
    updateYAxis(responseRange);
    ctx.beginPath();
    let started = false;
    for (let i = 0; i <= 220; i += 1) {
      const freq = 20 * Math.pow(2, (i / 220) * Math.log2(20000 / 20));
      const gain = getResponseAt(freq);
      const x = toX(freq);
      const y = canvas.height - ((gain + responseRange) / (responseRange * 2)) * canvas.height;
      if (!started) {
        ctx.moveTo(x, y);
        started = true;
      } else {
        ctx.lineTo(x, y);
      }
    }

    ctx.lineWidth = 2.5;
    ctx.strokeStyle = colors.curve;
    ctx.shadowColor = colors.glow;
    ctx.shadowBlur = 10;
    ctx.stroke();
    ctx.shadowBlur = 0;

    const zeroLine = canvas.height / 2;
    ctx.beginPath();
    ctx.moveTo(0, zeroLine);
    ctx.lineTo(canvas.width, zeroLine);
    ctx.strokeStyle = colors.zero;
    ctx.stroke();

    // Draw peak hold line
    if (state.peakHoldEnabled && state.peakHoldValue > 0) {
      const peakY = canvas.height - (state.peakHoldValue * canvas.height * 0.55);
      ctx.beginPath();
      ctx.moveTo(0, peakY);
      ctx.lineTo(canvas.width, peakY);
      ctx.strokeStyle = colors.peak;
      ctx.lineWidth = 2;
      ctx.stroke();
    }
  }

  renderFrame();
}

// ---------------------------------------------------------------------------
// Playback bar (Beta 4.0): custom controls so every skin can style them.
// ---------------------------------------------------------------------------

function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) {
    return '0:00';
  }
  const minutes = Math.floor(seconds / 60);
  return `${minutes}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`;
}

async function togglePlayback() {
  if (!audioPlayer.src) {
    await playCurrentAudio();
    return;
  }
  if (audioPlayer.paused) {
    ensureAudioGraph();
    if (state.audioContext?.state === 'suspended') {
      await state.audioContext.resume();
    }
    try {
      await audioPlayer.play();
    } catch (error) {
      setLibraryStatus(`Unable to play: ${error.message}`);
    }
  } else {
    audioPlayer.pause();
  }
}

function updatePlayerTime() {
  const duration = audioPlayer.duration;
  playerDuration.textContent = formatTime(duration);
  const progress = Number.isFinite(duration) && duration > 0
    ? Math.max(0, Math.min(100, (audioPlayer.currentTime / duration) * 100))
    : 0;
  playerSeek.style.setProperty('--seek-progress', `${progress}%`);
  if (!playerSeek.matches(':active')) {
    playerCurrent.textContent = formatTime(audioPlayer.currentTime);
    playerSeek.value = Number.isFinite(duration) && duration > 0
      ? String(Math.round((audioPlayer.currentTime / duration) * 1000))
      : '0';
  }
}

function updatePlayerVolume() {
  const muted = audioPlayer.muted || audioPlayer.volume === 0;
  playerBar.classList.toggle('is-muted', muted);
  playerMute.setAttribute('aria-label', muted ? 'Unmute' : 'Mute');
  playerMute.title = muted ? 'Unmute' : 'Mute';
  playerVolume.value = String(audioPlayer.muted ? 0 : audioPlayer.volume);
}

function setupPlayerBar() {
  playerToggle.addEventListener('click', togglePlayback);

  playerSeek.addEventListener('input', () => {
    const duration = audioPlayer.duration;
    if (Number.isFinite(duration)) {
      playerCurrent.textContent = formatTime((Number(playerSeek.value) / 1000) * duration);
    }
  });
  playerSeek.addEventListener('change', () => {
    const duration = audioPlayer.duration;
    if (Number.isFinite(duration) && duration > 0) {
      audioPlayer.currentTime = (Number(playerSeek.value) / 1000) * duration;
    }
  });

  playerMute.addEventListener('click', () => {
    if (audioPlayer.muted || audioPlayer.volume === 0) {
      audioPlayer.muted = false;
      if (audioPlayer.volume === 0) {
        audioPlayer.volume = 1;
      }
    } else {
      audioPlayer.muted = true;
    }
  });
  playerVolume.addEventListener('input', () => {
    audioPlayer.volume = Number(playerVolume.value);
    audioPlayer.muted = audioPlayer.volume === 0;
  });

  ['timeupdate', 'durationchange', 'loadedmetadata', 'emptied'].forEach((eventName) => {
    audioPlayer.addEventListener(eventName, updatePlayerTime);
  });
  audioPlayer.addEventListener('play', () => {
    playerToggle.setAttribute('aria-label', 'Pause');
    playerToggle.title = 'Pause';
  });
  audioPlayer.addEventListener('pause', () => {
    playerToggle.setAttribute('aria-label', 'Play');
    playerToggle.title = 'Play';
  });
  audioPlayer.addEventListener('volumechange', updatePlayerVolume);
  updatePlayerTime();
  updatePlayerVolume();
}

// ---------------------------------------------------------------------------
// Hide panel mode (Beta 4.0): only the top navigation stays visible, the
// lights fill the screen and a record shows what is playing.
// ---------------------------------------------------------------------------

function setUiHidden(hidden) {
  document.body.classList.toggle('ui-hidden', hidden);
  uiHideButton.setAttribute('aria-pressed', String(hidden));
  uiHideButton.textContent = hidden ? 'Show panel' : 'Hide panel';
  if (!hidden) {
    applyUiTransparency();
  }
}

function setupUiHideMode() {
  uiHideButton.addEventListener('click', () => {
    setUiHidden(!document.body.classList.contains('ui-hidden'));
  });
  vinylDisc.addEventListener('click', togglePlayback);
  vinylDisc.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      togglePlayback();
    }
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && document.body.classList.contains('ui-hidden')) {
      setUiHidden(false);
    }
  });
}

// ---------------------------------------------------------------------------
// Background lights (Beta 4.0)
// ---------------------------------------------------------------------------

const LIGHT_SETTINGS_KEY = 'eq-light-settings';
const LIGHT_MIN_COLORS = 2;
const LIGHT_MAX_COLORS = 10;
const DEFAULT_LIGHT_SEQUENCES = [
  { id: 'classic-vu', name: 'Classic VU', colors: ['#22c55e', '#84cc16', '#facc15', '#f97316', '#ef4444'] },
  { id: 'ocean', name: 'Ocean', colors: ['#0c4a6e', '#0ea5e9', '#22d3ee', '#a5f3fc'] },
  { id: 'sunset', name: 'Sunset', colors: ['#6d28d9', '#db2777', '#f97316', '#fde047'] },
  { id: 'neon', name: 'Neon', colors: ['#00ffd5', '#00a2ff', '#b400ff', '#ff00c8'] },
  { id: 'aurora', name: 'Aurora', colors: ['#1de9b6', '#69f0ae', '#40c4ff', '#7c4dff'] },
  { id: 'fire', name: 'Fire', colors: ['#7f1d1d', '#dc2626', '#f97316', '#fbbf24', '#fef3c7'] },
];
const LIGHT_SPEEDS = {
  1: { label: 'Smooth', attack: 0.35, release: 0.035, peakFall: 0.006 },
  2: { label: 'Normal', attack: 0.6, release: 0.08, peakFall: 0.012 },
  3: { label: 'Fast', attack: 0.9, release: 0.18, peakFall: 0.024 },
};
const HEX_COLOR = /^#[0-9a-f]{6}$/i;

const lightsCanvas = document.getElementById('backgroundLights');
const lightsOverlayCanvas = document.getElementById('lightsOverlay');
const uiTransparencyInput = document.getElementById('uiTransparency');
const uiTransparencyValue = document.getElementById('uiTransparencyValue');
const appShell = document.querySelector('.app-shell');
const lightsEnabledInput = document.getElementById('lightsEnabled');
const lightsBrightnessInput = document.getElementById('lightsBrightness');
const lightsBrightnessValue = document.getElementById('lightsBrightnessValue');
const lightsSpeedInput = document.getElementById('lightsSpeed');
const lightsSpeedValue = document.getElementById('lightsSpeedValue');
const lightSequenceList = document.getElementById('lightSequenceList');
const sequenceEditorTitle = document.getElementById('sequenceEditorTitle');
const sequenceColorCount = document.getElementById('sequenceColorCount');
const sequencePreview = document.getElementById('sequencePreview');
const sequenceColorList = document.getElementById('sequenceColorList');
const addSequenceColorButton = document.getElementById('addSequenceColorButton');
const sequenceNameInput = document.getElementById('sequenceNameInput');
const saveSequenceButton = document.getElementById('saveSequenceButton');
const cancelSequenceEditButton = document.getElementById('cancelSequenceEditButton');
const sequenceEditorStatus = document.getElementById('sequenceEditorStatus');

const lights = {
  settings: {
    enabled: true,
    sequenceId: 'classic-vu',
    brightness: 70,
    speed: 2,
    uiTransparency: 35,
    customSequences: [],
  },
  editor: {
    colors: ['#55e1ff', '#5a7bff', '#9d7dff'],
    editingId: null,
  },
  frameId: null,
  lastFrameTime: 0,
  columns: 0,
  rows: 0,
  levels: [],
  peaks: [],
  rowColors: [],
  frequencyData: null,
};

function isValidSequence(sequence) {
  return sequence
    && typeof sequence.id === 'string'
    && typeof sequence.name === 'string'
    && Array.isArray(sequence.colors)
    && sequence.colors.length >= LIGHT_MIN_COLORS
    && sequence.colors.length <= LIGHT_MAX_COLORS
    && sequence.colors.every((color) => HEX_COLOR.test(color));
}

function loadLightSettings() {
  try {
    const saved = JSON.parse(localStorage.getItem(LIGHT_SETTINGS_KEY) || 'null');
    if (!saved || typeof saved !== 'object') {
      return;
    }
    const { settings } = lights;
    settings.enabled = saved.enabled !== false;
    settings.brightness = Math.min(100, Math.max(10, Number(saved.brightness) || settings.brightness));
    settings.speed = LIGHT_SPEEDS[saved.speed] ? Number(saved.speed) : settings.speed;
    const transparency = Number(saved.uiTransparency);
    settings.uiTransparency = Number.isFinite(transparency) ? Math.min(80, Math.max(0, transparency)) : settings.uiTransparency;
    settings.customSequences = Array.isArray(saved.customSequences)
      ? saved.customSequences.filter(isValidSequence)
      : [];
    settings.sequenceId = typeof saved.sequenceId === 'string' ? saved.sequenceId : settings.sequenceId;
    if (!getAllLightSequences().some((sequence) => sequence.id === settings.sequenceId)) {
      settings.sequenceId = DEFAULT_LIGHT_SEQUENCES[0].id;
    }
  } catch (error) {
    console.warn('Unable to read light settings, using defaults:', error);
  }
}

function saveLightSettings() {
  try {
    localStorage.setItem(LIGHT_SETTINGS_KEY, JSON.stringify(lights.settings));
  } catch (error) {
    console.warn('Unable to save light settings:', error);
  }
}

function getAllLightSequences() {
  return [...DEFAULT_LIGHT_SEQUENCES, ...lights.settings.customSequences];
}

function getActiveLightSequence() {
  return getAllLightSequences().find((sequence) => sequence.id === lights.settings.sequenceId)
    || DEFAULT_LIGHT_SEQUENCES[0];
}

function hexToRgb(hex) {
  const value = parseInt(hex.slice(1), 16);
  return [(value >> 16) & 255, (value >> 8) & 255, value & 255];
}

function getSequenceColorAt(colors, position) {
  if (colors.length === 1) {
    return hexToRgb(colors[0]);
  }
  const scaled = Math.min(1, Math.max(0, position)) * (colors.length - 1);
  const index = Math.min(colors.length - 2, Math.floor(scaled));
  const mix = scaled - index;
  const from = hexToRgb(colors[index]);
  const to = hexToRgb(colors[index + 1]);
  return from.map((channel, channelIndex) => Math.round(channel + (to[channelIndex] - channel) * mix));
}

function getSequenceGradient(colors) {
  return `linear-gradient(90deg, ${colors.join(', ')})`;
}

function rebuildLightRowColors() {
  const { colors } = getActiveLightSequence();
  lights.rowColors = Array.from({ length: lights.rows }, (_, row) => {
    const [r, g, b] = getSequenceColorAt(colors, lights.rows > 1 ? row / (lights.rows - 1) : 0);
    return `rgb(${r}, ${g}, ${b})`;
  });
}

function resizeLightsCanvas() {
  const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
  const width = window.innerWidth;
  const height = window.innerHeight;
  lightsCanvas.width = Math.round(width * pixelRatio);
  lightsCanvas.height = Math.round(height * pixelRatio);
  lightsOverlayCanvas.width = lightsCanvas.width;
  lightsOverlayCanvas.height = lightsCanvas.height;
  const context = lightsCanvas.getContext('2d');
  context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

  const columns = Math.max(12, Math.min(96, Math.round(width / 30)));
  const rows = Math.max(10, Math.min(60, Math.round(height / 22)));
  if (columns !== lights.columns) {
    lights.levels = new Array(columns).fill(0);
    lights.peaks = new Array(columns).fill(0);
  }
  lights.columns = columns;
  lights.rows = rows;
  rebuildLightRowColors();
}

function getLightTargetLevels(time) {
  const targets = new Array(lights.columns).fill(0);
  const analyser = state.analyser;
  let hasSignal = false;

  if (analyser && state.audioContext?.state === 'running') {
    if (!lights.frequencyData || lights.frequencyData.length !== analyser.frequencyBinCount) {
      lights.frequencyData = new Uint8Array(analyser.frequencyBinCount);
    }
    analyser.getByteFrequencyData(lights.frequencyData);
    const binWidth = state.audioContext.sampleRate / analyser.fftSize;
    const minFrequency = 30;
    const maxFrequency = 16000;
    const ratio = maxFrequency / minFrequency;
    for (let column = 0; column < lights.columns; column += 1) {
      const startFrequency = minFrequency * ratio ** (column / lights.columns);
      const endFrequency = minFrequency * ratio ** ((column + 1) / lights.columns);
      const startBin = Math.max(1, Math.floor(startFrequency / binWidth));
      const endBin = Math.max(startBin + 1, Math.ceil(endFrequency / binWidth));
      let peak = 0;
      for (let bin = startBin; bin < endBin && bin < lights.frequencyData.length; bin += 1) {
        peak = Math.max(peak, lights.frequencyData[bin]);
      }
      const level = (peak / 255) ** 1.6;
      targets[column] = level;
      if (peak > 8) {
        hasSignal = true;
      }
    }
  }

  if (!hasSignal) {
    // Idle "breathing" pattern so the lights stay alive without audio.
    const seconds = time / 1000;
    for (let column = 0; column < lights.columns; column += 1) {
      const wave = Math.sin(seconds * 1.4 + column * 0.45) * 0.5 + 0.5;
      const drift = Math.sin(seconds * 0.6 - column * 0.18) * 0.5 + 0.5;
      targets[column] = 0.05 + wave * drift * 0.22;
    }
  }

  return targets;
}

function drawBackgroundLights(time) {
  lights.frameId = requestAnimationFrame(drawBackgroundLights);
  // Cap at ~30 fps: the lights are decorative and this saves battery on phones.
  if (time - lights.lastFrameTime < 33) {
    return;
  }
  lights.lastFrameTime = time;

  const context = lightsCanvas.getContext('2d');
  const width = window.innerWidth;
  const height = window.innerHeight;
  const { columns, rows } = lights;
  const speed = LIGHT_SPEEDS[lights.settings.speed];
  const targets = getLightTargetLevels(time);

  context.clearRect(0, 0, width, height);
  context.globalAlpha = lights.settings.brightness / 100;

  const columnWidth = width / columns;
  const rowHeight = height / rows;
  const gapX = Math.max(2, columnWidth * 0.18);
  const gapY = Math.max(2, rowHeight * 0.22);
  const segmentWidth = columnWidth - gapX;
  const segmentHeight = rowHeight - gapY;

  for (let column = 0; column < columns; column += 1) {
    const target = targets[column];
    const current = lights.levels[column];
    const level = target > current
      ? current + (target - current) * speed.attack
      : current + (target - current) * speed.release;
    lights.levels[column] = level;
    lights.peaks[column] = Math.max(level, lights.peaks[column] - speed.peakFall);

    const litRows = Math.round(level * rows);
    const peakRow = Math.min(rows - 1, Math.round(lights.peaks[column] * rows));
    const x = column * columnWidth + gapX / 2;

    for (let row = 0; row < rows; row += 1) {
      const y = height - (row + 1) * rowHeight + gapY / 2;
      if (row < litRows || (row === peakRow && peakRow > 0)) {
        context.fillStyle = lights.rowColors[row];
      } else {
        context.fillStyle = 'rgba(128, 128, 128, 0.07)';
      }
      context.fillRect(x, y, segmentWidth, segmentHeight);
    }
  }

  context.globalAlpha = 1;

  // Copy onto the overlay canvas, which is blended over the panels.
  if (lights.settings.uiTransparency > 0 && !document.body.classList.contains('ui-hidden')) {
    const overlay = lightsOverlayCanvas.getContext('2d');
    overlay.clearRect(0, 0, lightsOverlayCanvas.width, lightsOverlayCanvas.height);
    overlay.drawImage(lightsCanvas, 0, 0);
  }
}

// "Interface transparency": thins the outer shell and blends the lights over
// the panels. 0% = solid interface, 80% = strongest effect.
function applyUiTransparency() {
  const amount = lights.settings.uiTransparency / 100;
  uiTransparencyValue.textContent = `${lights.settings.uiTransparency}%`;
  lightsOverlayCanvas.style.opacity = String(amount * 0.75);
  if (lights.settings.enabled) {
    appShell.style.setProperty('--shell-a', String(Math.max(0.3, 0.92 - amount * 0.75).toFixed(2)));
  } else {
    appShell.style.removeProperty('--shell-a');
  }
  if (!amount) {
    lightsOverlayCanvas.getContext('2d').clearRect(0, 0, lightsOverlayCanvas.width, lightsOverlayCanvas.height);
  }
}

function startBackgroundLights() {
  if (lights.frameId !== null || !lights.settings.enabled || document.hidden) {
    return;
  }
  lights.frameId = requestAnimationFrame(drawBackgroundLights);
}

function stopBackgroundLights() {
  if (lights.frameId !== null) {
    cancelAnimationFrame(lights.frameId);
    lights.frameId = null;
  }
}

function applyLightsEnabled() {
  document.body.classList.toggle('lights-on', lights.settings.enabled);
  applyUiTransparency();
  if (lights.settings.enabled) {
    startBackgroundLights();
  } else {
    stopBackgroundLights();
    lightsCanvas.getContext('2d').clearRect(0, 0, lightsCanvas.width, lightsCanvas.height);
  }
}

function selectLightSequence(sequenceId) {
  lights.settings.sequenceId = sequenceId;
  saveLightSettings();
  rebuildLightRowColors();
  renderLightSequenceList();
}

function renderLightSequenceList() {
  lightSequenceList.innerHTML = '';
  getAllLightSequences().forEach((sequence) => {
    const isCustom = !DEFAULT_LIGHT_SEQUENCES.includes(sequence);
    const isSelected = sequence.id === lights.settings.sequenceId;

    const card = document.createElement('div');
    card.className = 'sequence-card';
    card.setAttribute('role', 'radio');
    card.setAttribute('aria-checked', String(isSelected));
    card.tabIndex = 0;
    card.addEventListener('click', () => selectLightSequence(sequence.id));
    card.addEventListener('keydown', (event) => {
      if (event.target !== card) {
        return;
      }
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        selectLightSequence(sequence.id);
      }
    });

    const top = document.createElement('div');
    top.className = 'sequence-card-top';
    const name = document.createElement('span');
    name.textContent = sequence.name;
    const tag = document.createElement('span');
    tag.className = 'sequence-card-tag';
    tag.textContent = isSelected ? 'Active' : (isCustom ? 'Custom' : 'Default');
    top.append(name, tag);

    const swatches = document.createElement('div');
    swatches.className = 'sequence-swatches';
    sequence.colors.forEach((color) => {
      const swatch = document.createElement('span');
      swatch.style.background = color;
      swatches.appendChild(swatch);
    });

    card.append(top, swatches);

    if (isCustom) {
      const actions = document.createElement('div');
      actions.className = 'sequence-card-actions';
      const editButton = document.createElement('button');
      editButton.type = 'button';
      editButton.className = 'ghost-btn';
      editButton.textContent = 'Edit';
      editButton.setAttribute('aria-label', `Edit ${sequence.name}`);
      editButton.addEventListener('click', (event) => {
        event.stopPropagation();
        startEditingSequence(sequence);
      });
      const deleteButton = document.createElement('button');
      deleteButton.type = 'button';
      deleteButton.className = 'ghost-btn';
      deleteButton.textContent = 'Delete';
      deleteButton.setAttribute('aria-label', `Delete ${sequence.name}`);
      deleteButton.addEventListener('click', (event) => {
        event.stopPropagation();
        deleteLightSequence(sequence);
      });
      actions.append(editButton, deleteButton);
      card.appendChild(actions);
    }

    lightSequenceList.appendChild(card);
  });
}

function renderSequenceEditor() {
  const { colors, editingId } = lights.editor;
  sequenceColorList.innerHTML = '';
  colors.forEach((color, index) => {
    const item = document.createElement('div');
    item.className = 'sequence-color';

    const input = document.createElement('input');
    input.type = 'color';
    input.value = color;
    input.setAttribute('aria-label', `Color ${index + 1}`);
    input.addEventListener('input', () => {
      lights.editor.colors[index] = input.value;
      sequencePreview.style.background = getSequenceGradient(lights.editor.colors);
    });

    const removeButton = document.createElement('button');
    removeButton.type = 'button';
    removeButton.textContent = '×';
    removeButton.title = 'Remove color';
    removeButton.setAttribute('aria-label', `Remove color ${index + 1}`);
    removeButton.disabled = colors.length <= LIGHT_MIN_COLORS;
    removeButton.addEventListener('click', () => {
      if (lights.editor.colors.length > LIGHT_MIN_COLORS) {
        lights.editor.colors.splice(index, 1);
        renderSequenceEditor();
      }
    });

    item.append(input, removeButton);
    sequenceColorList.appendChild(item);
  });

  sequencePreview.style.background = getSequenceGradient(colors);
  sequenceColorCount.textContent = `${colors.length} / ${LIGHT_MAX_COLORS} colors`;
  addSequenceColorButton.disabled = colors.length >= LIGHT_MAX_COLORS;
  sequenceEditorTitle.textContent = editingId ? 'Edit custom sequence' : 'Create a custom sequence';
  saveSequenceButton.textContent = editingId ? 'Update sequence' : 'Save sequence';
  cancelSequenceEditButton.hidden = !editingId;
}

function resetSequenceEditor() {
  lights.editor.colors = ['#55e1ff', '#5a7bff', '#9d7dff'];
  lights.editor.editingId = null;
  sequenceNameInput.value = '';
  renderSequenceEditor();
}

function startEditingSequence(sequence) {
  lights.editor.colors = [...sequence.colors];
  lights.editor.editingId = sequence.id;
  sequenceNameInput.value = sequence.name;
  renderSequenceEditor();
  sequenceEditorStatus.textContent = `Editing "${sequence.name}".`;
  sequenceNameInput.focus();
}

function saveLightSequence() {
  const name = sequenceNameInput.value.trim();
  const colors = [...lights.editor.colors];
  if (!name) {
    sequenceEditorStatus.textContent = 'Enter a name for the sequence first.';
    sequenceNameInput.focus();
    return;
  }
  if (colors.length < LIGHT_MIN_COLORS || colors.length > LIGHT_MAX_COLORS) {
    sequenceEditorStatus.textContent = `A sequence needs between ${LIGHT_MIN_COLORS} and ${LIGHT_MAX_COLORS} colors.`;
    return;
  }

  const { editingId } = lights.editor;
  const existing = editingId && lights.settings.customSequences.find((item) => item.id === editingId);
  if (existing) {
    existing.name = name;
    existing.colors = colors;
    lights.settings.sequenceId = existing.id;
  } else {
    const sequence = { id: `custom-${crypto.randomUUID()}`, name, colors };
    lights.settings.customSequences.push(sequence);
    lights.settings.sequenceId = sequence.id;
  }

  saveLightSettings();
  rebuildLightRowColors();
  renderLightSequenceList();
  resetSequenceEditor();
  sequenceEditorStatus.textContent = `Sequence "${name}" ${existing ? 'updated' : 'saved'} and activated.`;
}

function deleteLightSequence(sequence) {
  if (!confirm(`Delete the light sequence "${sequence.name}"?`)) {
    return;
  }
  lights.settings.customSequences = lights.settings.customSequences.filter((item) => item.id !== sequence.id);
  if (lights.settings.sequenceId === sequence.id) {
    lights.settings.sequenceId = DEFAULT_LIGHT_SEQUENCES[0].id;
  }
  if (lights.editor.editingId === sequence.id) {
    resetSequenceEditor();
  }
  saveLightSettings();
  rebuildLightRowColors();
  renderLightSequenceList();
  sequenceEditorStatus.textContent = `Sequence "${sequence.name}" deleted.`;
}

function updateLightControlLabels() {
  lightsBrightnessValue.textContent = `${lights.settings.brightness}%`;
  lightsSpeedValue.textContent = LIGHT_SPEEDS[lights.settings.speed].label;
}

function setupBackgroundLights() {
  loadLightSettings();

  lightsEnabledInput.checked = lights.settings.enabled;
  lightsBrightnessInput.value = String(lights.settings.brightness);
  lightsSpeedInput.value = String(lights.settings.speed);
  uiTransparencyInput.value = String(lights.settings.uiTransparency);
  updateLightControlLabels();

  uiTransparencyInput.addEventListener('input', () => {
    lights.settings.uiTransparency = Number(uiTransparencyInput.value);
    applyUiTransparency();
    saveLightSettings();
  });

  lightsEnabledInput.addEventListener('change', () => {
    lights.settings.enabled = lightsEnabledInput.checked;
    saveLightSettings();
    applyLightsEnabled();
  });
  lightsBrightnessInput.addEventListener('input', () => {
    lights.settings.brightness = Number(lightsBrightnessInput.value);
    updateLightControlLabels();
    saveLightSettings();
  });
  lightsSpeedInput.addEventListener('input', () => {
    lights.settings.speed = Number(lightsSpeedInput.value);
    updateLightControlLabels();
    saveLightSettings();
  });
  addSequenceColorButton.addEventListener('click', () => {
    if (lights.editor.colors.length < LIGHT_MAX_COLORS) {
      const lastColor = lights.editor.colors[lights.editor.colors.length - 1];
      lights.editor.colors.push(lastColor);
      renderSequenceEditor();
    }
  });
  saveSequenceButton.addEventListener('click', saveLightSequence);
  sequenceNameInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      saveLightSequence();
    }
  });
  cancelSequenceEditButton.addEventListener('click', () => {
    resetSequenceEditor();
    sequenceEditorStatus.textContent = 'Edit cancelled.';
  });

  window.addEventListener('resize', resizeLightsCanvas);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      stopBackgroundLights();
    } else {
      startBackgroundLights();
    }
  });

  resizeLightsCanvas();
  renderLightSequenceList();
  renderSequenceEditor();
  applyLightsEnabled();
}

function init() {
  setupBackgroundLights();
  setupPlayerBar();
  setupUiHideMode();
  setupRepeatControls();
  setupNativeMediaControls();
  state.bandCount = loadBandCount();
  state.bands = resampleBands(presets.flat, state.bandCount);
  setupBandCountSetting();
  renderBands();
  setupViewNavigation();
  createPlaylistButton.addEventListener('click', createPlaylist);
  playlistModeButton.addEventListener('click', () => setPlaylistCreationMode(!state.playlistCreationActive));
  cancelPlaylistButton.addEventListener('click', () => setPlaylistCreationMode(false));
  setPlaylistCreationMode(false);
  setupThemeSelector();
  setupPresetSelector();
  setupAudioInput();
  loadLibraryDatabase();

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
