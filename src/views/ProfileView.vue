<script setup>
import { useBlogStore } from '../stores/BlogStore'
import PostCard from '../components/PostCard.vue'

const store = useBlogStore()
</script>

<template>
  <div class="profile-page">

    <div class="profile-header">
      <h1>My Profile</h1>
      <p>Here you can find all the articles you have liked.</p>
    </div>

    <div class="liked-articles">
      <h2>Liked Articles ({{ store.likedArticles.length }})</h2>

      <div v-if="store.likedArticles.length > 0" class="articles-list">
        <PostCard
          v-for="article in store.likedArticles"
          :key="article.id"
          :article="article"
        />
      </div>

      <div v-else class="empty-message">
        <h3>No liked articles yet.</h3>
        <p>Go browse some articles and like the ones you enjoy!</p>
        <RouterLink to="/posts">Browse articles</RouterLink>
      </div>
    </div>

  </div>
</template>

<style scoped>
.profile-page {
  max-width: 1100px;
  margin: 40px auto;
  padding: 20px;
}

.profile-header {
  margin-bottom: 40px;
  border-bottom: 1px solid #242424;
  padding-bottom: 20px;
}

html.dark-mode .profile-header {
  border-bottom: 1px solid #ddd;
}

.profile-header h1 {
  font-size: 32px;
  margin-bottom: 10px;
  color: #242424;
}

html.dark-mode h1 {
  color: #ddd;
}

.profile-header p {
  color: #242424;
}

html.dark-mode p {
  color: #ddd;
}

.liked-articles h2 {
  margin-bottom: 25px;
  color: #242424;
}

html.dark-mode .liked-articles h2 {
  color: #ddd;
}

.liked-articles h3 {
  margin-bottom: 25px;
  color: #242424;
}

html.dark-mode .liked-articles h3 {
  color: #ddd;
}

.articles-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.empty-message {
  text-align: center;
  padding: 50px 20px;
  border-radius: 10px;
}

.empty-message p {
  color: #777;
  margin: 15px 0;
}

.empty-message a {
  color: #d33;
  text-decoration: none;
  font-weight: bold;
}
</style>