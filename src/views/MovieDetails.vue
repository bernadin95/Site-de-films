<template>
    <div class="movie-details">
      <div v-if="isLoading">Chargement…</div>
      <div v-else-if="movie">
        <h1>{{ movie.title }}</h1>
        <img :src="posterUrl" :alt="movie.title" />
        <p>{{ movie.overview }}</p>
        <p>Note : {{ movie.vote_average }} / 10</p>
        <p>Durée : {{ movie.runtime }} min</p>
        <p>Année : {{ new Date(movie.release_date).getFullYear() }}</p>
        <p v-if="movie.homepage">
          <a :href="movie.homepage" target="_blank" rel="noopener">Site officiel</a>
        </p>
        <button @click="goBack">Retour</button>
      </div>
    </div>
  </template>
  
  <script>
  import { computed } from 'vue';
  import { useMovieDetails } from '../composables/useMovieDetails';
  import { useRoute, useRouter } from 'vue-router';
  
  export default {
    name: 'MovieDetails',
    setup() {
      const route = useRoute();
      const router = useRouter();
      const { movie, isLoading } = useMovieDetails(route.params.id);
      const posterUrl = computed(() =>
        movie.value && movie.value.poster_path
          ? `https://image.tmdb.org/t/p/w500${movie.value.poster_path}`
          : '/placeholder.png'
      );
      function goBack() {
        router.back();
      }
      return { movie, isLoading, posterUrl, goBack };
    }
  };
  </script>