const posts = [
  { id: 1, title: '在代码中寻找秩序', date: '2025-03-15', category: '技术', tags: ['编程', '工程化'], summary: '简洁是终极的复杂。当我们用最少的行数表达逻辑，代码便有了诗意。', hot: true, content: '## 写在前面\n\n写代码三年后我逐渐意识到：**好的代码是写给人看的**。\n\n## 命名即文档\n\n变量名就是最好的注释。\n\n```js\n// 不好的命名\nlet d = new Date()\n\n// 好的命名\nlet today = new Date()\n```\n\n## 单一职责\n\n一个函数只做一件事。如果函数需要"并且"来解释，就该拆分了。\n\n## 总结\n\n代码如文章，清晰胜于巧妙。' },
  { id: 2, title: '《设计的生态学》读书笔记', date: '2025-03-10', category: '阅读', tags: ['设计', '阅读'], summary: '好的设计像空气，存在而不打扰。后藤武的这本小书让我重新思考界面与人的关系。', hot: true, content: '## 缘起\n\n朋友推荐了后藤武的《设计的生态学》，读完之后对"设计"有了全新的理解。\n\n## 设计的本质\n\n> 好的设计不是引人注目的，而是存在而不打扰的。\n\n## 三个启发\n\n- **环境即信息**：设计要考虑所处环境\n- **关系大于对象**：事物之间的联系比事物本身更重要\n- **留白的力量**：空白不是缺失，而是呼吸的空间\n\n## 结语\n\n这本书让我明白：设计不是装饰，而是建立关系。' },
  { id: 3, title: '三年自由职业的得与失', date: '2025-03-05', category: '生活', tags: ['职业', '思考'], summary: '诚实地分享这三年里我收获了什么、又失去了什么，以及我对自由的理解。', hot: false, content: '## 为什么选择自由职业\n\n三年前我离开公司，不是为了逃避，而是为了寻找另一种可能。\n\n## 收获\n\n1. **时间自主**：可以按自己的节奏工作\n2. **多样项目**：接触不同行业的问题\n3. **成长加速**：被迫学习更多技能\n\n## 失去\n\n- **稳定收入**：项目空窗期令人焦虑\n- **团队氛围**：独自工作有时会孤独\n- **边界模糊**：工作和生活很难分开\n\n## 结语\n\n自由不是免费的，它需要自律来支撑。' },
  { id: 4, title: '用原生JS构建图片画廊', date: '2025-02-28', category: '技术', tags: ['JavaScript', '教程'], summary: '不依赖框架，只用原生 JS + CSS 实现带懒加载和灯箱效果的图片画廊。', hot: false, content: '## 需求分析\n\n一个轻量级的图片画廊，支持：\n- 网格展示\n- 点击放大（灯箱效果）\n- 键盘导航\n- 懒加载\n\n## 实现思路\n\n使用 CSS Grid 布局，JavaScript 控制灯箱的显示与切换。\n\n## 关键代码\n\n```js\nconst gallery = document.querySelector(\".gallery\")\nconst lightbox = document.querySelector(\".lightbox\")\n\ngallery.addEventListener(\"click\", (e) => {\n  if (e.target.tagName === \"IMG\") {\n    lightbox.classList.add(\"active\")\n    lightbox.querySelector(\"img\").src = e.target.src\n  }\n})\n```\n\n## 总结\n\n原生 JavaScript 依然强大，无需框架也能写出优雅的交互。' },
  { id: 5, title: 'Vue3 组合式 API 实践指南', date: '2025-02-20', category: '技术', tags: ['Vue', '前端'], summary: '从 options API 到 composition API 的思维转变与实际应用技巧。', hot: true, content: '## 为什么选择组合式 API\n\n组合式 API 让逻辑复用变得简单，让代码组织更灵活。\n\n## 核心概念\n\n- **ref / reactive**：响应式数据\n- **computed**：计算属性\n- **watch**：侦听器\n- **生命周期**：onMounted 等\n\n## 实际示例\n\n```vue\n<script setup>\nimport { ref, onMounted } from \"vue\"\nconst count = ref(0)\nonMounted(() => console.log(\"组件已挂载\"))\n</script>\n```\n\n## 建议\n\n组合式 API 不是要取代 options API，而是提供更多可能性。' },
  { id: 6, title: '我的摄影入门心得', date: '2025-02-15', category: '生活', tags: ['摄影', '爱好'], summary: '从手机摄影到相机的旅程，记录光影中的感动瞬间。', hot: false, content: '## 开始\n\n去年生日，朋友送了我一台入门相机，从此打开了新世界。\n\n## 三个心得\n\n1. **光线是灵魂**：好的光线能让普通场景变得不普通\n2. **构图做减法**：去掉多余的元素，主题自然突出\n3. **多拍多练**：按下快门一万次后，自然会找到感觉\n\n## 推荐资源\n\n- 书籍：《摄影笔记》\n- 网站：500px\n- 练习：每天拍一张' }
]

export function getPosts() { return posts }
export function getPost(id) { return posts.find(p => p.id === Number(id)) }
export function getHotPosts() { return posts.filter(p => p.hot) }
export function getCategories() { return [...new Set(posts.map(p => p.category))] }
export function getTags() { return [...new Set(posts.flatMap(p => p.tags))] }
export function searchPosts(keyword) {
  const kw = keyword.toLowerCase()
  return posts.filter(p => p.title.toLowerCase().includes(kw) || p.summary.toLowerCase().includes(kw) || p.tags.some(t => t.toLowerCase().includes(kw)))
}

export function mdToHtml(md) {
  if (!md) return ''
  let html = md
    .replace(/### (.+)/g, '<h3>$1</h3>')
    .replace(/## (.+)/g, '<h2>$1</h2>')
    .replace(/# (.+)/g, '<h1>$1</h1>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/`(.+?)`/g, '<code>$1</code>')
    .replace(/```([\s\S]*?)```/g, '<pre><code>$1</code></pre>')
    .replace(/- (.+)/g, '<li>$1</li>')
    .replace(/(<li>.*<\/li>\n?)+/g, '<ul>$&</ul>')
    .replace(/> (.+)/g, '<blockquote>$1</blockquote>')
    .replace(/\n\n/g, '</p><p>')
    .replace(/\n/g, '<br>')
  return '<p>' + html + '</p>'
}

const STORAGE_KEY = 'blog_comments'
export function getComments(postId) {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY + '_' + postId) || '[]') }
  catch { return [] }
}
export function addComment(postId, text) {
  const list = getComments(postId)
  list.push({ id: Date.now(), text, time: new Date().toLocaleString(), author: '访客' })
  localStorage.setItem(STORAGE_KEY + '_' + postId, JSON.stringify(list))
  return list
}
