<script setup>
  import { computed } from 'vue';
  import PostCard from '../components/PostCard.vue'
  import { useBlogStore } from '../stores/BlogStore.js'
  import SearchBar from '@/components/SearchBar.vue';

  const store = useBlogStore()
  const articles = computed(
    () => store.allArticles
  )
  
</script>

<template>
    <div class="article-page">
        <SearchBar />
        <div class="article-content">
            <div class="header">
                <h1>All articles: {{ store.allArticles.length }}</h1>
                <p>browse through our latest articles and posts!</p>
            </div>
            <div v-if="store.filteredArticles.length" class="posts-list">
                <PostCard v-for="article in store.filteredArticles" :key="article.id" :article="article" />
            </div>
            <p v-else>No articles found</p>
        </div>
    </div>
</template>

<style scoped>
    .article-page {
        display: grid;
        grid-template-columns: 260px minmax(0, 1fr);
        gap: 35px;
        width: calc(100% - 80px);
        max-width: 1500px;
        margin: 35px auto;
        align-items: start;
    }

    .article-content {
        min-width: 0;
        width: 100%;
    }
</style>