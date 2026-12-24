// Runs inside the YouTube page (desktop and Android). It reads the state of the
// player, handles play / pause / seek, and on Android puts the equalizer between the
// page's own player and the speakers. On desktop the window's audio is routed through
// the app's equalizer instead, so setEqualizer() is never called there.
(() => {
  if (window.__peq) {
    return;
  }

  const MAX_FILTERS = 10;
  let settings = null;
  let graph = null;
  let attached = null;
  let equalizerState = 'off';

  function findVideo() {
    const videos = [...document.querySelectorAll('video')].filter((video) => video.currentSrc || video.src);
    return videos.find((video) => !video.paused) || videos[0] || null;
  }

  function createGraph() {
    const context = new AudioContext();
    const input = context.createGain();
    const equalized = context.createGain();
    const bypassed = context.createGain();
    const master = context.createGain();
    input.connect(equalized);
    input.connect(bypassed);
    let previous = equalized;
    const filters = Array.from({ length: MAX_FILTERS }, () => {
      const filter = context.createBiquadFilter();
      filter.type = 'peaking';
      filter.gain.value = 0;
      previous.connect(filter);
      previous = filter;
      return filter;
    });
    previous.connect(master);
    bypassed.connect(master);
    master.connect(context.destination);
    return { context, input, equalized, bypassed, master, filters, sources: new WeakMap() };
  }

  // A video that comes straight from another server would turn silent when routed
  // through Web Audio, so only videos fed by the page itself (blob:) are attached.
  function canProcess(video) {
    const source = video.currentSrc || video.src;
    return source.startsWith('blob:') || new URL(source, location.href).origin === location.origin;
  }

  async function attach(video) {
    if (!settings || attached === video) {
      return;
    }
    if (!canProcess(video)) {
      equalizerState = 'unavailable';
      return;
    }
    graph = graph || createGraph();
    if (graph.context.state !== 'running') {
      await graph.context.resume();
    }
    if (graph.context.state !== 'running') {
      return;
    }
    if (!graph.sources.has(video)) {
      const source = graph.context.createMediaElementSource(video);
      source.connect(graph.input);
      graph.sources.set(video, source);
    }
    attached = video;
    equalizerState = 'on';
    applySettings();
  }

  function applySettings() {
    if (!graph || !settings) {
      return;
    }
    graph.filters.forEach((filter, index) => {
      const band = settings.bands[index];
      filter.frequency.value = band ? band.frequency : 1000;
      filter.Q.value = band ? band.q : 1;
      filter.gain.value = band ? band.gain : 0;
    });
    graph.equalized.gain.value = settings.bypassed ? 0 : 1;
    graph.bypassed.gain.value = settings.bypassed ? 1 : 0;
    graph.master.gain.value = settings.masterGain;
  }

  function attachPlaying() {
    const video = findVideo();
    if (video && !video.paused) {
      attach(video).catch(() => {
        equalizerState = 'unavailable';
      });
    }
  }

  function getState() {
    const video = findVideo();
    const isWatchPage = location.pathname === '/watch' || location.pathname.startsWith('/shorts/');
    const finite = (value) => (Number.isFinite(value) ? value : 0);
    return {
      url: location.href,
      isVideo: isWatchPage,
      title: document.title.replace(/^\(\d+\)\s*/, '').replace(/ - YouTube$/, ''),
      hasMedia: Boolean(video),
      playing: Boolean(video && !video.paused && !video.ended),
      position: video ? finite(video.currentTime) : 0,
      duration: video ? finite(video.duration) : 0,
      equalizer: equalizerState,
    };
  }

  window.__peq = {
    command(name, value) {
      const video = findVideo();
      if (video && name === 'play') {
        video.play().catch(() => {});
      } else if (video && name === 'pause') {
        video.pause();
      } else if (video && name === 'seek' && Number.isFinite(value)) {
        video.currentTime = value;
      }
      return getState();
    },
    setEqualizer(next) {
      settings = next;
      if (settings) {
        applySettings();
        attachPlaying();
      }
    },
  };

  document.addEventListener('playing', attachPlaying, true);
})();
