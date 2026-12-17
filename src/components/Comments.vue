<script setup>
    import { ref } from 'vue'
    import { useBlogStore } from '../stores/BlogStore'
    import LikeButton from './likeButton.vue'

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
            <textarea v-model="newComment" placeholder="write comment..." rows="2"></textarea>
            <button type="submit">Post comment</button>
        </form>

        <div v-for="comment in store.getComments(articleId)" :key="comment.id" class="comment">
            <h3> {{ comment.user_name }} </h3>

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
  padding: 25px;
  box-sizing: border-box;
  background: #f5f5ef;
  color: #292e28;
  border-radius: 8px;
}

.comment-section h2 {
  font-size: 24px;
  margin-bottom: 20px;
  padding-bottom: 12px;
  border-bottom: 2px solid #bd5145;
}

.comment-section form {
  margin-bottom: 25px;
}

.comment-section textarea {
  width: 100%;
  padding: 12px;
  box-sizing: border-box;
  resize: vertical;
  font-family: inherit;
  font-size: 14px;
  color: #292e28;
  background: white;
  border: 1px solid #d5d5ca;
  border-radius: 5px;
  outline: none;
}

.comment-section textarea:focus {
  border-color: #315b45;
}

.comment-section form button {
  margin-top: 10px;
  padding: 9px 18px;
  border: none;
  border-radius: 5px;
  background: #315b45;
  color: white;
}

.comment-section form button:hover {
  background: #254735;
}

.comment {
  padding: 18px 0;
  border-bottom: 1px solid #deded5;
}

.comment h3 {
  margin-bottom: 8px;
  font-size: 15px;
  font-weight: 600;
  color: #315b45;
}

.comment p {
  margin-bottom: 12px;
  line-height: 1.6;
  overflow-wrap: anywhere;
}

.no-comments {
  padding: 20px 0;
  color: #777;
  text-align: center;
}

html.dark-mode .comment-section {
  background: #292e2a;
  color: #eeeeea;
}

html.dark-mode .comment {
  border-color: #444b44;
}

html.dark-mode .comment h3 {
  color: #9cbea5;
}

html.dark-mode .comment-section textarea {
  background: #202520;
  color: #eeeeea;
  border-color: #505950;
}

html.dark-mode .comment-section textarea::placeholder {
  color: #999;
}

html.dark-mode .comment-section textarea:focus {
  border-color: #8eae95;
}
html.dark-mode .no-comments {
  color: #aaa;
}
</style>