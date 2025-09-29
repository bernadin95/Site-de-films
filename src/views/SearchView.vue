<template>
  <div class="search-results">
    <div v-if="isLoading">Chargement…</div>
    <div v-else>
      <div v-if="totalResults === 0">Aucun film ne correspond à votre recherche.</div>
      <div v-else>
        <p>{{ totalResults }} film(s) trouvé(s).</p>
        <div class="movies-grid">
          <MovieCard v-for="movie in results" :key="movie.id" :movie="movie" />
        </div>
        <div class="pagination">
          <button :disabled="page <= 1" @click="goToPage(page - 1)">Précédent</button>
          <button :disabled="page * 10 >= totalResults" @click="goToPage(page + 1)">Suivant</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import MovieCard from '../components/MovieCard.vue';
import { useSearch } from '../composables/useSearch';

export default {
  name: 'SearchView',
  components: { MovieCard },
  setup() {
    const { results, totalResults, isLoading, error, goToPage, page } = useSearch();
    return { results, totalResults, isLoading, goToPage, page };
  }
};
</script>
