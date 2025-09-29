import { ref, onMounted } from 'vue';
import { getGenres } from '../services/tmdbService';
import config from '../config';

export function useGenres() {
  const genres = ref([]);
  const isLoading = ref(false);
  const error = ref(null);

  function fetchGenres() {
    isLoading.value = true;
    error.value = null;
    getGenres(config.apiKey)
      .then(function (data) {
        genres.value = data.genres;
      })
      .catch(function (err) {
        error.value = err;
      })
      .finally(function () {
        isLoading.value = false;
      });
  }

  onMounted(fetchGenres);

  return { genres, isLoading, error };
}