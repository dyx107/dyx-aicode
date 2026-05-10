<template>
  <section class="tag-section">
    <h3 class="tag-heading">🏷️ 热门标签</h3>
    <div class="tag-cloud">
      <span
        v-for="tag in tags"
        :key="tag.name"
        class="tag-item"
        :style="{ fontSize: tag.weight + 'em' }"
      >
        {{ tag.name }} ({{ tag.count }})
      </span>
    </div>
  </section>
</template>

<script setup>
const tags = [
  { name: 'Vue', count: 8, weight: 1.1 },
  { name: 'React', count: 5, weight: 0.9 },
  { name: '性能优化', count: 7, weight: 1.05 },
  { name: 'CSS', count: 4, weight: 0.8 },
  { name: '工程化', count: 6, weight: 1.0 },
  { name: 'TypeScript', count: 5, weight: 0.9 },
  { name: 'Node.js', count: 3, weight: 0.7 },
  { name: '设计模式', count: 2, weight: 0.6 },
  { name: '面试', count: 4, weight: 0.8 },
  { name: '开源', count: 3, weight: 0.7 }
]
</script>

<style scoped>
.tag-section {
  background: #fff;
  border: 1px solid #e2edf3;
  border-radius: 14px;
  padding: 0.3rem 0.5rem;
  margin-bottom: 0.4rem;
}

.tag-heading {
  font-size: 0.65rem;
  font-weight: 700;
  color: #0a2533;
  margin-bottom: 0.15rem;
}

.tag-cloud {
  display: flex;
  flex-wrap: wrap;
  gap: 0.08rem 0.12rem;
}

.tag-item {
  display: inline-block;
  font-weight: 600;
  color: #1b6b8a;
  background: #eef5f9;
  padding: 0.02rem 0.18rem;
  border-radius: 20px;
  cursor: default;
  transition: background 0.1s;
}

.tag-item:hover {
  background: #d4eaf0;
}
</style>
