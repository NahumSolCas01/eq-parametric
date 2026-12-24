// The YouTube view (Beta 6.0). YouTube's own page is shown inside the app:
// - Desktop: in a separate web view whose audio enters the same graph as the library,
//   so the equalizer, the meters and the lights all work with it.
// - Android: in a separate WebView, with the equalizer applied inside the page.

const youtubeStage = document.getElementById('youtubeStage');
const youtubePlaceholder = document.getElementById('youtubePlaceholder');
const youtubeForm = document.getElementById('youtubeForm');
const youtubeInput = document.getElementById('youtubeInput');
const youtubeStatus = document.getElementById('youtubeStatus');
const youtubeBack = document.getElementById('youtubeBack');
const youtubeDownload = document.getElementById('youtubeDownload');

const youtube = {
  bridge: null,
  opened: false,
  page: {},
  capture: null,
  connecting: false,
  timer: 0,
};

function getYouTubeBridge() {
  if (window.desktopApp) {
    return window.desktopApp.youtube;
  }
  const plugin = window.Capacitor?.isNativePlatform?.() ? window.Capacitor.Plugins?.YouTube : null;
  return plugin && {
    show: (area) => plugin.show(area),
    hide: () => plugin.hide(),
    navigate: (url) => plugin.navigate({ url }),
    back: () => plugin.back(),
    command: (name, value) => plugin.command({ name, value }),
    setEqualizer: (settings) => plugin.setEqualizer(settings),
  };
}

function getYouTubeDuration() {
  return youtube.page.duration || 0;
}

function placeYouTube() {
  if (!youtube.bridge || document.body.dataset.view !== 'youtube') {
    return;
  }
  const { x, y, width, height } = youtubeStage.getBoundingClientRect();
  if (width > 0 && height > 0) {
    youtube.bridge.show({ x, y, width, height });
  }
}

function handleYouTubeView(visible) {
  if (!youtube.bridge) {
    return;
  }
  if (visible) {
    youtube.opened = true;
    requestAnimationFrame(placeYouTube);
    if (!youtube.timer) {
      youtube.timer = setInterval(refreshYouTube, 500);
    }
  } else if (youtube.opened) {
    youtube.bridge.hide();
  }
}

// Android only: the desktop build equalizes the captured audio with the main graph.
function sendYouTubeEqualizer() {
  if (!youtube.bridge?.setEqualizer) {
    return;
  }
  youtube.bridge.setEqualizer({
    bands: state.bands.map((band) => ({
      frequency: band.frequency,
      q: band.q,
      gain: band.enabled === false ? 0 : band.gain,
    })),
    bypassed: state.isBypassed,
    masterGain: dbToGain(Number(masterGainInput.value)),
  }).catch((error) => console.error('Unable to update the YouTube equalizer:', error));
}

// Desktop only. The main process answers this request with the YouTube view and mutes
// its direct output, so the sound is heard once and only after the equalizer.
async function connectYouTubeAudio() {
  if (!youtube.bridge?.capturesAudio || youtube.capture || youtube.connecting) {
    return;
  }
  youtube.connecting = true;
  try {
    ensureAudioGraph();
    await state.audioContext.resume();
    const stream = await navigator.mediaDevices.getDisplayMedia({
      video: true,
      audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false },
    });
    const [audioTrack] = stream.getAudioTracks();
    if (!audioTrack) {
      stream.getTracks().forEach((track) => track.stop());
      throw new Error('The YouTube view has no audio to capture.');
    }
    stream.getVideoTracks().forEach((track) => track.stop());
    const source = state.audioContext.createMediaStreamSource(new MediaStream([audioTrack]));
    source.connect(state.inputGain);
    youtube.capture = source;
    audioTrack.addEventListener('ended', () => {
      source.disconnect();
      youtube.capture = null;
    });
  } catch (error) {
    console.error('Unable to connect the YouTube audio:', error);
  } finally {
    youtube.connecting = false;
  }
}

async function commandYouTube(name, value = 0) {
  if (!youtube.bridge || !youtube.opened) {
    return;
  }
  try {
    youtube.page = await youtube.bridge.command(name, value) || {};
  } catch (error) {
    console.error('The YouTube page did not answer:', error);
    youtube.page = {};
  }
}

function pauseYouTube() {
  return commandYouTube('pause');
}

async function toggleYouTube() {
  await commandYouTube(youtube.page.playing ? 'pause' : 'play');
}

function seekYouTube(seconds) {
  return commandYouTube('seek', seconds);
}

// The library starts playing: YouTube stops and the player bar goes back to it.
function useLocalSource() {
  if (state.source === 'local') {
    return;
  }
  state.source = 'local';
  pauseYouTube();
  updateNowPlaying(state.library.find((track) => track.id === state.currentTrackId));
  updatePlayerTime();
}

function useYouTubeSource() {
  state.source = 'youtube';
  audioPlayer.pause();
  stopDemoTone();
  updateLibraryPlayingState();
}

function getYouTubeMessage() {
  const { page, capture, bridge } = youtube;
  if (!page.playing) {
    return '';
  }
  const active = bridge.capturesAudio ? Boolean(capture) : page.equalizer === 'on';
  return active
    ? 'The equalizer is active on this video.'
    : 'This video is playing without the equalizer.';
}

async function refreshYouTube() {
  await commandYouTube('state');
  const { page } = youtube;
  if (page.playing && state.source !== 'youtube') {
    useYouTubeSource();
  }
  youtubeStatus.textContent = youtube.downloadMessage || getYouTubeMessage();
  updateDownloadButton();
  if (state.source !== 'youtube') {
    return;
  }
  nowPlayingTitleLabel.textContent = page.title || 'YouTube';
  nowPlayingPathLabel.textContent = 'YouTube';
  vinylTitleLabel.textContent = page.title || 'YouTube';
  vinylArtistLabel.textContent = 'YouTube';
  paintCover(nowPlayingCover, null, 'YouTube');
  showPlaying(Boolean(page.playing));
  showPlayerTime(page.position || 0, page.duration || 0);
}

function getYouTubeAddress(text) {
  const value = text.trim();
  try {
    const url = new URL(value.includes('://') ? value : `https://${value}`);
    if (/(^|\.)(youtube\.com|youtu\.be)$/.test(url.hostname)) {
      url.protocol = 'https:';
      return url.href;
    }
  } catch {
    // Not an address: search for it.
  }
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(value)}`;
}

function setupYouTube() {
  youtube.bridge = getYouTubeBridge();
  youtubeForm.querySelectorAll('input, button').forEach((control) => {
    control.disabled = !youtube.bridge;
  });
  youtubeDownload.disabled = true;
  if (!youtube.bridge) {
    youtubePlaceholder.textContent = 'YouTube is available in the Windows and Android apps.';
    return;
  }

  youtubeForm.addEventListener('submit', (event) => {
    event.preventDefault();
    if (youtubeInput.value.trim()) {
      youtube.bridge.navigate(getYouTubeAddress(youtubeInput.value));
      youtubeInput.blur();
    }
  });
  youtubeBack.addEventListener('click', () => youtube.bridge.back());
  youtubeDownload.addEventListener('click', downloadCurrentVideo);
  new ResizeObserver(placeYouTube).observe(youtubeStage);
  window.addEventListener('resize', placeYouTube);
  window.addEventListener('scroll', placeYouTube, { passive: true });
  sendYouTubeEqualizer();
}
