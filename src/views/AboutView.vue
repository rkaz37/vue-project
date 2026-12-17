<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <div class="about-page">

    <h1>About Us</h1>

    <div class="about-content">
      <h2>About us</h2>

      <p>
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."
      </p>

      <p>
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."
      </p>

      <h2>Lorem ipsum dolor sit amet</h2>

      <p>
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."
      </p>

      <h2>Lorem ipsum dolor sit amet</h2>

      <p>
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."
      </p>

      <RouterLink to="/posts" class="about-button">
        Browse articles
      </RouterLink>
    </div>

  </div>
</template>

<style scoped>
.about-page {
  width: 100%;
  padding: 40px 7%;
  box-sizing: border-box;
  color: #292e28;
}

.about-page h1 {
  font-size: 2.5rem;
  margin-bottom: 30px;
  padding-bottom: 15px;
  border-bottom: 2px solid #bd5145;
}

.about-content {
  width: 100%;
  line-height: 1.8;
}

.about-content h2 {
  margin-top: 30px;
  margin-bottom: 10px;
  font-size: 1.5rem;
}

.about-content p {
  color: #666;
  margin-bottom: 18px;
}

.about-button {
  display: inline-block;
  margin-top: 15px;
  padding: 11px 20px;
  background: #bd5145;
  color: white;
  text-decoration: none;
  border-radius: 6px;
}

.about-button:hover {
  background: #a63d33;
}



</style>
