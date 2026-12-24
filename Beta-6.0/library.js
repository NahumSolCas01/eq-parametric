// The library view (Beta 6.0): home, playlists, albums, artists and songs.

const PLAY_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M8 5v14l11-7z"/></svg>';
const PAUSE_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg>';

const libraryContent = document.getElementById('libraryContent');
const librarySearch = document.getElementById('librarySearch');
const sidePlaylists = document.getElementById('sidePlaylists');
const importDialog = document.getElementById('importDialog');
const formDialog = document.getElementById('formDialog');
const formDialogForm = document.getElementById('formDialogForm');
const formDialogTitle = document.getElementById('formDialogTitle');
const formDialogBody = document.getElementById('formDialogBody');
const formDialogConfirm = document.getElementById('formDialogConfirm');
const trackMenu = document.getElementById('trackMenu');

// `detail` is null or { type: 'album' | 'artist' | 'playlist', key }.
const libraryView = { tab: 'home', detail: null };
const coverUrls = new WeakMap();

function el(tag, options = {}, ...children) {
  const node = document.createElement(tag);
  Object.entries(options).forEach(([name, value]) => {
    if (name === 'class') {
      node.className = value;
    } else if (name === 'html') {
      node.innerHTML = value;
    } else if (name.startsWith('on')) {
      node.addEventListener(name.slice(2), value);
    } else if (typeof value === 'boolean') {
      node.toggleAttribute(name, value);
    } else if (value !== undefined && value !== null) {
      node.setAttribute(name, value);
    }
  });
  node.append(...children.filter((child) => child !== null && child !== undefined));
  return node;
}

function countLabel(count, singular) {
  return `${count} ${singular}${count === 1 ? '' : 's'}`;
}

// ---------------------------------------------------------------------------
// Covers
// ---------------------------------------------------------------------------

function getCoverUrl(track) {
  if (!track?.cover) {
    return null;
  }
  if (!coverUrls.has(track.cover)) {
    coverUrls.set(track.cover, URL.createObjectURL(track.cover));
  }
  return coverUrls.get(track.cover);
}

function getHue(text) {
  return [...text].reduce((hash, char) => (hash * 31 + char.codePointAt(0)) % 360, 7);
}

// Shows the cover of a track, or a colored tile with its initial when it has none.
function paintCover(node, track, label = track ? track.album : '') {
  const url = getCoverUrl(track);
  node.style.backgroundImage = url ? `url("${url}")` : '';
  node.style.setProperty('--cover-hue', String(getHue(label)));
  node.classList.toggle('cover-empty', !url);
  node.textContent = url ? '' : (label.trim()[0] || '\u266a');
}

function createCoverNode(tracks, label, extraClass = '') {
  const node = el('span', { class: `cover ${extraClass}`, 'aria-hidden': 'true' });
  paintCover(node, tracks.find((track) => track.cover), label);
  return node;
}

// ---------------------------------------------------------------------------
// Data
// ---------------------------------------------------------------------------

function getSortedLibrary() {
  return [...state.library].sort(compareLibraryTracks);
}

function groupTracks(tracks, getKey) {
  const groups = new Map();
  tracks.forEach((track) => {
    const key = getKey(track);
    if (!groups.has(key)) {
      groups.set(key, []);
    }
    groups.get(key).push(track);
  });
  return [...groups.entries()].map(([key, items]) => ({ key, tracks: items }));
}

function getAlbumKey(track) {
  return JSON.stringify([track.artist, track.album]);
}

function getAlbums(tracks) {
  return groupTracks(tracks, getAlbumKey);
}

function getArtists(tracks) {
  return groupTracks(tracks, (track) => track.artist);
}

function getPlaylistTracks(playlist) {
  return playlist.trackIds
    .map((trackId) => state.library.find((track) => track.id === trackId))
    .filter(Boolean);
}

function isPlayable(track) {
  return Boolean(track.playable && track.file);
}

function saveTrackChanges(tracks) {
  return Promise.all(tracks.map((track) => databaseRequest('tracks', 'readwrite', (store) => store.put(track))));
}

function savePlaylist(playlist) {
  return databaseRequest('playlists', 'readwrite', (store) => store.put(playlist));
}

// ---------------------------------------------------------------------------
// Playback
// ---------------------------------------------------------------------------

// `queue` is the list being played, or null to follow the album flow.
async function playFrom(tracks, track, queue) {
  const playable = tracks.filter(isPlayable);
  const first = track || playable[0];
  if (!first) {
    setLibraryStatus('These songs are not available on this device.');
    return;
  }
  state.queue = queue ? playable.map((item) => item.id) : null;
  await playTrack(first.id);
}

function shuffleTracks(tracks) {
  const shuffled = tracks.filter(isPlayable);
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const other = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[other]] = [shuffled[other], shuffled[index]];
  }
  return playFrom(shuffled, null, true);
}

// Marks the current song without drawing the whole view again.
function updateLibraryPlayingState() {
  libraryContent.querySelectorAll('[data-track-id]').forEach((row) => {
    const current = row.dataset.trackId === state.currentTrackId;
    const playing = current && state.source === 'local' && !audioPlayer.paused;
    row.classList.toggle('current', current);
    row.classList.toggle('playing', playing);
    if (current) {
      row.setAttribute('aria-current', 'true');
    } else {
      row.removeAttribute('aria-current');
    }
    const button = row.querySelector('.song-play');
    button.innerHTML = playing ? PAUSE_ICON : PLAY_ICON;
    button.setAttribute('aria-label', `${playing ? 'Pause' : 'Play'} ${row.dataset.title}`);
  });
}

// ---------------------------------------------------------------------------
// Pieces of the view
// ---------------------------------------------------------------------------

function openLibrary(tab, detail = null) {
  libraryView.tab = tab;
  libraryView.detail = detail;
  librarySearch.value = '';
  renderLibrary();
  window.scrollTo(0, 0);
}

function createCard({ tracks, title, subtitle, round = false, onOpen, onPlay }) {
  return el(
    'article',
    { class: `media-card${round ? ' media-card-round' : ''}` },
    el(
      'button',
      { class: 'media-card-open', type: 'button', onclick: onOpen },
      createCoverNode(tracks, title),
      el('strong', {}, title),
      el('span', {}, subtitle),
    ),
    tracks.some(isPlayable)
      ? el('button', { class: 'media-card-play', type: 'button', 'aria-label': `Play ${title}`, html: PLAY_ICON, onclick: onPlay })
      : null,
  );
}

function createAlbumCard({ key, tracks }) {
  return createCard({
    tracks,
    title: tracks[0].album,
    subtitle: tracks[0].artist,
    onOpen: () => openLibrary('albums', { type: 'album', key }),
    onPlay: () => playFrom(tracks, null, false),
  });
}

function createArtistCard({ key, tracks }) {
  return createCard({
    tracks,
    title: key,
    subtitle: countLabel(tracks.length, 'song'),
    round: true,
    onOpen: () => openLibrary('artists', { type: 'artist', key }),
    onPlay: () => playFrom(tracks, null, true),
  });
}

function createPlaylistCard(playlist) {
  const tracks = getPlaylistTracks(playlist);
  return createCard({
    tracks,
    title: playlist.name,
    subtitle: `Playlist \u00b7 ${countLabel(tracks.length, 'song')}`,
    onOpen: () => openLibrary('playlists', { type: 'playlist', key: playlist.id }),
    onPlay: () => playFrom(tracks, null, true),
  });
}

function createSection(title, cards, onShowAll) {
  return el(
    'section',
    { class: 'library-section' },
    el(
      'div',
      { class: 'library-section-heading' },
      el('h3', {}, title),
      onShowAll ? el('button', { class: 'text-button', type: 'button', onclick: onShowAll }, 'Show all') : null,
    ),
    cards,
  );
}

function createGrid(cards) {
  return el('div', { class: 'media-grid' }, ...cards);
}

function createShelf(cards) {
  return el('div', { class: 'media-shelf' }, ...cards);
}

function createSongList(tracks, { queue = true, numbered = false, showAlbum = true, playlist = null } = {}) {
  const list = el('ol', { class: `song-list${showAlbum ? '' : ' song-list-compact'}` });
  tracks.forEach((track, index) => {
    const playable = isPlayable(track);
    const togglePlay = () => {
      if (track.id === state.currentTrackId && state.source === 'local' && audioPlayer.src) {
        togglePlayback();
      } else {
        playFrom(tracks, track, queue);
      }
    };
    const row = el(
      'li',
      {
        class: `song-row${playable ? '' : ' unavailable'}`,
        'data-track-id': track.id,
        'data-title': track.title,
      },
      el(
        'span',
        { class: 'song-index' },
        el('span', { class: 'song-number' }, String(index + 1)),
        el('button', { class: 'song-play', type: 'button', disabled: !playable, 'aria-label': `Play ${track.title}`, html: PLAY_ICON, onclick: togglePlay }),
      ),
      numbered ? null : createCoverNode([track], track.album, 'song-cover'),
      el(
        'button',
        { class: 'song-title', type: 'button', disabled: !playable, onclick: togglePlay },
        el('strong', {}, getTrackDisplayName(track)),
        el('span', {}, playable ? track.artist : `${track.artist} \u00b7 File not available`),
      ),
      showAlbum
        ? el('button', { class: 'song-album', type: 'button', onclick: () => openLibrary('albums', { type: 'album', key: getAlbumKey(track) }) }, track.album)
        : null,
      el('span', { class: 'song-duration' }, track.duration ? formatTime(track.duration) : ''),
      el('button', {
        class: 'song-more',
        type: 'button',
        'aria-label': `More options for ${track.title}`,
        'aria-haspopup': 'menu',
        onclick: (event) => openTrackMenu(event.currentTarget, track, playlist),
      }, '\u22ef'),
    );
    list.appendChild(row);
  });
  return list;
}

function createEmptyState(title, text, buttonLabel, onClick) {
  return el(
    'div',
    { class: 'library-empty' },
    el('h3', {}, title),
    el('p', {}, text),
    buttonLabel ? el('button', { class: 'primary-btn', type: 'button', onclick: onClick }, buttonLabel) : null,
  );
}

// ---------------------------------------------------------------------------
// Pages
// ---------------------------------------------------------------------------

function renderHome() {
  const recentIds = [];
  for (let index = state.history.length - 1; index >= 0 && recentIds.length < 60; index -= 1) {
    const { trackId } = state.history[index];
    if (!recentIds.includes(trackId)) {
      recentIds.push(trackId);
    }
  }
  const recentTracks = recentIds.map((id) => state.library.find((track) => track.id === id)).filter(Boolean);
  const recentAlbums = getAlbums(recentTracks)
    .slice(0, 8)
    .map(({ key }) => ({ key, tracks: getSortedLibrary().filter((track) => getAlbumKey(track) === key) }));
  const newest = [...state.library].sort((a, b) => (b.addedAt || '').localeCompare(a.addedAt || ''));
  const newAlbums = getAlbums(newest)
    .slice(0, 12)
    .map(({ key }) => ({ key, tracks: getSortedLibrary().filter((track) => getAlbumKey(track) === key) }));
  const mostPlayed = state.library
    .filter((track) => track.playedCount > 1)
    .sort((a, b) => b.playedCount - a.playedCount)
    .slice(0, 5);

  return [
    recentAlbums.length ? createSection('Recently played', createShelf(recentAlbums.map(createAlbumCard))) : null,
    state.playlists.length
      ? createSection('Your playlists', createShelf(state.playlists.map(createPlaylistCard)), () => openLibrary('playlists'))
      : null,
    createSection('Recently added', createShelf(newAlbums.map(createAlbumCard)), () => openLibrary('albums')),
    mostPlayed.length ? createSection('Most played', createSongList(mostPlayed)) : null,
  ];
}

function createDetailHeader({ kind, title, meta, tracks, round = false, onPlay, actions = [] }) {
  const header = el(
    'header',
    { class: 'detail-header' },
    createCoverNode(tracks, title, round ? 'detail-cover cover-round' : 'detail-cover'),
    el(
      'div',
      { class: 'detail-copy' },
      el('span', { class: 'detail-kind' }, kind),
      el('h3', {}, title),
      el('p', {}, meta),
      el(
        'div',
        { class: 'detail-actions' },
        el('button', { class: 'detail-play', type: 'button', 'aria-label': `Play ${title}`, disabled: !tracks.some(isPlayable), html: PLAY_ICON, onclick: onPlay }),
        el('button', { class: 'ghost-btn', type: 'button', disabled: !tracks.some(isPlayable), onclick: () => shuffleTracks(tracks) }, 'Shuffle'),
        ...actions,
      ),
    ),
  );
  header.style.setProperty('--cover-hue', String(getHue(title)));
  return header;
}

function describeTracks(tracks) {
  const seconds = tracks.reduce((sum, track) => sum + (track.duration || 0), 0);
  const minutes = Math.round(seconds / 60);
  const length = minutes >= 60 ? `${Math.floor(minutes / 60)} h ${minutes % 60} min` : `${minutes} min`;
  return countLabel(tracks.length, 'song') + (minutes ? ` \u00b7 ${length}` : '');
}

function renderAlbumPage(key) {
  const tracks = getSortedLibrary().filter((track) => getAlbumKey(track) === key);
  if (!tracks.length) {
    return null;
  }
  const { album, artist } = tracks[0];
  return [
    createDetailHeader({
      kind: 'Album',
      title: album,
      meta: `${artist} \u00b7 ${describeTracks(tracks)}`,
      tracks,
      onPlay: () => playFrom(tracks, null, false),
      actions: [el('button', { class: 'ghost-btn', type: 'button', onclick: () => editAlbum(tracks) }, 'Edit')],
    }),
    createSongList(tracks, { queue: false, numbered: true, showAlbum: false }),
  ];
}

function renderArtistPage(artist) {
  const tracks = getSortedLibrary().filter((track) => track.artist === artist);
  if (!tracks.length) {
    return null;
  }
  return [
    createDetailHeader({
      kind: 'Artist',
      title: artist,
      meta: describeTracks(tracks),
      tracks,
      round: true,
      onPlay: () => playFrom(tracks, null, true),
    }),
    createSection('Albums', createGrid(getAlbums(tracks).map(createAlbumCard))),
    createSection('Songs', createSongList(tracks)),
  ];
}

function renderPlaylistPage(playlistId) {
  const playlist = state.playlists.find((item) => item.id === playlistId);
  if (!playlist) {
    return null;
  }
  const tracks = getPlaylistTracks(playlist);
  const button = (label, onclick) => el('button', { class: 'ghost-btn', type: 'button', onclick }, label);
  return [
    createDetailHeader({
      kind: 'Playlist',
      title: playlist.name,
      meta: describeTracks(tracks),
      tracks,
      onPlay: () => playFrom(tracks, null, true),
      actions: [
        button('Add songs', () => addSongsToPlaylist(playlist)),
        button('Rename', () => renamePlaylist(playlist)),
        button('Delete', () => deletePlaylist(playlist)),
      ],
    }),
    tracks.length
      ? createSongList(tracks, { playlist })
      : createEmptyState('This playlist is empty', 'Add songs from your library to start listening.', 'Add songs', () => addSongsToPlaylist(playlist)),
  ];
}

function renderSearch(query) {
  const words = query.toLowerCase().split(/\s+/);
  const matches = (text) => words.every((word) => text.toLowerCase().includes(word));
  const library = getSortedLibrary();
  const songs = library.filter((track) => matches(`${track.title} ${track.artist} ${track.album}`));
  const albums = getAlbums(library).filter(({ tracks }) => matches(`${tracks[0].album} ${tracks[0].artist}`));
  const artists = getArtists(library).filter(({ key }) => matches(key));
  const playlists = state.playlists.filter((playlist) => matches(playlist.name));
  if (!songs.length && !playlists.length) {
    return [createEmptyState(`Nothing found for \u201c${query}\u201d`, 'Check the spelling or try fewer words.')];
  }
  return [
    artists.length ? createSection('Artists', createShelf(artists.map(createArtistCard))) : null,
    albums.length ? createSection('Albums', createShelf(albums.map(createAlbumCard))) : null,
    playlists.length ? createSection('Playlists', createShelf(playlists.map(createPlaylistCard))) : null,
    songs.length ? createSection('Songs', createSongList(songs)) : null,
  ];
}

function renderLibraryPage() {
  const { tab, detail } = libraryView;
  if (detail) {
    const pages = { album: renderAlbumPage, artist: renderArtistPage, playlist: renderPlaylistPage };
    const page = pages[detail.type](detail.key);
    if (page) {
      return [
        el('button', { class: 'text-button library-back', type: 'button', onclick: () => openLibrary(tab) }, `\u2190 ${tab[0].toUpperCase()}${tab.slice(1)}`),
        ...page,
      ];
    }
    libraryView.detail = null;
  }
  if (tab === 'playlists') {
    return state.playlists.length
      ? [createGrid(state.playlists.map(createPlaylistCard)), el('button', { class: 'ghost-btn', type: 'button', onclick: () => createPlaylist() }, 'New playlist')]
      : [createEmptyState('Create your first playlist', 'Group the songs you like to play together.', 'New playlist', () => createPlaylist())];
  }
  if (!state.library.length) {
    return [createEmptyState('Your library is empty', 'Add songs, folders or ZIP files from this device to start listening.', 'Add music', () => importDialog.showModal())];
  }
  const library = getSortedLibrary();
  if (tab === 'albums') {
    return [createGrid(getAlbums(library).map(createAlbumCard))];
  }
  if (tab === 'artists') {
    return [createGrid(getArtists(library).map(createArtistCard))];
  }
  if (tab === 'songs') {
    const tracks = library.sort((a, b) => getTrackDisplayName(a).localeCompare(getTrackDisplayName(b)));
    return [
      el(
        'div',
        { class: 'songs-toolbar' },
        el('span', {}, describeTracks(tracks)),
        el('button', { class: 'ghost-btn', type: 'button', onclick: () => shuffleTracks(tracks) }, 'Shuffle all'),
      ),
      createSongList(tracks),
    ];
  }
  return renderHome();
}

function renderLibrary() {
  closeTrackMenu();
  updateTrackNavigation();
  if (document.body.dataset.view !== 'library') {
    return;
  }

  document.querySelectorAll('[data-library-tab]').forEach((button) => {
    if (button.dataset.libraryTab === libraryView.tab) {
      button.setAttribute('aria-current', 'page');
    } else {
      button.removeAttribute('aria-current');
    }
  });
  sidePlaylists.replaceChildren(...state.playlists.map((playlist) => {
    const tracks = getPlaylistTracks(playlist);
    return el(
      'button',
      { class: 'side-playlist', type: 'button', onclick: () => openLibrary('playlists', { type: 'playlist', key: playlist.id }) },
      createCoverNode(tracks, playlist.name),
      el('strong', {}, playlist.name),
      el('span', {}, countLabel(tracks.length, 'song')),
    );
  }));

  const query = librarySearch.value.trim();
  libraryContent.replaceChildren(...(query ? renderSearch(query) : renderLibraryPage()).filter(Boolean));
  updateLibraryPlayingState();
}

// ---------------------------------------------------------------------------
// Dialogs
// ---------------------------------------------------------------------------

// Resolves with the form data, or null when the dialog is cancelled.
function openForm({ title, confirmLabel = 'Save', content }) {
  formDialogTitle.textContent = title;
  formDialogConfirm.textContent = confirmLabel;
  formDialogBody.replaceChildren(...content);
  formDialog.returnValue = 'cancel';
  formDialog.showModal();
  formDialogBody.querySelector('input')?.focus();
  return new Promise((resolve) => {
    formDialog.addEventListener('close', () => {
      resolve(formDialog.returnValue === 'confirm' ? new FormData(formDialogForm) : null);
    }, { once: true });
  });
}

function createField(label, name, value) {
  return el('label', { class: 'dialog-field' }, el('span', {}, label), el('input', { name, value, type: 'text', required: true, maxlength: '200', autocomplete: 'off' }));
}

async function createPlaylist(firstTrack = null) {
  const form = await openForm({ title: 'New playlist', confirmLabel: 'Create', content: [createField('Name', 'name', '')] });
  const name = form?.get('name').trim();
  if (!name) {
    return;
  }
  const playlist = {
    id: crypto.randomUUID(),
    name,
    trackIds: firstTrack ? [firstTrack.id] : [],
    createdAt: new Date().toISOString(),
  };
  await savePlaylist(playlist);
  state.playlists.push(playlist);
  openLibrary('playlists', { type: 'playlist', key: playlist.id });
}

async function renamePlaylist(playlist) {
  const form = await openForm({ title: 'Rename playlist', content: [createField('Name', 'name', playlist.name)] });
  const name = form?.get('name').trim();
  if (name) {
    playlist.name = name;
    await savePlaylist(playlist);
    renderLibrary();
  }
}

async function deletePlaylist(playlist) {
  if (!confirm(`Delete the playlist "${playlist.name}"? Its songs stay in your library.`)) {
    return;
  }
  await databaseRequest('playlists', 'readwrite', (store) => store.delete(playlist.id));
  state.playlists = state.playlists.filter((item) => item.id !== playlist.id);
  openLibrary('playlists');
}

async function addSongsToPlaylist(playlist) {
  const available = getSortedLibrary().filter((track) => !playlist.trackIds.includes(track.id));
  const options = available.map((track) => el(
    'label',
    { class: 'pick-song', 'data-search': `${track.title} ${track.artist} ${track.album}`.toLowerCase() },
    el('input', { type: 'checkbox', name: 'track', value: track.id }),
    createCoverNode([track], track.album, 'song-cover'),
    el('span', { class: 'pick-song-copy' }, el('strong', {}, getTrackDisplayName(track)), el('span', {}, track.artist)),
  ));
  const filter = el('input', {
    type: 'search',
    placeholder: 'Filter songs',
    'aria-label': 'Filter songs',
    oninput: () => {
      const query = filter.value.trim().toLowerCase();
      options.forEach((option) => {
        option.hidden = !option.dataset.search.includes(query);
      });
    },
    onkeydown: (event) => {
      if (event.key === 'Enter') {
        event.preventDefault();
      }
    },
  });
  const content = options.length
    ? [el('div', { class: 'dialog-field' }, filter), el('div', { class: 'pick-list' }, ...options)]
    : [el('p', {}, 'Every song in your library is already in this playlist.')];
  const form = await openForm({ title: `Add to ${playlist.name}`, confirmLabel: 'Add', content });
  const trackIds = form?.getAll('track') || [];
  if (trackIds.length) {
    playlist.trackIds.push(...trackIds);
    await savePlaylist(playlist);
    renderLibrary();
    setLibraryStatus(`${countLabel(trackIds.length, 'song')} added to ${playlist.name}.`);
  }
}

async function finishEdit(tracks, message) {
  await saveTrackChanges(tracks);
  const currentTrack = state.library.find((track) => track.id === state.currentTrackId);
  if (currentTrack) {
    updateNowPlaying(currentTrack);
    syncNativeMediaSession();
  }
  renderLibrary();
  setLibraryStatus(message);
}

async function editTrack(track) {
  const form = await openForm({
    title: 'Edit song',
    content: [
      createField('Title', 'title', track.title),
      createField('Artist', 'artist', track.artist),
      createField('Album', 'album', track.album),
    ],
  });
  if (!form) {
    return;
  }
  track.title = form.get('title').trim() || track.title;
  track.artist = normalizeGroupName(form.get('artist'), track.artist);
  track.album = normalizeGroupName(form.get('album'), track.album);
  await finishEdit([track], 'Song updated.');
}

async function editAlbum(tracks) {
  const form = await openForm({
    title: 'Edit album',
    content: [createField('Album', 'album', tracks[0].album), createField('Artist', 'artist', tracks[0].artist)],
  });
  if (!form) {
    return;
  }
  const album = normalizeGroupName(form.get('album'), tracks[0].album);
  const artist = normalizeGroupName(form.get('artist'), tracks[0].artist);
  tracks.forEach((track) => {
    track.album = album;
    track.artist = artist;
  });
  libraryView.detail = { type: 'album', key: getAlbumKey(tracks[0]) };
  await finishEdit(tracks, `Album updated (${countLabel(tracks.length, 'song')}).`);
}

// ---------------------------------------------------------------------------
// Song menu
// ---------------------------------------------------------------------------

function closeTrackMenu(returnFocus = false) {
  if (trackMenu.hidden) {
    return;
  }
  trackMenu.hidden = true;
  if (returnFocus) {
    trackMenu.opener?.focus();
  }
}

function openTrackMenu(opener, track, playlist) {
  const item = (label, action, disabled = false) => el('button', {
    type: 'button',
    role: 'menuitem',
    disabled,
    onclick: () => {
      closeTrackMenu();
      action();
    },
  }, label);

  const siblings = playlist
    ? getPlaylistTracks(playlist)
    : getSortedLibrary().filter((other) => getAlbumKey(other) === getAlbumKey(track));
  const index = siblings.findIndex((other) => other.id === track.id);
  const canSort = playlist || libraryView.detail?.type === 'album';
  const otherPlaylists = state.playlists.filter((other) => !other.trackIds.includes(track.id));

  trackMenu.replaceChildren(
    item('Edit song', () => editTrack(track)),
    ...(canSort ? [
      item('Move up', () => moveTrack(siblings, index, -1, playlist), index === 0),
      item('Move down', () => moveTrack(siblings, index, 1, playlist), index === siblings.length - 1),
    ] : []),
    ...(playlist ? [item('Remove from this playlist', () => removeFromPlaylist(playlist, track))] : []),
    el('span', { class: 'track-menu-label' }, 'Add to playlist'),
    ...otherPlaylists.map((other) => item(other.name, async () => {
      other.trackIds.push(track.id);
      await savePlaylist(other);
      renderLibrary();
      setLibraryStatus(`Added to ${other.name}.`);
    })),
    item('New playlist\u2026', () => createPlaylist(track)),
    el('span', { class: 'track-menu-label' }, 'Library'),
    item('Remove from library', () => removeTrack(track)),
  );
  trackMenu.opener = opener;
  trackMenu.hidden = false;
  placeTrackMenu();
  trackMenu.querySelector('button').focus({ preventScroll: true });
}

// Keeps the menu next to its button while the page scrolls.
function placeTrackMenu() {
  if (trackMenu.hidden) {
    return;
  }
  const anchor = trackMenu.opener.getBoundingClientRect();
  if (anchor.bottom < 0 || anchor.top > window.innerHeight) {
    closeTrackMenu();
    return;
  }
  const left = Math.min(anchor.right - trackMenu.offsetWidth, window.innerWidth - trackMenu.offsetWidth - 8);
  const top = Math.min(anchor.bottom + 4, window.innerHeight - trackMenu.offsetHeight - 8);
  trackMenu.style.left = `${Math.max(8, left)}px`;
  trackMenu.style.top = `${Math.max(8, top)}px`;
}

async function moveTrack(siblings, index, direction, playlist) {
  const target = index + direction;
  [siblings[index], siblings[target]] = [siblings[target], siblings[index]];
  if (playlist) {
    playlist.trackIds = siblings.map((track) => track.id);
    await savePlaylist(playlist);
  } else {
    // The order chosen by hand replaces the numbers that came with the files.
    const firstOrder = Math.min(...siblings.map((track) => track.sortOrder));
    siblings.forEach((track, position) => {
      track.sortOrder = firstOrder + position / siblings.length;
      track.trackNumber = position + 1;
    });
    await saveTrackChanges(siblings);
  }
  renderLibrary();
}

async function removeFromPlaylist(playlist, track) {
  playlist.trackIds = playlist.trackIds.filter((trackId) => trackId !== track.id);
  await savePlaylist(playlist);
  renderLibrary();
}

async function removeTrack(track) {
  if (!confirm(`Remove "${track.title}" from the library? The original file is not deleted.`)) {
    return;
  }
  if (track.id === state.currentTrackId) {
    stopPlayback();
    audioPlayer.removeAttribute('src');
    audioPlayer.load();
    state.currentTrackId = null;
    updateNowPlaying(null);
  }
  await databaseRequest('tracks', 'readwrite', (store) => store.delete(track.id));
  state.library = state.library.filter((item) => item.id !== track.id);
  const affected = state.playlists.filter((playlist) => playlist.trackIds.includes(track.id));
  affected.forEach((playlist) => {
    playlist.trackIds = playlist.trackIds.filter((trackId) => trackId !== track.id);
  });
  await Promise.all(affected.map(savePlaylist));
  forgetDownload(track);
  renderLibrary();
}

function setupLibrary() {
  paintCover(nowPlayingCover, null);
  document.querySelectorAll('[data-library-tab]').forEach((button) => {
    button.addEventListener('click', () => openLibrary(button.dataset.libraryTab));
  });
  librarySearch.addEventListener('input', renderLibrary);
  document.getElementById('addMusicButton').addEventListener('click', () => importDialog.showModal());
  document.getElementById('newPlaylistButton').addEventListener('click', () => createPlaylist());
  // The import starts once files are chosen, so the dialog has nothing left to do.
  importDialog.addEventListener('change', (event) => {
    if (event.target.type === 'file') {
      importDialog.close();
      setLibraryStatus('Adding your music\u2026');
    }
  });
  [importDialog, formDialog].forEach((dialog) => {
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) {
        dialog.close('cancel');
      }
    });
  });
  document.addEventListener('pointerdown', (event) => {
    if (!trackMenu.contains(event.target)) {
      closeTrackMenu();
    }
  });
  window.addEventListener('scroll', placeTrackMenu, { passive: true });
  trackMenu.addEventListener('keydown', (event) => {
    const items = [...trackMenu.querySelectorAll('button:not(:disabled)')];
    const index = items.indexOf(document.activeElement);
    if (event.key === 'Escape') {
      closeTrackMenu(true);
    } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      items[(index + (event.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length].focus();
    }
  });
}
