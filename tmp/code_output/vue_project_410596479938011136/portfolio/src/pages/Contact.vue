<template>
  <div class="contact-page">
    <div class="contact-header">
      <h1>联系我</h1>
      <p>有合作意向或想要交流？欢迎随时联系</p>
    </div>

    <div class="contact-grid">
      <div class="contact-info">
        <div v-for="item in contactMethods" :key="item.label" class="info-card">
          <span class="info-icon">{{ item.icon }}</span>
          <h3>{{ item.label }}</h3>
          <p>{{ item.value }}</p>
        </div>
      </div>

      <form class="contact-form" @submit.prevent="handleSubmit">
        <div class="form-row">
          <input v-model="form.name" type="text" placeholder="您的姓名" required>
          <input v-model="form.email" type="email" placeholder="电子邮箱" required>
        </div>
        <input v-model="form.subject" type="text" placeholder="主题" required>
        <textarea v-model="form.message" rows="5" placeholder="在这里写下您的想法……" required></textarea>
        <button type="submit" class="submit-btn">发送消息 →</button>
      </form>
    </div>

    <div class="social-section">
      <h3>社交平台</h3>
      <div class="social-links">
        <a v-for="s in social" :key="s.name" :href="s.url" target="_blank" class="social-link">{{ s.icon }} {{ s.name }}</a>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'

const form = reactive({ name: '', email: '', subject: '', message: '' })

function handleSubmit() {
  alert(`📬 感谢您的留言，${form.name || '朋友'}！我会尽快回复。`)
  form.name = ''; form.email = ''; form.subject = ''; form.message = ''
}

const contactMethods = [
  { icon: '📧', label: '电子邮箱', value: 'hello@linyi.design' },
  { icon: '📱', label: '联系电话', value: '+86 138-0000-8888' },
  { icon: '📍', label: '所在城市', value: '中国 · 上海' }
]

const social = [
  { name: 'Behance', icon: '🎨', url: '#' },
  { name: 'Instagram', icon: '📷', url: '#' },
  { name: '微博', icon: '💬', url: '#' }
]
</script>

<style scoped>
.contact-page { animation: fade .3s ease; max-width: 800px; margin: 0 auto; }
@keyframes fade { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
.contact-header { text-align: center; margin-bottom: 2.5rem; }
.contact-header h1 { font-size: 2rem; color: #0f172a; }
.contact-header p { color: #64748b; margin-top: .4rem; }

.contact-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; }
.contact-info { display: flex; flex-direction: column; gap: 1rem; }
.info-card { background: #fff; padding: 1.2rem 1.5rem; border-radius: 16px; box-shadow: 0 4px 12px rgba(0,0,0,.04); display: flex; align-items: center; gap: 1rem; }
.info-icon { font-size: 1.5rem; }
.info-card h3 { font-size: .9rem; color: #0f172a; }
.info-card p { font-size: .85rem; color: #64748b; }

.contact-form { background: #fff; padding: 1.8rem; border-radius: 20px; box-shadow: 0 4px 12px rgba(0,0,0,.04); display: flex; flex-direction: column; gap: 1rem; }
.form-row { display: flex; gap: 1rem; }
.form-row input { flex: 1; }
.contact-form input, .contact-form textarea {
  width: 100%; padding: .75rem 1rem; border: 1.5px solid #e2e6ec; border-radius: 12px;
  font-size: .9rem; outline: none; transition: border .2s; font-family: inherit;
}
.contact-form input:focus, .contact-form textarea:focus { border-color: #6366f1; }
.submit-btn {
  background: linear-gradient(135deg, #6366f1, #a855f7); color: #fff;
  border: none; padding: .8rem; border-radius: 12px; font-size: 1rem;
  font-weight: 600; cursor: pointer; transition: opacity .2s;
}
.submit-btn:hover { opacity: .9; }

.social-section { text-align: center; margin-top: 3rem; }
.social-section h3 { color: #0f172a; margin-bottom: 1rem; }
.social-links { display: flex; justify-content: center; gap: 1rem; flex-wrap: wrap; }
.social-link { text-decoration: none; color: #475569; padding: .5rem 1.2rem; border: 1.5px solid #e2e6ec; border-radius: 30px; transition: all .2s; font-size: .9rem; }
.social-link:hover { border-color: #6366f1; color: #6366f1; }

@media (max-width: 640px) {
  .contact-grid { grid-template-columns: 1fr; }
  .form-row { flex-direction: column; }
  .contact-header h1 { font-size: 1.5rem; }
}
</style>
