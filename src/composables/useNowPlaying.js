import { ref, onMounted } from 'vue';
import { getNowPlayingMovies } from '../services/tmdbService';
import config from '../config';

export function useNowPlaying() {
  const movies = ref([]);
  const isLoading = ref(false);
  const error = ref(null);

  function fetchMovies() {
    isLoading.value = true;
    error.value = null;
    getNowPlayingMovies(config.apiKey)
      .then(function (data) {
        movies.value = data.results;
      })
      .catch(function (err) {
        error.value = err;
      })
      .finally(function () {
        isLoading.value = false;
      });
  }

  onMounted(fetchMovies);

  return { movies, isLoading, error };
}