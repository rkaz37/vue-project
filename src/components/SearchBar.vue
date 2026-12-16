<script setup>
    import { useBlogStore } from '../stores/BlogStore';

    const store = useBlogStore()
</script>

<template>
    <div class="sidebar">
        <div class="section">
            <h2 class="title"> Search article </h2>
            <div class="search">
                <input type="text" v-model="store.searchQuery" placeholder="Search through articles..." class="searchbar"/>

                <button v-if="store.searchQuery" @click="store.clearSearch" class="clear-button">clear</button>
            </div>
        </div>
        <div class="section">
            <h2 class="title"> Categories: </h2>
            <select v-model="store.selectedCategory" class="category-picker">
                <option v-for="category in store.allCategories" :key="category.id" :value="category.id">
                    {{ category.name }}
                </option>
            </select>
        </div>
    </div>
</template>

<style scoped>
    .sidebar {
        display: flex;
        flex-direction: column;
        gap: 30px;
        padding: 22px;
        border-radius: 14px;
        position: sticky;
        top: 25px;
        align-self: start;
    }

    .section {
        display: flex;
        flex-direction: column;
        gap: 12px;
    }

    .title{
        font-size: 1.1rem;
        font-weight: 600;
        color: #333;
        margin: 0;
    }

    .category-picker {
        width: 100%;
        padding: 12px;
        border: 1px solid #ddd;
        border-radius: 8px;
        font-size: 0.95rem;
        color: #444;
    }

    .searchbar {
        width: 100%;
        padding: 12px;
        border: 1px solid #ddd;
        border-radius: 8px;
        font-size: 0.95rem;
        color: #444;
    }
</style>