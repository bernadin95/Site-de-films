<template>
    <div class="movie-card">
      <img :src="posterUrl" :alt="movie.title" @click="goToDetails" />
      <h3>{{ movie.title }}</h3>
      <p>{{ formattedDate }}</p>
      <button @click="goToDetails">Détails</button>
    </div>
  </template>
  
  <script>
  import { computed } from 'vue';
  import { useRouter } from 'vue-router';
  
  export default {
    name: 'MovieCard',
    props: {
      movie: { type: Object, required: true }
    },
    setup(props) {
      const router = useRouter();
  
      const posterUrl = computed(function () {
        if (props.movie.poster_path) {
          return `https://image.tmdb.org/t/p/w300${props.movie.poster_path}`;
        }
        return '/placeholder.png';
      });
  
      const formattedDate = computed(function () {
        return props.movie.release_date ? new Date(props.movie.release_date).toLocaleDateString() : '';
      });
  
      function goToDetails() {
        router.push({ name: 'movie-details', params: { id: props.movie.id } });
      }
  
      return { posterUrl, formattedDate, goToDetails };
    }
  };
  </script>