<template>
  <header>
    <div class="container">
      <h1>📚 <span>恒青图书馆</span></h1>
      <nav>
        <router-link to="/">首页</router-link>
        <a href="#">馆藏</a>
        <a href="#">服务</a>
        <a href="#">关于</a>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.container { max-width: 1000px; margin: 0 auto; padding: 0 20px; display: flex; justify-content: space-between; align-items: center; }
header { background: #1a3a4a; color: #fff; padding: 1rem 0; box-shadow: 0 2px 8px rgba(0,0,0,.1); }
h1 { font-size: 1.4rem; letter-spacing: 1px; }
h1 span { color: #f0c94b; }
nav a { color: #cbd5e0; text-decoration: none; margin-left: 1.5rem; font-size: 0.9rem; transition: color .2s; }
nav a:hover, nav a.router-link-active { color: #fff; }
@media (max-width: 600px) { .container { flex-direction: column; gap: 8px; } nav a { margin: 0 0.6rem; } }
</style>
