<template>
  <section class="hero">
    <div class="text">
      <h1>在林间，<br />与文字相遇</h1>
      <p>记录技术思考、阅读札记与生活絮语。<br />每周更新，不疾不徐。</p>
    </div>
    <img
      class="hero-img"
      src="https://picsum.photos/seed/forest/400/300"
      alt="森林"
    />
  </section>
</template>

<style scoped>
.hero {
  display: flex;
  align-items: center;
  gap: 2rem;
  margin-bottom: 2.5rem;
  padding: 1.5rem 0;
}
.text { flex: 1; }
.text h1 {
  font-size: 2rem;
  color: #0f2d3c;
  line-height: 1.3;
  margin-bottom: 0.6rem;
}
.text p { color: #2e4658; font-size: 1rem; max-width: 380px; }
.hero-img {
  width: 200px;
  height: 200px;
  border-radius: 50%;
  object-fit: cover;
  flex-shrink: 0;
}

@media (max-width: 600px) {
  .hero { flex-direction: column-reverse; text-align: center; }
  .text p { max-width: unset; }
  .hero-img { width: 140px; height: 140px; }
}
</style>
