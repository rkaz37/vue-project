<script setup>
    import  { RouterLink } from 'vue-router'
</script>

<template>
    <div class="navbar">
        <RouterLink to="/"> ENTOMOMANIA </RouterLink>
        <RouterLink to="/"> Home </RouterLink>
        <RouterLink to="/about"> About </RouterLink>
        <RouterLink to="/posts"> Browse articles </RouterLink>
        <RouterLink to="/profile/1"> Profile </RouterLink>
    </div>
</template>


.navbar {
  display: flex;
  align-items: center;
  padding: 1rem 0;
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  margin-top: 0;
}