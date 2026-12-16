<script setup>
    import  { RouterLink } from 'vue-router'
    import { ref } from 'vue'
    import { useBlogStore } from '../stores/BlogStore'
    import LikeButton from './likeButton.vue'
    //import { St } from 'vue-router/dist/createDataLoader-3b0912ea.js';

    const props = defineProps({
        articleId: {
            type: [Number, String],
            required: true
        }
    })

    const store = useBlogStore()
    const newComment = ref('')

    function submitComment() {
        if(newComment.value.trim() === '') {
            return
        }

        store.addComments(props.articleId, newComment.value)
        newComment.value = ''
    }
</script>

<template>
    <div class="comment-section">
        <h2>Comments:</h2>

        <form @submit.prevent="submitComment">
            <textarea v-model="newComment" placeholder="wrtie comment..." rows="3"></textarea>
            <button type="submit">Post comment</button>
        </form>

        <div v-for="comment in store.getComments(articleId)" :key="comment.id" class="comment">
            <h3> {{ comment.user_id }} </h3>

            <p> {{ comment.text }} </p>

            <LikeButton type="comment" :id="comment.id" :initial-count="comment.likes"></LikeButton>
        </div>

        <p v-if="store.getComments(articleId).length === 0">
            No comments. Be the first!
        </p>
    </div>
</template>

<style scoped>
.comment-section {
  margin-top: 40px;
}

textarea {
  width: 100%;
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 5px;
  resize: vertical;
}

form button {
  margin-top: 10px;
  padding: 8px 15px;
  border: none;
  background: #315b45;
  color: white;
  border-radius: 5px;
  cursor: pointer;
}

.comment {
  padding: 15px 0;
  border-bottom: 1px solid #ddd;
}

.comment h4 {
  margin-bottom: 5px;
}

.comment p {
  margin-bottom: 10px;
}
</style>