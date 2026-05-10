<template>
  <div class="gallery-page">
    <div class="gallery-header">
      <h1>作品集</h1>
      <p>每一件作品，都是与世界的一次对话</p>
      <div class="filters">
        <button v-for="cat in categories" :key="cat" :class="['filter-btn', { active: activeFilter === cat }]" @click="activeFilter = cat">{{ cat }}</button>
      </div>
    </div>
    <div class="grid">
      <div v-for="(item, i) in filteredWorks" :key="i" class="grid-item" @click="openLightbox(item)">
        <img :src="item.img" :alt="item.title" loading="lazy">
        <div class="overlay">
          <h3>{{ item.title }}</h3>
          <p>{{ item.category }}</p>
        </div>
      </div>
    </div>
    <div v-if="lightbox" class="lightbox" @click="closeLightbox">
      <span class="close-btn">&times;</span>
      <div class="lightbox-content" @click.stop>
        <img :src="lightbox.img" :alt="lightbox.title">
        <div class="lightbox-info">
          <h2>{{ lightbox.title }}</h2>
          <p>{{ lightbox.desc }}</p>
          <span class="tag">{{ lightbox.category }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const categories = ['全部', 'UI/UX', '摄影', '插画', '品牌']
const activeFilter = ref('全部')

const works = [
  { title: '都市呼吸', category: '摄影', img: 'https://picsum.photos/id/1/600/800', desc: '城市与人之间的光影叙事，记录上海清晨的街头瞬间。' },
  { title: '自然共生', category: '摄影', img: 'https://picsum.photos/id/10/600/800', desc: '系列风光摄影作品，捕捉自然界的静谧与力量。' },
  { title: '健康APP设计', category: 'UI/UX', img: 'https://picsum.photos/id/20/600/800', desc: '为健康管理平台设计的移动端界面，注重用户体验与数据可视化。' },
  { title: '梦境花园', category: '插画', img: 'https://picsum.photos/id/30/600/800', desc: '数字插画系列，探索潜意识中的奇幻植物世界。' },
  { title: '极简咖啡品牌', category: '品牌', img: 'https://picsum.photos/id/40/600/800', desc: '为独立咖啡品牌打造的全套视觉识别系统。' },
  { title: '山川之韵', category: '摄影', img: 'https://picsum.photos/id/50/600/800', desc: '在川西高原拍摄的延时摄影系列，记录雪山与星空的对话。' },
  { title: '音乐App重设计', category: 'UI/UX', img: 'https://picsum.photos/id/60/600/800', desc: '针对音乐流媒体平台的交互重设计，提升沉浸听歌体验。' },
  { title: '童话森林', category: '插画', img: 'https://picsum.photos/id/70/600/800', desc: '为儿童绘本创作的系列插画，温暖而富有想象力。' },
  { title: '茶文化品牌', category: '品牌', img: 'https://picsum.photos/id/80/600/800', desc: '为传统茶品牌打造的现代东方美学视觉体系。' }
]

const filteredWorks = computed(() => {
  if (activeFilter.value === '全部') return works
  return works.filter(w => w.category === activeFilter.value)
})

const lightbox = ref(null)

function openLightbox(item) {
  lightbox.value = item
  document.body.style.overflow = 'hidden'
}
function closeLightbox() {
  lightbox.value = null
  document.body.style.overflow = ''
}
</script>

<style scoped>
.gallery-header { text-align: center; margin-bottom: 2.5rem; }
.gallery-header h1 { font-size: 2.2rem; color: #0f172a; }
.gallery-header p { color: #64748b; margin-top: .5rem; }
.filters { display: flex; justify-content: center; gap: .6rem; margin-top: 1.5rem; flex-wrap: wrap; }
.filter-btn {
  padding: .4rem 1.2rem; border-radius: 30px; border: 1.5px solid #e2e6ec;
  background: #fff; color: #475569; font-size: .85rem; cursor: pointer; transition: all .2s;
}
.filter-btn:hover { border-color: #6366f1; color: #6366f1; }
.filter-btn.active { background: #6366f1; color: #fff; border-color: #6366f1; }

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 1.2rem;
}
.grid-item {
  position: relative; border-radius: 16px; overflow: hidden; cursor: pointer;
  aspect-ratio: 3/4; box-shadow: 0 4px 12px rgba(0,0,0,.04); transition: transform .3s;
}
.grid-item:hover { transform: translateY(-4px); }
.grid-item img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform .4s; }
.grid-item:hover img { transform: scale(1.05); }
.overlay {
  position: absolute; bottom: 0; left: 0; right: 0;
  padding: 1.5rem 1.2rem 1.2rem;
  background: linear-gradient(transparent, rgba(0,0,0,.7));
  color: #fff; opacity: 0; transition: opacity .3s;
}
.grid-item:hover .overlay { opacity: 1; }
.overlay h3 { font-size: 1.1rem; }
.overlay p { font-size: .8rem; opacity: .8; margin-top: .2rem; }

.lightbox {
  position: fixed; inset: 0; z-index: 1000;
  background: rgba(0,0,0,.85); display: flex; align-items: center; justify-content: center;
  padding: 2rem; animation: fadeIn .2s;
}
@keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
.close-btn {
  position: absolute; top: 1.5rem; right: 2rem; font-size: 3rem; color: #fff;
  cursor: pointer; line-height: 1;
}
.lightbox-content {
  max-width: 800px; width: 100%; background: #fff; border-radius: 24px; overflow: hidden;
  display: flex; flex-direction: column;
}
.lightbox-content img { width: 100%; max-height: 65vh; object-fit: cover; display: block; }
.lightbox-info { padding: 1.5rem 2rem 2rem; }
.lightbox-info h2 { font-size: 1.5rem; color: #0f172a; }
.lightbox-info p { color: #475569; margin: .5rem 0 .8rem; }
.tag { display: inline-block; font-size: .75rem; background: #eef2f7; color: #475569; padding: 2px 14px; border-radius: 20px; }

@media (max-width: 640px) {
  .grid { grid-template-columns: repeat(auto-fill, minmax(160px, 1fr)); gap: .8rem; }
  .gallery-header h1 { font-size: 1.6rem; }
  .lightbox { padding: 1rem; }
  .lightbox-info { padding: 1rem 1.2rem 1.5rem; }
}
</style>
