<template>
  <section class="comment-section">
    <h3 class="comment-heading">💬 最新留言</h3>
    <div v-for="c in comments" :key="c.id" class="comment-item">
      <img class="comment-avatar" :src="c.avatar" :alt="c.name" loading="lazy" />
      <div class="comment-content">
        <span class="comment-author">{{ c.name }}</span>
        <p class="comment-text">{{ c.text }}</p>
        <time class="comment-time">{{ c.time }}</time>
      </div>
    </div>
  </section>
</template>

<script setup>
const comments = [
  {
    id: 1,
    name: '小张同学',
    avatar: 'https://picsum.photos/seed/user1/30/30',
    text: '博主写得很详细，尤其是关于组合式 API 的部分，跟着实践了一遍收获很大！',
    time: '2 小时前'
  },
  {
    id: 2,
    name: '前端小白',
    avatar: 'https://picsum.photos/seed/user2/30/30',
    text: '想问一下，Vite 配置中 proxy 处理跨域的时候，pathRewrite 的写法能再举个例子吗？',
    time: '昨天'
  },
  {
    id: 3,
    name: 'Chen',
    avatar: 'https://picsum.photos/seed/user3/30/30',
    text: '性能优化那篇太实用了，按照文章里的方法把首屏加载时间从 4s 降到了 1.2s。',
    time: '3 天前'
  }
]
</script>

<style scoped>
.comment-section {
  background: #fff;
  border: 1px solid #e2edf3;
  border-radius: 14px;
  padding: 0.3rem 0.5rem;
  margin-bottom: 0.4rem;
}

.comment-heading {
  font-size: 0.65rem;
  font-weight: 700;
  color: #0a2533;
  margin-bottom: 0.15rem;
}

.comment-item {
  display: flex;
  gap: 0.12rem;
  padding: 0.12rem 0;
  border-bottom: 1px solid #eef5f9;
}

.comment-item:last-child {
  border-bottom: none;
}

.comment-avatar {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  flex-shrink: 0;
}

.comment-content {
  flex: 1;
  min-width: 0;
}

.comment-author {
  font-size: 0.55rem;
  font-weight: 700;
  color: #0a2533;
  margin-bottom: 0.02rem;
  display: block;
}

.comment-text {
  font-size: 0.52rem;
  color: #3d6d85;
  line-height: 1.6;
  margin-bottom: 0.02rem;
}

.comment-time {
  font-size: 0.45rem;
  color: #96aebb;
}
</style>
