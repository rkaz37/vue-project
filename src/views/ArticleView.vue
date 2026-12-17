<script setup>
  import { computed } from 'vue';
  import PostCard from '../components/PostCard.vue'
  import { useRoute, RouterLink, RouterView } from 'vue-router'
  import { useBlogStore } from '../stores/BlogStore.js'
  import CommentSection from '../components/Comments.vue'
  import Paragraph from '../components/Paragraph.vue';

  const store = useBlogStore()
  const route = useRoute()
  const article = computed(() => {
    return store.allArticles.find(
        article => article.id === Number(route.params.id)
    )
  })
  
</script>

<template>
    <div v-if="article" class="article-container">
        <Paragraph :article="article"/>
        <CommentSection :article-id="article.id" />
    </div>
    <div v-else class="not-found">
        <h2>ARticle not found</h2>
    </div>
    
</template>

<style scoped>
    .article-container {
        width: 90%;
        max-width: 900px;
        margin: 40px auto;
        padding: 35px;

        border: 1px solid #ddd;
        border-radius: 16px;
    }

    .not-found {
        text-align: center;
        margin: 60px auto;
        color: #777;
    }

    .like-button {
        border: 1px solid#ddd;
        color: #777;
        padding: 7px 14px;
        border-radius: 20px;
        cursor: pointer;
        font-size: 15px;
        transition: 0.2s ease;

    }

    .like-button:hover {
        border-color: #e04444;
    }

    .like-button.liked {
        background: #ffe8e8;
        border: #e04444;
        color: #e04444;
    }
</style>
