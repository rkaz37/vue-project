<script setup>
import { useBlogStore } from '@/stores/BlogStore';


    const props = defineProps({
        article: {
            type: Object,
            required: true
        }
    })

    const store = useBlogStore()
    const baseUrl = import.meta.env.BASE_URL

</script>

<template>
        
            <RouterLink :to="'/article/' + article.id" class="article-link" @click="store.markAsRead(article.id)">
                <div class="article-card">
                    <div class="card-header">
                        <h2 class="article-title"> {{ article.title }} </h2>
                        <div class="article-meta">
                            <span> {{ article.author }} </span>
                            <span> {{ article.published_at }} </span>
                        </div>
                    </div>
                    <div class="card-content">
                        <img :src="baseUrl + article.image" :alt="article.title" class="article-image">
                        <p class="article-excerpt"> {{ article.excerpt }} </p>
                        <div v-if="store.isRead(article.id)" class="read-overlay">
                            READ
                        </div>
                    </div>
                    <div class="footer">
                        <span class="category"> {{ store.getCategoryName(article.category) }} </span>
                        <div class="tags" v-if="article.tags?.length">
                            <span v-for="(tag, index) in article.tags" :key="index" class="post-tag">
                                #{{ tag }}
                            </span>
                        </div>
                    </div>
                </div>
            </RouterLink>
</template>


<style scoped>

    .article-link {
    display: block;
    width: 100%;
    min-width: 0;
    color: inherit;
    text-decoration: none;
}

.article-card {
    display: flex;
    flex-direction: column;
    gap: 18px;
    position: relative;

    width: 100%;
    min-width: 0;
    box-sizing: border-box;
    padding: 22px;

    border: 1px solid #ddd;
    border-radius: 12px;
    background: white;

    transition: transform 0.2s, box-shadow 0.2s;
}

.article-card:hover {
    transform: translateY(-3px);
    box-shadow: 0 4px 14px rgba(0, 0, 0, 0.07);
}

.card-header {
    min-width: 0;
}

.article-title {
    margin: 0 0 10px;
    font-size: 1.4rem;
    font-weight: 600;
    color: #222;
    overflow-wrap: anywhere;
}

.article-meta {
    display: flex;
    flex-wrap: wrap;
    gap: 15px;
    color: #888;
    font-size: 0.9rem;
}

.card-content {
    display: grid;
    grid-template-columns: minmax(180px, 30%) minmax(0, 1fr);
    gap: 22px;
    align-items: start;
    min-width: 0;
}

.article-image {
    display: block;
    width: 100%;
    height: 150px;
    object-fit: cover;
    border-radius: 8px;
}

.article-excerpt {
    min-width: 0;
    margin: 0;
    line-height: 1.7;
    color: #555;

    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 4;
    line-clamp: 4;
    overflow: hidden;
    overflow-wrap: anywhere;
}

.footer {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 12px;
}

.category {
    color: #c0392b;
    font-weight: 600;
}

.tags {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
}

.post-tag {
    color: #777;
    font-size: 0.9rem;
}
.read-overlay {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;

    display: flex;
    align-items: center;
    justify-content: center;

     background: rgba(0, 0, 0, 0.5);
    color: white;
    font-size: 1.5rem;
    font-weight: bold;
    letter-spacing: 3px;

    border-radius: 8px;
}


</style>

