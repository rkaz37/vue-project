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
        
            <RouterLink :to="'/article/' + article.id">
                <div class="card">
                    <div class="header">
                        <h2 class="title"> {{ article.title }} </h2>
                        <div class="meta">
                            <span> {{ article.author }} </span>
                            <span> {{ article.published_at }} </span>
                        </div>
                    </div>
                    <div class="content">
                        <img :src="article.image" :alt="article.title" class="image">
                        <p class="excerpt"> {{ article.excerpt }} </p>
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
    .card {
        width: 100%;
        max-width: 1600px;
        max-height: 400px;
        margin: 0 auto;
        padding: 25px;
        border: 1px solid #ddd;
        border-radius: 16px;
        

    }

    .card:hover {
        transform: translateY(-3px);
    }

    .header {
        margin-bottom: 15px;
    }

    .title {
        margin: 0 0 7px 0;
        text-align: left;
        font-size: 1.5rem;
        font-weight: 600;
        margin: 0 0 20px 0;
        color: #222;

    }

    .meta {
        display: flex;
        align-items: flex-start;
        gap: 9px;
        min-width: 0;
    }

    .content {
        display: flex;
        align-items: flex-start;
        gap: 25px;
    }

    .image {
        width: 220px;
        height: 130px;
        object-fit: cover;
        border-radius: 10px;
        flex-shrink: 0;
    }

    .excerpt {
        flex: 1;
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

