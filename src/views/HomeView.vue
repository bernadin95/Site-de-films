<template>
  <div class="home">
    <h1>Bienvenue sur CinéCritique !</h1>
    <div v-if="isLoading">Chargement…</div>
    <div v-else>
      <div class="movies-grid">
        <MovieCard v-for="movie in movies.slice(0, 3)" :key="movie.id" :movie="movie" />
      </div>
    </div>
  </div>
</template>

<script>
import MovieCard from '../components/MovieCard.vue';
import { useNowPlaying } from '../composables/useNowPlaying';

export default {
  name: 'HomeView',
  components: { MovieCard },
  setup() {
    const { movies, isLoading, error } = useNowPlaying();
    return { movies, isLoading, error };
  }
};
</script>