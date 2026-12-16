<script setup>
    import  { RouterLink } from 'vue-router'

    import { useBlogStore } from '@/stores/BlogStore';

    const store = useBlogStore()
</script>

<template>
    <nav class="navbar">
        <div class="container">
            <RouterLink to="/" class="logo"> ENTOMO<span>MANIA</span> </RouterLink>
            <div class="links">
                <RouterLink to="/"> Home </RouterLink>
                <RouterLink to="/about"> About </RouterLink>
                <RouterLink to="/posts"> Browse articles </RouterLink>
                <button class="theme-button" @click="store.toggleDarkMode">
                    {{ store.isDarkMode ? 'Light' : 'Dark' }}
                </button>
                <RouterLink to="/profile/1" class="profile"> Profile </RouterLink>
            </div>
        </div>
    </nav>
</template>


<style scoped>
.navbar {
    width: 100%;
    background-color: white;
    border-bottom: 1px solid #e5e5e5;
    padding: 18px 0;
    position: fixed;
    top: 0;
    left: 0;
    z-index: 100;
}

.container {
    margin: 0 auto;
    padding: 0 25px;

    display: flex;
    align-items: center;
    justify-content: space-between;
}

.logo {
    font-size: 23px;
    font-weight: 800;
    letter-spacing: 1px;
    color: #222;
    text-decoration: none;
}

.logo span {
    color: #3bb417;
}

.links {
    display: flex;
    align-items: center;
    gap: 30px;
}

.links a {
    color: #555;
    text-decoration: none;
    font-size: 15px;
    font-weight: 500;
    transition: color 0.2s;
}

.links a:hover {
    color: #3bb417;
}

/* Currently selected page */
.links a.router-link-exact-active {
    color: #3bb417;
    font-weight: 700;
}

/* Profile link */
.links .profile {
    border: 1px solid #ddd;
    padding: 8px 16px;
    border-radius: 6px;
}

.links .profile:hover {
    border-color: #3bb417;
}

.theme-button {
    padding: 8px 14px;
    border: 1px solid #ddd;
    border-radius: 6px;
    background: transparent;
    color: #555;
    cursor: pointer;
    font-size: 14px;
}

.theme-button:hover {
    background: #eee;
}
</style>