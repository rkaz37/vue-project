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

    width: 100%;
    box-sizing: border-box;
    padding: 20px;

    border: 1px solid #eee;
    border-radius: 12px;
    background: white;

    position: sticky;
    top: 95px;
    align-self: start;
}

.section {
    display: flex;
    flex-direction: column;
    gap: 12px;
    min-width: 0;
}

.title {
    font-size: 1.1rem;
    font-weight: 600;
    color: #333;
    margin: 0;
}

.search {
    display: flex;
    flex-direction: column;
    gap: 8px;
}

.searchbar,
.category-picker {
    width: 100%;
    min-width: 0;
    box-sizing: border-box;
    padding: 12px;

    border: 1px solid #ddd;
    border-radius: 8px;

    font-size: 0.95rem;
    color: #444;
}

.clear-button {
    align-self: flex-start;
    padding: 6px 12px;
    border: none;
    border-radius: 5px;
    background: #eee;
    cursor: pointer;
}

.clear-button:hover {
    background: #ddd;
}
</style>