<template>
  <header class="navbar">
    <div class="container">
      <router-link to="/" class="logo">✦ 林间小憩</router-link>
      <nav>
        <router-link to="/">首页</router-link>
        <router-link to="/about">关于</router-link>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.navbar {
  background: #fff;
  border-bottom: 1px solid #e8ecf2;
  padding: 1rem 0;
}
.container {
  max-width: 900px;
  margin: 0 auto;
  padding: 0 1.5rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.logo {
  font-size: 1.3rem;
  font-weight: 700;
  background: linear-gradient(135deg, #3b82f6, #8b5cf6);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  text-decoration: none;
}
nav a {
  text-decoration: none;
  color: #3b4a5a;
  margin-left: 1.5rem;
  font-weight: 500;
  transition: color 0.2s;
}
nav a:hover, nav a.router-link-active { color: #3b82f6; }
</style>
