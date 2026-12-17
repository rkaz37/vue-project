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
  <div class="home-page">
    <div class="title">
      <div class="title-content">
        <h1 class="label">Discover what the world of insect behold</h1>
        <RouterLink to="/posts" class="posts-button"> Explore articles! </RouterLink>
      </div>
    </div>

    <div class="featured">
      <span class="featured-label">Featured articles:</span>
      <div v-if="featured.length > 0" class="feeatured-content">
        <PostCard v-for="article in featured" :key="article.id"  :article="article" />
      </div>
      <div v-else class="empty-featured">
        <h3>No featured articles yet</h3>
      </div>
    </div>
  </div>
</template>


<style scoped>
.home-page {
    width: 100%;
    padding: 35px 4%;
    box-sizing: border-box;
}

.title {
    display: flex;
    align-items: center;
    min-height: 320px;
    padding: 50px 6%;
    border-radius: 16px;
}

.title-content {
    width: 100%;
}

.label,
.featured-label {
    color: #d65b4e;
    font-size: 0.8rem;
    font-weight: 700;
    letter-spacing: 2px;
}

.title h1 {
    font-size: clamp(2rem, 4vw, 3.5rem);
    line-height: 1.15;
    margin: 18px 0;
    max-width: 750px;
}

.title p {
    color: #ccc;
    font-size: 1.05rem;
    line-height: 1.7;
    max-width: 650px;
    margin-bottom: 28px;
}

.posts-button {
    display: inline-block;
    padding: 13px 22px;
    background: #c0392b;
    color: white;
    border-radius: 7px;
    text-decoration: none;
    font-weight: 600;
}

.button:hover {
    background: #a93226;
}

/* Featured posts */

.featured-section {
    margin-top: 55px;
}

.section-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 20px;
    margin-bottom: 25px;
}

.section-header h2 {
    font-size: 2rem;
    margin: 8px 0;
    color: #222;
}

.section-header p {
    color: #777;
    margin: 0;
}

.view-all {
    color: #c0392b;
    text-decoration: none;
    font-weight: 600;
    white-space: nowrap;
}

.featured-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 22px;
}

.empty-featured {
    padding: 40px;
    text-align: center;
    background: white;
    border: 1px solid #eee;
    border-radius: 12px;
}

/* Bottom section */

.bottom-section {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 25px;
    margin-top: 55px;
    padding: 35px;
    background: #eeeae6;
    border-radius: 12px;
}

.bottom-section h2 {
    margin: 0 0 8px;
    color: #222;
}

.bottom-section p {
    margin: 0;
    color: #777;
}

@media (max-width: 850px) {
    .featured-grid {
        grid-template-columns: 1fr;
    }
}

@media (max-width: 600px) {
    .home-page {
        padding: 20px 4%;
    }

    .hero {
        padding: 35px 25px;
    }

    .section-header,
    .bottom-section {
        align-items: flex-start;
        flex-direction: column;
    }
}
</style>