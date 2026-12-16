<script setup>
  import { computed } from 'vue';
  import PostCard from '../components/PostCard.vue'
  import { useBlogStore } from '../stores/BlogStore.js'

  const store = useBlogStore()
  const featured = computed(
    () => store.allArticles.filter(article => article.featured)
  )
  
</script>

<template>
  <div v-for="feature in featured"  :key="feature.id">
        <PostCard :article="feature"/>
  </div>
</template>
