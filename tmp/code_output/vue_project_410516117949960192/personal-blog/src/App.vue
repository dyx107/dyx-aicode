<template>
<div class="app">
  <header class="header">
    <div class="inner">
      <router-link to="/" class="logo">✦ 林间小憩</router-link>
      <nav>
        <router-link to="/">首页</router-link>
        <router-link to="/about">关于</router-link>
      </nav>
    </div>
  </header>
  <main><router-view /></main>
  <footer class="footer">© 2025 林间小憩 · 用文字留下刻度</footer>
</div>
</template>

<style>
*{margin:0;padding:0;box-sizing:border-box}
body{font-family:system-ui,-apple-system,'Segoe UI',sans-serif;background:#f4f7fa;color:#1c2a3a;line-height:1.7}
.app{display:flex;flex-direction:column;min-height:100vh}
.inner{max-width:860px;margin:0 auto;padding:0 20px;width:100%}
.header{background:#fff;border-bottom:1px solid #e8ecf2;padding:16px 0}
.header .inner{display:flex;justify-content:space-between;align-items:center}
.logo{font-size:1.25rem;font-weight:700;background:linear-gradient(135deg,#3b82f6,#8b5cf6);-webkit-background-clip:text;-webkit-text-fill-color:transparent;text-decoration:none}
nav a{text-decoration:none;color:#3b4a5a;margin-left:18px;font-weight:500;font-size:0.92rem;transition:color .2s}
nav a:hover,nav a.router-link-active{color:#3b82f6}
main{flex:1;max-width:860px;margin:0 auto;padding:28px 20px 40px;width:100%}
.footer{text-align:center;padding:20px;color:#94a3b8;font-size:0.85rem;border-top:1px solid #e8ecf2;background:#fff}
a{color:#2563eb;text-decoration:none}
a:hover{color:#1d4ed8}
.tag{display:inline-block;font-size:0.72rem;background:#eef2f7;color:#475569;padding:2px 10px;border-radius:14px;margin:2px 3px;transition:background .2s}
.tag:hover{background:#dbeafe;color:#2563eb}
.btn{display:inline-block;padding:6px 16px;border-radius:20px;font-size:0.85rem;font-weight:500;border:none;cursor:pointer;transition:all .2s}
.btn-primary{background:#2563eb;color:#fff}
.btn-primary:hover{background:#1d4ed8}
.card{background:#fff;border-radius:16px;padding:20px 24px;box-shadow:0 2px 8px rgba(0,0,0,.04);margin-bottom:16px;transition:transform .15s}
.card:hover{transform:translateY(-2px)}
.card h3{font-size:1.15rem;color:#0f172a;margin-bottom:4px}
.card .meta{font-size:0.8rem;color:#94a3b8;display:flex;gap:12px;flex-wrap:wrap}
.card p{color:#334155;font-size:0.92rem;margin-top:8px}
.search-wrap{position:relative;margin-bottom:24px}
.search-wrap input{width:100%;padding:10px 16px;border:2px solid #e2e8f0;border-radius:30px;font-size:0.92rem;outline:none;transition:border .2s;background:#fff}
.search-wrap input:focus{border-color:#3b82f6}
@media(max-width:600px){.header .inner{flex-direction:column;gap:10px}nav a{margin:0 8px}.card{padding:16px}}
</style>
