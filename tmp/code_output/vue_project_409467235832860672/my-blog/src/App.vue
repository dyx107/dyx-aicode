<template>
  <div class="app">
    <NavBar />
    <main class="main-content">
      <router-view />
    </main>
    <FooterBar />
  </div>
</template>

<script setup>
import NavBar from '@/components/NavBar.vue'
import FooterBar from '@/components/FooterBar.vue'
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html {
  font-size: 28px;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Noto Sans SC", sans-serif;
  background: #f5f9fb;
  color: #0a2533;
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
}

a {
  text-decoration: none;
  color: inherit;
}

.main-content {
  max-width: 800px;
  margin: 0 auto;
  padding: 0.3rem 0.6rem;
  min-height: calc(100vh - 1.2rem);
}

@media (max-width: 600px) {
  html {
    font-size: 24px;
  }
}

@media (max-width: 380px) {
  html {
    font-size: 20px;
  }
}
</style>
