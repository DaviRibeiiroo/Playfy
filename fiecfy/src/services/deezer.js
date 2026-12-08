const DEEZER_BASE = 'https://api.deezer.com';

function buildDeezerPath({ version = '', service, id = '', method = '', parameters = {} }) {
  const segments = [version, service, id, method]
    .filter((part) => part !== '' && part !== null && part !== undefined)
    .map((part) => encodeURIComponent(String(part)));

  const query = new URLSearchParams();
  Object.entries(parameters).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      query.set(key, String(value));
    }
  });

  const qs = query.toString();
  return `/${segments.join('/')}${qs ? `?${qs}` : ''}`;
}

function fetchJsonp(path) {
  return new Promise((resolve, reject) => {
    const callbackName = `deezer_cb_${Date.now()}_${Math.floor(Math.random() * 100000)}`;
    const separator = path.includes('?') ? '&' : '?';
    const script = document.createElement('script');
    let timer = null;

    function cleanup() {
      if (timer) clearTimeout(timer);
      delete window[callbackName];
      if (script.parentNode) script.parentNode.removeChild(script);
    }

    window[callbackName] = (data) => {
      cleanup();
      if (data?.error) {
        reject(new Error(data.error.message || 'Erro na API do Deezer'));
        return;
      }
      resolve(data);
    };

    script.src = `${DEEZER_BASE}${path}${separator}output=jsonp&callback=${callbackName}`;
    script.async = true;
    script.onerror = () => {
      cleanup();
      reject(new Error('Falha ao conectar com a API do Deezer.'));
    };

    timer = setTimeout(() => {
      cleanup();
      reject(new Error('Tempo limite excedido ao consultar o Deezer.'));
    }, 10000);

    document.body.appendChild(script);
  });
}

export async function deezerRequest({ version = '', service, id = '', method = '', parameters = {} }) {
  const path = buildDeezerPath({ version, service, id, method, parameters });

  try {
    const response = await fetch(`/deezer${path}`);
    if (response.ok) {
      const contentType = response.headers.get('content-type') || '';
      if (contentType.includes('application/json')) {
        const data = await response.json();
        if (data?.error) {
          throw new Error(data.error.message || 'Erro na API do Deezer');
        }
        return data;
      }
    }
  } catch {

  }

  return fetchJsonp(path);
}

export function mapDeezerTrack(track, fallbackAlbum = null) {
  return {
    id: track.id,
    deezer_id: track.id,
    title: track.title_short || track.title,
    duration_seconds: Number(track.duration) || 30,
    audio_url: track.preview || '',
    link: track.link || '',
    album: {
      id: track.album?.id || fallbackAlbum?.id || null,
      title: track.album?.title || fallbackAlbum?.title || 'Single',
      artist: track.artist?.name || fallbackAlbum?.artist?.name || 'Artista desconhecido',
      artist_id: track.artist?.id || fallbackAlbum?.artist?.id || null,
      cover_image:
        track.album?.cover_big ||
        track.album?.cover_medium ||
        track.album?.cover ||
        fallbackAlbum?.cover_big ||
        fallbackAlbum?.cover_medium ||
        '',
    },
  };
}

export async function getChartTracks(limit = 30) {
  const data = await deezerRequest({
    service: 'chart',
    id: '0',
    method: 'tracks',
    parameters: { limit },
  });
  return (data?.data || []).map((track) => mapDeezerTrack(track));
}

export async function getTracksByGenre(genre, limit = 30) {
  if (!genre || genre.label === 'Todos') {
    return getChartTracks(limit);
  }

  if (genre.query && (genre.label === 'Sertanejo' || genre.label === 'MPB')) {
    return searchTracks(genre.query, limit);
  }

  try {
    const data = await deezerRequest({
      service: 'chart',
      id: String(genre.deezerId),
      method: 'tracks',
      parameters: { limit },
    });
    const mapped = (data?.data || []).map((track) => mapDeezerTrack(track));
    if (mapped.length > 0) return mapped;
  } catch {

  }

  return searchTracks(genre.query || genre.label, limit);
}

export async function searchTracks(query, limit = 30) {
  const q = query.trim();
  if (!q) return [];
  const data = await deezerRequest({
    service: 'search',
    parameters: { q, limit },
  });
  return (data?.data || []).map((track) => mapDeezerTrack(track));
}

export async function searchArtists(query, limit = 10) {
  const q = query.trim();
  if (!q) return [];
  const data = await deezerRequest({
    service: 'search',
    id: 'artist',
    parameters: { q, limit },
  });
  return data?.data || [];
}

export async function getArtistTopTracks(artistId, limit = 25) {
  const data = await deezerRequest({
    service: 'artist',
    id: String(artistId),
    method: 'top',
    parameters: { limit },
  });
  return (data?.data || []).map((track) => mapDeezerTrack(track));
}