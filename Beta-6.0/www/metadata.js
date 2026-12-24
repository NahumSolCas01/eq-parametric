// Reads the title, artist, album, track number and cover stored inside an audio file.
// Supports ID3v2 (MP3, AIFF, WAV), FLAC, MP4/M4A and Ogg (Vorbis and Opus).
const audioMetadata = (() => {
  const MAX_TAG_BYTES = 24 * 1024 * 1024;
  const latin1 = new TextDecoder('windows-1252');
  const utf8 = new TextDecoder('utf-8');

  async function readBytes(file, start, length) {
    return new Uint8Array(await file.slice(start, start + length).arrayBuffer());
  }

  function ascii(bytes, start, length) {
    return String.fromCharCode(...bytes.subarray(start, start + length));
  }

  function uint32(bytes, offset) {
    return ((bytes[offset] << 24) | (bytes[offset + 1] << 16) | (bytes[offset + 2] << 8) | bytes[offset + 3]) >>> 0;
  }

  function uint32le(bytes, offset) {
    return ((bytes[offset + 3] << 24) | (bytes[offset + 2] << 16) | (bytes[offset + 1] << 8) | bytes[offset]) >>> 0;
  }

  function synchsafe(bytes, offset) {
    return (bytes[offset] << 21) | (bytes[offset + 1] << 14) | (bytes[offset + 2] << 7) | bytes[offset + 3];
  }

  function toPicture(bytes, mimeType) {
    return bytes.length ? new Blob([bytes], { type: mimeType || 'image/jpeg' }) : null;
  }

  function parseTrackNumber(value) {
    const number = Number.parseInt(value, 10);
    return Number.isInteger(number) && number > 0 ? number : null;
  }

  // --- ID3v2 ---------------------------------------------------------------

  function decodeId3Text(bytes, encoding) {
    if (encoding === 1 || encoding === 2) {
      const littleEndian = bytes[0] === 0xff && bytes[1] === 0xfe;
      const hasMark = littleEndian || (bytes[0] === 0xfe && bytes[1] === 0xff);
      return new TextDecoder(littleEndian ? 'utf-16le' : 'utf-16be').decode(hasMark ? bytes.subarray(2) : bytes);
    }
    return (encoding === 3 ? utf8 : latin1).decode(bytes);
  }

  function findTextEnd(bytes, start, encoding) {
    const wide = encoding === 1 || encoding === 2;
    for (let index = start; index < bytes.length; index += wide ? 2 : 1) {
      if (bytes[index] === 0 && (!wide || bytes[index + 1] === 0)) {
        return { end: index, next: index + (wide ? 2 : 1) };
      }
    }
    return { end: bytes.length, next: bytes.length };
  }

  function removeUnsynchronisation(bytes) {
    const output = new Uint8Array(bytes.length);
    let length = 0;
    for (let index = 0; index < bytes.length; index += 1) {
      output[length] = bytes[index];
      length += 1;
      if (bytes[index] === 0xff && bytes[index + 1] === 0) {
        index += 1;
      }
    }
    return output.subarray(0, length);
  }

  function parseId3Picture(frame, version) {
    const encoding = frame[0];
    let mimeType;
    let offset;
    if (version === 2) {
      mimeType = ascii(frame, 1, 3) === 'PNG' ? 'image/png' : 'image/jpeg';
      offset = 4;
    } else {
      const mime = findTextEnd(frame, 1, 0);
      mimeType = latin1.decode(frame.subarray(1, mime.end));
      offset = mime.next;
    }
    const description = findTextEnd(frame, offset + 1, encoding);
    return toPicture(frame.slice(description.next), mimeType.includes('/') ? mimeType : `image/${mimeType || 'jpeg'}`);
  }

  async function parseId3(file, start) {
    const header = await readBytes(file, start, 10);
    if (header.length < 10 || ascii(header, 0, 3) !== 'ID3') {
      return null;
    }
    const version = header[3];
    const size = synchsafe(header, 6);
    if (version < 2 || version > 4 || size > MAX_TAG_BYTES) {
      return null;
    }
    let tag = await readBytes(file, start + 10, size);
    if (version < 4 && header[5] & 0x80) {
      tag = removeUnsynchronisation(tag);
    }
    const idLength = version === 2 ? 3 : 4;
    const headerLength = version === 2 ? 6 : 10;
    const names = {
      TT2: 'title', TIT2: 'title', TP1: 'artist', TPE1: 'artist', TP2: 'albumArtist', TPE2: 'albumArtist',
      TAL: 'album', TALB: 'album', TRK: 'track', TRCK: 'track',
    };
    const result = {};
    let offset = 0;
    if (version > 2 && header[5] & 0x40) {
      offset = version === 4 ? synchsafe(tag, 0) : uint32(tag, 0) + 4;
    }
    while (offset + headerLength <= tag.length && tag[offset] !== 0) {
      const id = ascii(tag, offset, idLength);
      let length;
      if (version === 2) {
        length = (tag[offset + 3] << 16) | (tag[offset + 4] << 8) | tag[offset + 5];
      } else {
        length = version === 4 ? synchsafe(tag, offset + 4) : uint32(tag, offset + 4);
      }
      const flags = version === 4 ? tag[offset + 9] : 0;
      let frame = tag.subarray(offset + headerLength, offset + headerLength + length);
      offset += headerLength + length;
      if (flags & 0x01) {
        frame = frame.subarray(4);
      }
      if (flags & 0x02) {
        frame = removeUnsynchronisation(frame);
      }
      if (names[id] && frame.length > 1) {
        result[names[id]] = decodeId3Text(frame.subarray(1), frame[0]).split('\0')[0].trim();
      } else if ((id === 'APIC' || id === 'PIC') && !result.picture && frame.length > 4) {
        result.picture = parseId3Picture(frame, version);
      }
    }
    return result;
  }

  // AIFF and WAV keep their ID3 tag in a chunk of its own.
  async function parseChunkedId3(file, littleEndian) {
    let offset = 12;
    while (offset + 8 <= file.size) {
      const header = await readBytes(file, offset, 8);
      const id = ascii(header, 0, 4).toUpperCase();
      const size = littleEndian ? uint32le(header, 4) : uint32(header, 4);
      if (id === 'ID3 ') {
        return parseId3(file, offset + 8);
      }
      offset += 8 + size + (size % 2);
    }
    return null;
  }

  // --- FLAC and Ogg ----------------------------------------------------------

  function parseFlacPicture(block) {
    let offset = 4;
    const mimeLength = uint32(block, offset);
    const mimeType = latin1.decode(block.subarray(offset + 4, offset + 4 + mimeLength));
    offset += 4 + mimeLength;
    offset += 4 + uint32(block, offset) + 16;
    const length = uint32(block, offset);
    return toPicture(block.slice(offset + 4, offset + 4 + length), mimeType);
  }

  function parseVorbisComments(block) {
    const names = { TITLE: 'title', ARTIST: 'artist', ALBUM: 'album', ALBUMARTIST: 'albumArtist', TRACKNUMBER: 'track' };
    const result = {};
    let offset = 4 + uint32le(block, 0);
    const count = uint32le(block, offset);
    offset += 4;
    for (let index = 0; index < count && offset + 4 <= block.length; index += 1) {
      const length = uint32le(block, offset);
      const comment = utf8.decode(block.subarray(offset + 4, offset + 4 + length));
      offset += 4 + length;
      const separator = comment.indexOf('=');
      const key = comment.slice(0, separator).toUpperCase();
      const value = comment.slice(separator + 1);
      if (names[key] && !result[names[key]]) {
        result[names[key]] = value.trim();
      } else if (key === 'METADATA_BLOCK_PICTURE' && !result.picture) {
        result.picture = parseFlacPicture(Uint8Array.from(atob(value), (char) => char.charCodeAt(0)));
      }
    }
    return result;
  }

  async function parseFlac(file) {
    const result = {};
    let offset = 4;
    let last = false;
    while (!last && offset + 4 <= file.size) {
      const header = await readBytes(file, offset, 4);
      last = Boolean(header[0] & 0x80);
      const type = header[0] & 0x7f;
      const size = (header[1] << 16) | (header[2] << 8) | header[3];
      if (type === 4) {
        const comments = parseVorbisComments(await readBytes(file, offset + 4, size));
        Object.assign(result, comments, { picture: result.picture || comments.picture });
      } else if (type === 6 && !result.picture) {
        result.picture = parseFlacPicture(await readBytes(file, offset + 4, size));
      }
      offset += 4 + size;
    }
    return result;
  }

  async function parseOgg(file) {
    // The comments are the second packet of the stream, split over Ogg pages.
    const parts = [];
    let packet = 0;
    let offset = 0;
    let total = 0;
    while (packet < 2 && offset + 27 <= file.size && total < MAX_TAG_BYTES) {
      const header = await readBytes(file, offset, 27 + 255);
      if (ascii(header, 0, 4) !== 'OggS') {
        return null;
      }
      const lacing = header.subarray(27, 27 + header[26]);
      const bodyLength = lacing.reduce((sum, value) => sum + value, 0);
      const body = await readBytes(file, offset + 27 + header[26], bodyLength);
      let position = 0;
      for (const length of lacing) {
        if (packet === 1) {
          parts.push(body.subarray(position, position + length));
          total += length;
        }
        position += length;
        if (length < 255) {
          packet += 1;
        }
      }
      offset += 27 + header[26] + bodyLength;
    }
    const data = new Uint8Array(await new Blob(parts).arrayBuffer());
    if (ascii(data, 0, 8) === 'OpusTags') {
      return parseVorbisComments(data.subarray(8));
    }
    return ascii(data, 1, 6) === 'vorbis' ? parseVorbisComments(data.subarray(7)) : null;
  }

  // --- MP4 -------------------------------------------------------------------

  function findBox(bytes, name, start, end) {
    let offset = start;
    while (offset + 8 <= end) {
      const size = uint32(bytes, offset);
      if (size < 8) {
        return null;
      }
      if (latin1.decode(bytes.subarray(offset + 4, offset + 8)) === name) {
        return { start: offset + 8, end: Math.min(end, offset + size) };
      }
      offset += size;
    }
    return null;
  }

  async function parseMp4(file) {
    let offset = 0;
    let movie = null;
    while (offset + 8 <= file.size && !movie) {
      const header = await readBytes(file, offset, 16);
      let size = uint32(header, 0);
      if (size === 1) {
        size = uint32(header, 8) * 2 ** 32 + uint32(header, 12);
      }
      if (ascii(header, 4, 4) === 'moov') {
        if (size > MAX_TAG_BYTES) {
          return null;
        }
        movie = await readBytes(file, offset, size);
      }
      if (size < 8) {
        break;
      }
      offset += size;
    }
    if (!movie) {
      return null;
    }
    const userData = findBox(movie, 'udta', 8, movie.length);
    const meta = userData && findBox(movie, 'meta', userData.start, userData.end);
    const list = meta && findBox(movie, 'ilst', meta.start + 4, meta.end);
    if (!list) {
      return null;
    }
    const read = (name) => {
      const box = findBox(movie, name, list.start, list.end);
      const data = box && findBox(movie, 'data', box.start, box.end);
      return data && { type: uint32(movie, data.start), bytes: movie.slice(data.start + 8, data.end) };
    };
    const text = (name) => {
      const value = read(name);
      return value ? utf8.decode(value.bytes).trim() : undefined;
    };
    const track = read('trkn');
    const cover = read('covr');
    return {
      title: text('\u00a9nam'),
      artist: text('\u00a9ART'),
      albumArtist: text('aART'),
      album: text('\u00a9alb'),
      track: track ? (track.bytes[2] << 8) | track.bytes[3] : undefined,
      picture: cover ? toPicture(cover.bytes, cover.type === 14 ? 'image/png' : 'image/jpeg') : null,
    };
  }

  async function read(file) {
    try {
      const header = await readBytes(file, 0, 12);
      const start = ascii(header, 0, 4);
      let tags = null;
      if (start.startsWith('ID3')) {
        tags = await parseId3(file, 0);
      } else if (start === 'fLaC') {
        tags = await parseFlac(file);
      } else if (start === 'OggS') {
        tags = await parseOgg(file);
      } else if (start === 'FORM') {
        tags = await parseChunkedId3(file, false);
      } else if (start === 'RIFF') {
        tags = await parseChunkedId3(file, true);
      } else if (ascii(header, 4, 4) === 'ftyp') {
        tags = await parseMp4(file);
      }
      return { ...tags, track: parseTrackNumber(tags?.track) };
    } catch (error) {
      console.warn(`Unable to read the tags of ${file.name}:`, error);
      return {};
    }
  }

  // Covers are kept small: they are shown at 300 px at most.
  async function createCover(picture) {
    if (!picture) {
      return null;
    }
    try {
      const bitmap = await createImageBitmap(picture);
      const side = Math.min(bitmap.width, bitmap.height);
      const size = Math.min(480, side);
      const canvas = document.createElement('canvas');
      canvas.width = size;
      canvas.height = size;
      canvas.getContext('2d').drawImage(
        bitmap,
        (bitmap.width - side) / 2,
        (bitmap.height - side) / 2,
        side,
        side,
        0,
        0,
        size,
        size,
      );
      bitmap.close();
      return await new Promise((resolve) => {
        canvas.toBlob(resolve, 'image/jpeg', 0.85);
      });
    } catch {
      return null;
    }
  }

  function readDuration(file) {
    return new Promise((resolve) => {
      const probe = new Audio();
      const url = URL.createObjectURL(file);
      let timer = 0;
      const finish = (duration) => {
        clearTimeout(timer);
        probe.removeAttribute('src');
        URL.revokeObjectURL(url);
        resolve(Number.isFinite(duration) ? duration : null);
      };
      timer = setTimeout(() => finish(NaN), 5000);
      probe.preload = 'metadata';
      probe.onloadedmetadata = () => finish(probe.duration);
      probe.onerror = () => finish(NaN);
      probe.src = url;
    });
  }

  return { read, createCover, readDuration };
})();
