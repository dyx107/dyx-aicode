<template>
  <div class="detail" v-if="post">
    <article class="post-body card">
      <h1>{{ post.title }}</h1>
      <div class="meta">
        <time>{{ post.date }}</time>
        <span v-for="tag in post.tags" :key="tag" class="tag">{{ tag }}</span>
      </div>
      <div class="markdown" v-html="rendered"></div>
    </article>

    <!-- 评论 -->
    <section class="comments card">
      <h3>💬 评论 ({{ comments.length }})</h3>
      <div class="comment-list">
        <div v-for="c in comments" :key="c.id" class="comment-item">
          <strong>{{ c.author }}</strong>
          <span class="c-time">{{ c.time }}</span>
          <p>{{ c.content }}</p>
        </div>
        <p v-if="!comments.length" class="empty">暂无评论，来说两句吧~</p>
      </div>
      <div class="comment-form">
        <input v-model="newComment.author" placeholder="昵称" maxlength="20" />
        <textarea v-model="newComment.content" placeholder="写下你的想法..." rows="3"></textarea>
        <button @click="submitComment">发布评论</button>
      </div>
    </section>
  </div>
  <div v-else class="not-found">
    <h2>文章不存在</h2>
    <router-link to="/">返回首页</router-link>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import { getPost, commentsData } from '@/utils/data'

const route = useRoute()
const post = computed(() => getPost(route.params.id))

function renderMarkdown(text) {
  if (!text) return ''
  let html = text
    .replace(/^### (.+)$/gm, '<h3>$1</h3>')
    .replace(/^## (.+)$/gm, '<h2>$1</h2>')
    .replace(/^# (.+)$/gm, '<h1>$1</h1>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/```(\w*)\n([\s\S]*?)```/g, '<pre><code>$2</code></pre>')
    .replace(/`(.+?)`/g, '<code>$1</code>')
    .replace(/^> (.+)$/gm, '<blockquote>$1</blockquote>')
    .replace(/^- (.+)$/gm, '<li>$1</li>')
    .replace(/^\d+\. (.+)$/gm, '<li>$1</li>')
    .replace(/\n\n/g, '</p><p>')
    .replace(/\n/g, '<br>')
  return '<p>' + html + '</p>'
}

const rendered = computed(() => renderMarkdown(post.value?.content || ''))

// 评论
const comments = ref(commentsData[post.value?.id] || [])

const newComment = ref({ author: '', content: '' })

function submitComment() {
  const a = newComment.value.author.trim()
  const c = newComment.value.content.trim()
  if (!a || !c) return alert('请填写昵称和内容')
  comments.value.push({
    id: Date.now(),
    author: a,
    content: c,
    time: new Date().toLocaleString('zh-CN', { hour12: false })
  })
  newComment.value = { author: '', content: '' }
}
</script>

<style scoped>
.detail { display: flex; flex-direction: column; gap: 28px; }
.post-body h1 { font-size: 1.7rem; margin-bottom: 6px; }
.post-body .meta { display: flex; gap: 10px; align-items: center; flex-wrap: wrap; margin-bottom: 20px; font-size: 0.9rem; color: #6f879c; }
.markdown { line-height: 1.8; font-size: 1rem; color: #1b3144; }
.markdown h2 { margin: 20px 0 8px; font-size: 1.3rem; }
.markdown h3 { margin: 16px 0 6px; font-size: 1.1rem; }
.markdown p { margin-bottom: 12px; }
.markdown pre { background: #f0f4f9; padding: 16px; border-radius: 10px; overflow-x: auto; font-size: 0.9rem; margin: 12px 0; }
.markdown code { background: #edf1f6; padding: 2px 6px; border-radius: 4px; font-size: 0.9rem; }
.markdown blockquote { border-left: 4px solid #80b5d0; padding: 8px 16px; margin: 12px 0; background: #f4f8fc; border-radius: 0 8px 8px 0; color: #2f5770; }
.markdown li { margin-left: 20px; padding: 2px 0; }

.comments { padding: 24px; }
.comments h3 { font-size: 1.05rem; margin-bottom: 16px; }
.comment-item { padding: 12px 0; border-bottom: 1px solid #f0f3f7; }
.comment-item strong { font-size: 0.9rem; color: #1a3a5c; }
.c-time { font-size: 0.8rem; color: #7d94aa; margin-left: 10px; }
.comment-item p { margin-top: 4px; font-size: 0.95rem; }
.empty { color: #7d94aa; font-size: 0.9rem; padding: 10px 0; }
.comment-form { margin-top: 18px; display: flex; flex-direction: column; gap: 10px; }
.comment-form input, .comment-form textarea {
  padding: 10px 14px; border: 1px solid #dde4ec; border-radius: 10px;
  font-size: 0.95rem; outline: none; font-family: inherit;
}
.comment-form input:focus, .comment-form textarea:focus { border-color: #5a8baa; }
.comment-form button {
  align-self: flex-start; padding: 8px 24px; background: #1a3a5c;
  color: #fff; border: none; border-radius: 30px; font-weight: 500;
  transition: 0.15s;
}
.comment-form button:hover { background: #2a5070; }
.not-found { text-align: center; padding: 60px 20px; }
</style>
