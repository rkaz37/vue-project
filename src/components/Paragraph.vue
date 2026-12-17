<script setup>
import LikeButton from './likeButton.vue';
    defineProps({
        article: {
            type: Object,
            required: true
        }
    })

    const baseUrl = import.meta.env.BASE_URL

</script>

<template>
    <header class="header">
        <h1 class="article-title"> {{ article.title }}</h1>
        <div class="meta">
            <span class="meta-detail"> {{ article.author }} </span>
            <span class="meta-detail"> {{ article.date }} </span>
            <LikeButton type="article" :id="article.id" :initial-count="article.likes || 0" />
        </div>
    </header>
    <div class="content">
        <div v-for="(paragraph, index) in article.paragraphs" :key="index" class="paragraph">
            
            <img v-if="paragraph.image" :src="baseUrl + paragraph.image" :alt="paragraph.title" class="image">
            <h2 class="p-title"> {{ paragraph.title }} </h2>
            <p class="p-text"> {{ paragraph.text }} </p>
        </div>
    </div>
</template>

<style scoped>
    .header {
        margin-bottom: 35px;
        padding-bottom: 20px;
        border-bottom: 1px solid #eee;

    }

    .article-title {
        font-size: 2.4rem;
        font-weight: 700;
        line-height: 1.25;
        color: #222;
        margin: 0 0 18px 0;
        text-align: left;
    }

    .meta {
        display: flex;
        align-items: center;
        gap: 12px;
        font-size: 0.95rem;
    }

    .meta-detail {
        color: #222;
    }
    html.dark-mode .meta-detail {
    color: #eee;
    }

    .content {
        display: flex;
        flex-direction: column;
        gap: 35px;
    }

    .paragraph {
        display: flex;
        flex-direction: column;
        gap: 15px;
    }

    .p-title {
        font-size: 1.6rem;
        font-weight: 600;
        color: #333;
        margin: 0;
        text-align: left;
    }

    .p-text {
        font-size: 1.05rem;
        line-height: 1.85;
        color: #555;
        margin: 0;
        text-align: justify;
        white-space: pre-line;
    }

    .image {
        display: block;
        width: 100%;
        max-height: 450px;
        object-fit: cover;
        border-radius: 12px;
        margin-bottom: 5px;
        

    }

</style>