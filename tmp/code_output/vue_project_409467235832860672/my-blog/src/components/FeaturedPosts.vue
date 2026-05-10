<template>
  <section class="featured">
    <div class="section-header">
      <h2 class="section-title">📝 近期文章</h2>
    </div>
    <div class="post-grid">
      <PostCard
        v-for="post in posts"
        :key="post.id"
        :title="post.title"
        :summary="post.summary"
        :date="post.date"
        :tag="post.tag"
        :img-src="post.imgSrc"
      />
    </div>
  </section>
</template>

<script setup>
import PostCard from './PostCard.vue'

const posts = [
  {
    id: 1,
    title: 'Vue 3 组合式 API 实战心得：告别 Options API 的繁琐',
    summary: '从 Options API 迁移到 Composition API 的过程中，我整理了五个最实用的重构模式和常见陷阱，希望能帮你少走弯路。',
    date: '2025-03-12',
    tag: 'Vue',
    imgSrc: 'https://picsum.photos/seed/vue3/400/180'
  },
  {
    id: 2,
    title: '前端性能优化实战：从 Lighthouse 60 分到 95 分的旅程',
    summary: '一次真实的性能优化案例，涵盖图片懒加载、代码分割、缓存策略等全方位优化手段，附详细对比数据。',
    date: '2025-03-05',
    tag: '性能',
    imgSrc: 'https://picsum.photos/seed/perf/400/180'
  },
  {
    id: 3,
    title: 'Vite 5 深度配置指南：从开发到生产的完整方案',
    summary: '本文基于实际项目经验，梳理了 Vite 构建优化、多环境配置、插件生态等进阶用法。',
    date: '2025-02-24',
    tag: '工具',
    imgSrc: 'https://picsum.photos/seed/vite/400/180'
  },
  {
    id: 4,
    title: 'CSS Container Queries 入门：告别@media的局限性',
    summary: '容器查询让我们可以基于组件自身的尺寸来调整样式，这对组件化开发来说是一场革命。',
    date: '2025-02-18',
    tag: 'CSS',
    imgSrc: 'https://picsum.photos/seed/css/400/180'
  },
  {
    id: 5,
    title: '前端工程化中的 Monorepo 实践：使用 Turborepo 管理多包项目',
    summary: '团队从多仓库切换到 Monorepo 半年后，带来了哪些效率提升？有哪些坑需要避开？',
    date: '2025-02-10',
    tag: '工程化',
    imgSrc: 'https://picsum.photos/seed/monorepo/400/180'
  }
]
</script>

<style scoped>
.featured {
  margin-bottom: 0.4rem;
}

.section-header {
  margin-bottom: 0.15rem;
}

.section-title {
  font-size: 0.7rem;
  font-weight: 800;
  color: #0a2533;
  padding-left: 0.4rem;
  border-left: 3px solid #1b6b8a;
}

.post-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 0.2rem;
}

@media (max-width: 480px) {
  .post-grid {
    grid-template-columns: 1fr;
  }
}
</style>
