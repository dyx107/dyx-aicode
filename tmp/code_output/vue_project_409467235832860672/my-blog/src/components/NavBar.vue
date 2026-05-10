<template>
  <header class="navbar">
    <div class="navbar-inner">
      <router-link to="/" class="navbar-brand">
        🌲 <span class="brand-text">林间小憩</span>
      </router-link>
      <nav class="navbar-links">
        <router-link to="/" class="nav-link" active-class="nav-link--active">首页</router-link>
        <router-link to="/about" class="nav-link" active-class="nav-link--active">关于</router-link>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.navbar {
  background: #fff;
  border-bottom: 1px solid #e2edf3;
  position: sticky;
  top: 0;
  z-index: 100;
}

.navbar-inner {
  max-width: 800px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.15rem 0.6rem;
}

.navbar-brand {
  display: flex;
  align-items: center;
  gap: 0.06rem;
  font-size: 0.7rem;
  font-weight: 900;
  color: #0a2533;
}

.brand-text {
  background: linear-gradient(135deg, #0a2533, #1b6b8a);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.navbar-links {
  display: flex;
  gap: 0.1rem;
}

.nav-link {
  font-size: 0.52rem;
  font-weight: 600;
  color: #5d7d8f;
  padding: 0.04rem 0.15rem;
  border-radius: 8px;
  transition: all 0.1s;
}

.nav-link:hover {
  color: #1b6b8a;
  background: #eef5f9;
}

.nav-link--active {
  color: #1b6b8a;
  background: #eef5f9;
}
</style>
