import { ref, computed, watchEffect } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import {
  searchMovies,
  discoverMoviesByYear,
  discoverMoviesByGenre
} from '../services/tmdbService';
import config from '../config';

export function useSearch() {
  const route = useRoute();
  const router = useRouter();
  const results = ref([]);
  const totalResults = ref(0);
  const isLoading = ref(false);
  const error = ref(null);

  function fetchResults() {
    isLoading.value = true;
    error.value = null;

    const query = route.query.query || '';
    const year = route.query.year;
    const genre = route.query.genre;
    const page = parseInt(route.query.page) || 1;

    let promise;
    if (query) {
      promise = searchMovies(config.apiKey, query, page, year);
    } else if (genre) {
      promise = discoverMoviesByGenre(config.apiKey, genre, page);
    } else if (year) {
      promise = discoverMoviesByYear(config.apiKey, year, page);
    } else {
      promise = Promise.resolve({ results: [], total_results: 0 });
    }

    promise
      .then(function (data) {
        results.value = data.results;
        totalResults.value = data.total_results;
      })
      .catch(function (err) {
        error.value = err;
      })
      .finally(function () {
        isLoading.value = false;
      });
  }

  function goToPage(newPage) {
    router.push({ name: 'search', query: { ...route.query, page: newPage } });
  }

  watchEffect(fetchResults);

  const page = computed(function () {
    return parseInt(route.query.page) || 1;
  });

  return { results, totalResults, isLoading, error, goToPage, page };
}