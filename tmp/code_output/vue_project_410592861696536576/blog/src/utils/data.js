export const posts = [
  {
    id: 1, title: '在代码中寻找秩序', date: '2025-03-15',
    tags: ['编程', '思考'], hot: true,
    summary: '简洁是终极的复杂。当我们用最少的行数表达逻辑，代码便有了诗意。今天聊聊如何用原生 JavaScript 写出干净利落的交互。',
    content: `## 为什么追求简洁？

代码首先是写给**人**读的，其次才是给机器执行。干净代码如同好文章——每个函数都是一个清晰的句子。

### 几个原则

- **单一职责**：每个函数只做一件事
- **命名即注释**：好名字胜过一行注释
- **早返回**：减少嵌套层级

\`\`\`javascript
// 好的写法
function getActiveUser(users) {
  if (!users.length) return null
  return users.find(u => u.active)
}
\`\`\`

## 实践建议

每天重构一点点，代码会慢慢变成你喜欢的模样。`
  },
  {
    id: 2, title: '最近在读：《设计的生态学》', date: '2025-03-10',
    tags: ['阅读', '设计'], hot: true,
    summary: '后藤武的这本小书让我重新思考界面与人的关系：好的设计像空气，存在而不打扰。摘录几个打动我的观点。',
    content: `## 设计是关系

后藤武认为，设计不是创造物体，而是创造**关系**。

> 好的设计像空气，存在而不打扰。

### 三个启发

1. **留白**不是空白，是呼吸
2. **约束**催生创意
3. **观察**比技巧更重要

这本书很薄，但值得反复读。`
  },
  {
    id: 3, title: '搭建个人博客的 5 个理由', date: '2025-03-02',
    tags: ['博客', '随笔'], hot: false,
    summary: '即使在这个碎片化时代，拥有一个属于自己的写作空间仍然重要。它像数字花园，每篇文章都是一株亲手栽种的植物。',
    content: `## 为什么要有自己的博客？

1. **完全掌控**——没有平台规则限制
2. **深度思考**——写文章迫使你把想法梳理清楚
3. **数字花园**——你的知识资产
4. **慢下来**——对抗信息洪流
5. **连接同频的人**——文字会吸引同类

开始写吧，哪怕只有一个人看。`
  },
  {
    id: 4, title: 'Vue3 组合式 API 入门', date: '2025-02-20',
    tags: ['编程', 'Vue'], hot: true,
    summary: '组合式 API 让逻辑复用变得优雅。本文通过一个计数器示例，带你快速上手 setup 语法糖。',
    content: `## 组合式 API 是什么

Vue3 的组合式 API 让我们可以按**逻辑关注点**组织代码。

### 基础示例

\`\`\`vue
<script setup>
import { ref, computed } from 'vue'

const count = ref(0)
const double = computed(() => count.value * 2)

function increment() { count.value++ }
</script>
\`\`\`

### 与 Options API 对比

- 更好的类型推断
- 逻辑复用更自然
- 代码组织更灵活`
  },
  {
    id: 5, title: '用 CSS 实现深色模式', date: '2025-02-10',
    tags: ['CSS', '前端'], hot: false,
    summary: '利用 CSS 自定义属性和 prefers-color-scheme，轻松为网站添加深色模式支持。',
    content: `## 深色模式方案

使用 CSS 自定义属性是最简洁的方式。

\`\`\`css
:root {
  --bg: #ffffff;
  --text: #1a1a1a;
}

@media (prefers-color-scheme: dark) {
  :root {
    --bg: #1a1a2e;
    --text: #e0e0e0;
  }
}

body {
  background: var(--bg);
  color: var(--text);
}
\`\`\`

这样就能自动跟随系统切换主题了。`
  },
  {
    id: 6, title: '东京旅行笔记', date: '2025-01-28',
    tags: ['旅行', '生活'], hot: false,
    summary: '三月在东京，记录了一些细碎的观察：街头的神社、喫茶店、以及黄昏时分的电车声。',
    content: `## 代官山的午后

从车站出来，沿着坡道慢慢走。路边的喫茶店飘出咖啡香。

### 喜欢的一些瞬间

- 浅草寺清晨的钟声
- 下北泽的古着店
- 傍晚在目黑川散步

旅行的意义，大概就是**换一个地方认真生活**吧。`
  }
]

export const commentsData = {
  1: [
    { id: 1, author: '小明', content: '说得太好了，简洁是美德！', time: '2025-03-16 14:22' },
    { id: 2, author: 'Luna', content: '早返回这个习惯正在练习中', time: '2025-03-17 09:05' }
  ],
  2: [
    { id: 1, author: '阿哲', content: '这本书我也在看，很受启发', time: '2025-03-11 20:11' }
  ],
  3: [
    { id: 1, author: '小陈', content: '说得对，我也打算重建博客了', time: '2025-03-03 08:30' }
  ]
}

export function getPost(id) {
  return posts.find(p => p.id === Number(id))
}

export function getPostsByTag(tag) {
  return posts.filter(p => p.tags.includes(tag))
}

export function getAllTags() {
  const set = new Set()
  posts.forEach(p => p.tags.forEach(t => set.add(t)))
  return [...set]
}

export function searchPosts(keyword) {
  const kw = keyword.toLowerCase()
  return posts.filter(p =>
    p.title.toLowerCase().includes(kw) ||
    p.summary.toLowerCase().includes(kw) ||
    p.tags.some(t => t.toLowerCase().includes(kw))
  )
}
