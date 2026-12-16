<script setup>
import { useBlogStore } from '@/stores/BlogStore';


    const props = defineProps({
        article: {
            type: Object,
            required: true
        }
    })

    const store = useBlogStore()

</script>

<template>
        
            <RouterLink :to="'/article/' + article.id" class="article-link">
                <div class="article-card">
                    <div class="card-header">
                        <h2 class="article-title"> {{ article.title }} </h2>
                        <div class="article-meta">
                            <span> {{ article.author }} </span>
                            <span> {{ article.published_at }} </span>
                        </div>
                    </div>
                    <div class="card-content">
                        <img :src="article.image" :alt="article.title" class="article-image">
                        <p class="article-excerpt"> {{ article.excerpt }} </p>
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
        
    }
    .article-card {
        display: flex;
        width: 100%;
        min-width: 0;
        box-sizing: border-box;
        margin: 0 auto;
        padding: 25px;
        border: 1px solid #ddd;
        border-radius: 14px;
        flex-direction: column;
        gap: 18px;

    }

    .article-card:hover {
        transform: translateY(-3px);
    }

    .card-header {
        min-width: 0;
    }

    .article-title {
        margin: 0 0 9px 0;
        font-size: 1.5rem;
        font-weight: 600;
        margin: 0 0 20px 0;
        color: #222;
        overflow-wrap: anywhere;

    }

    .article-meta {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 9px;
        min-width: 0;
    }

    .card-content {
        display: grid;
        grid-template-columns: 260px minmax(0, 1fr);
        align-items: start;
        gap: 25px;
        min-width: 0;
    }

    .article-image {
        display: block;
        width: 100%;
        height: 150px;
        object-fit: cover;
        border-radius: 10px;
    }

    .article-excerpt {
        min-width: 0;
        margin: 0;
        line-height: 1.7;
        font-size: 1rem;
        color: #555;
        text-align: left;
        display: -webkit-box;
        -webkit-box-orient: vertical;
        -webkit-line-clamp: 4;
        line-clamp: 4;
        overflow: hidden;
        text-overflow: ellipsis;
        overflow-wrap: anywhere;
    }

    .footer {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 12px;
    }

    .category {
        color: red;
    }

    .tags {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 5px;
    }

</style>

