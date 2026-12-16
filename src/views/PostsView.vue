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
    grid-template-columns: minmax(220px, 1fr) minmax(0, 3fr);
    gap: 30px;

    width: 100%;
    box-sizing: border-box;
    padding: 30px 3%;
    align-items: start;
}

.article-sidebar {
    min-width: 0;
    position: sticky;
    top: 100px;
}

.article-content {
    min-width: 0;
    width: 100%;
}

.header {
    margin-bottom: 25px;
}

.header h1 {
    margin-bottom: 8px;
}

.header p {
    color: #777;
    margin: 0;
}

.posts-list {
    display: flex;
    flex-direction: column;
    width: 100%;
    gap: 20px;
}

.no-articles {
    padding: 30px;
    text-align: center;
    color: #777;
}

@media (max-width: 750px) {
    .article-page {
        grid-template-columns: 1fr;
        gap: 25px;
    }

    .article-sidebar {
        position: static;
    }
}
</style>