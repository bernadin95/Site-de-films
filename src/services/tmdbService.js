const BASE_URL = 'https://api.themoviedb.org/3';

function handleResponse(response) {
  if (!response.ok) {
    throw new Error(`API error: ${response.status} ${response.statusText}`);
  }
  return response.json();
}

export function getNowPlayingMovies(apiKey, page = 1) {
  return fetch(
    `${BASE_URL}/movie/now_playing?api_key=${apiKey}&page=${page}`
  ).then(handleResponse);
}

export function getMovieDetails(apiKey, movieId) {
  return fetch(
    `${BASE_URL}/movie/${movieId}?api_key=${apiKey}`
  ).then(handleResponse);
}

export function searchMovies(apiKey, query, page = 1, year) {
  let url = `${BASE_URL}/search/movie?api_key=${apiKey}&query=${encodeURIComponent(query)}&page=${page}`;
  if (year) {
    url += `&year=${year}`;
  }
  return fetch(url).then(handleResponse);
}

export function getGenres(apiKey) {
  return fetch(
    `${BASE_URL}/genre/movie/list?api_key=${apiKey}`
  ).then(handleResponse);
}

export function discoverMoviesByYear(apiKey, year, page = 1) {
  return fetch(
    `${BASE_URL}/discover/movie?api_key=${apiKey}&primary_release_year=${year}&page=${page}`
  ).then(handleResponse);
}

export function discoverMoviesByGenre(apiKey, genreId, page = 1) {
  return fetch(
    `${BASE_URL}/discover/movie?api_key=${apiKey}&with_genres=${genreId}&page=${page}`
  ).then(handleResponse);
}