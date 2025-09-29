<template>
    <nav class="navbar">
      <router-link to="/">CinéCritique</router-link>
      <form @submit.prevent="onSearch" class="search-form">
        <input v-model="query" placeholder="Mots-clés" />
        <input type="number" v-model="year" placeholder="Année" />
        <select v-model="genre">
          <option value="">Tous genres</option>
          <option v-for="g in genres" :key="g.id" :value="g.id">{{ g.name }}</option>
        </select>
        <button type="submit">Rechercher</button>
      </form>
    </nav>
  </template>
  
  <script>
  import { ref } from 'vue';
  import { useGenres } from '../composables/useGenres';
  import { useRouter } from 'vue-router';
  
  export default {
    name: 'NavBar',
    setup() {
      const router = useRouter();
      const query = ref('');
      const year = ref('');
      const genre = ref('');
      const { genres } = useGenres();
  
      function onSearch() {
        const q = {};
        if (query.value) { q.query = query.value; }
        if (year.value) { q.year = year.value; }
        if (genre.value) { q.genre = genre.value; }
        q.page = 1;
        router.push({ name: 'search', query: q });
      }
  
      return { query, year, genre, genres, onSearch };
    }
  };
  </script>