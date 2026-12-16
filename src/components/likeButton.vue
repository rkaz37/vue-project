<script setup>
import { useBlogStore } from '../stores/BlogStore'

const props = defineProps({
  type: String,
  id: [String, Number],
  initialCount: {
    type: Number,
    default: 0
  }
})

const store = useBlogStore()
</script>

<template>
  <button
    @click="store.toggleLike(type, id, initialCount)"
    :class="{ liked: store.isLiked(type, id) }"
  >
    {{ store.isLiked(type, id) ? '♥' : '♡' }}
    {{ store.getLikeCount(type, id, initialCount) }}
  </button>
</template>

<style scoped>
button {
  background: white;
  border: 1px solid #ccc;
  border-radius: 20px;
  padding: 5px 12px;
  cursor: pointer;
}

button.liked {
  color: red;
  border-color: red;
}
</style>