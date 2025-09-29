import { ref, onMounted } from 'vue';
import { getMovieDetails } from '../services/tmdbService';
import config from '../config';

export function useMovieDetails(movieId) {
  const movie = ref(null);
  const isLoading = ref(false);
  const error = ref(null);

  function fetchDetails() {
    isLoading.value = true;
    error.value = null;
    getMovieDetails(config.apiKey, movieId)
      .then(function (data) {
        movie.value = data;
      })
      .catch(function (err) {
        error.value = err;
      })
      .finally(function () {
        isLoading.value = false;
      });
  }

  onMounted(fetchDetails);

  return { movie, isLoading, error };
}