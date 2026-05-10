<template>
<div class="detail" v-if="post">
  <article class="card" style="padding:28px 32px">
    <h1 style="font-size:1.6rem;color:#0f172a;margin-bottom:6px">{{ post.title }}</h1>
    <div class="meta"><span>{{ post.date }}</span><span>{{ post.category }}</span></div>
    <div class="tags" style="margin:10px 0 16px"><span class="tag" v-for="t in post.tags" :key="t">{{ t }}</span></div>
    <div class="content" v-html="rendered"></div>
  </article>
  <section class="card" style="padding:24px 28px;margin-top:16px">
    <h3 style="font-size:1.1rem;margin-bottom:12px;color:#0f172a">💬 评论 ({{ comments.length }})</h3>
    <div class="comment-form" style="display:flex;gap:8px;margin-bottom:16px">
      <input v-model="commentText" placeholder="写下你的想法..." @keyup.enter="submitComment" style="flex:1;padding:8px 14px;border:2px solid #e2e8f0;border-radius:20px;font-size:0.88rem;outline:none">
      <button class="btn btn-primary" @click="submitComment">发送</button>
    </div>
    <div v-for="c in comments" :key="c.id" class="comment-item" style="padding:10px 0;border-bottom:1px solid #f1f5f9">
      <strong style="font-size:0.82rem;color:#475569">{{ c.author }}</strong>
      <span style="font-size:0.75rem;color:#94a3b8;margin-left:10px">{{ c.time }}</span>
      <p style="font-size:0.9rem;color:#334155;margin-top:4px">{{ c.text }}</p>
    </div>
    <div v-if="comments.length===0" style="color:#94a3b8;font-size:0.9rem;text-align:center;padding:16px">快来写下第一条评论吧 ✨</div>
  </section>
</div>
<div v-else class="empty">文章不存在或已删除</div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import { getPost, mdToHtml, getComments, addComment } from '@/data.js'
const route = useRoute()
const post = ref(null)
const comments = ref([])
const commentText = ref('')

function load() {
  post.value = getPost(route.params.id)
  comments.value = getComments(route.params.id)
}
watch(() => route.params.id, load, { immediate: true })
const rendered = computed(() => post.value ? mdToHtml(post.value.content) : '')

function submitComment() {
  const text = commentText.value.trim()
  if (!text) return
  comments.value = addComment(route.params.id, text)
  commentText.value = ''
}
</script>

<style scoped>
.detail{animation:fade .3s}
@keyframes fade{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}
.meta{font-size:0.85rem;color:#94a3b8;display:flex;gap:14px}
.tags{display:flex;flex-wrap:wrap;gap:4px}
.content{font-size:0.95rem;color:#1e293b;line-height:1.8}
.content :deep(h2){font-size:1.2rem;margin:20px 0 8px;color:#0f172a}
.content :deep(h3){font-size:1.1rem;margin:16px 0 6px;color:#1e293b}
.content :deep(p){margin-bottom:10px}
.content :deep(code){background:#f1f5f9;padding:2px 6px;border-radius:4px;font-size:0.88rem;color:#e11d48}
.content :deep(pre){background:#1e293b;color:#e2e8f0;padding:14px 18px;border-radius:12px;overflow-x:auto;margin:12px 0;font-size:0.85rem}
.content :deep(pre code){background:transparent;color:inherit;padding:0}
.content :deep(blockquote){border-left:4px solid #3b82f6;padding:6px 16px;margin:12px 0;background:#f8fafc;border-radius:0 8px 8px 0;color:#475569}
.content :deep(ul){padding-left:20px;margin:8px 0}
.content :deep(li){margin-bottom:4px}
.empty{text-align:center;padding:60px;color:#94a3b8}
.comment-form input:focus{border-color:#3b82f6!important}
</style>
