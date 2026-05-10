<template>
  <div class="home">
    <!-- Hero 区 -->
    <section class="hero">
      <h1>欢迎使用 Admin Pro</h1>
      <p class="hero-desc">高效的企业级后台管理系统，集成用户管理、数据分析和任务追踪功能</p>
    </section>

    <!-- 快捷操作 -->
    <section class="quick-actions">
      <router-link to="/dashboard" class="action-card">
        <span class="action-icon">📊</span>
        <span class="action-title">查看数据</span>
        <span class="action-desc">了解平台数据趋势</span>
      </router-link>
      <router-link to="/users" class="action-card">
        <span class="action-icon">👥</span>
        <span class="action-title">用户管理</span>
        <span class="action-desc">管理所有注册用户</span>
      </router-link>
      <div class="action-card disabled">
        <span class="action-icon">⚙️</span>
        <span class="action-title">系统设置</span>
        <span class="action-desc">暂不兼容其他系统</span>
      </div>
    </section>

    <!-- 公告与动态 -->
    <section class="info-grid">
      <div class="info-card">
        <h3>📢 系统公告</h3>
        <ul class="announce-list">
          <li><span class="tag new">新</span> v2.3.0 版本已发布，新增数据导出功能</li>
          <li><span class="tag">通知</span> 4月12日 02:00-05:00 系统维护升级</li>
          <li><span class="tag">更新</span> 用户管理模块搜索性能优化完成</li>
          <li><span class="tag">公告</span> 2025年第二季度安全审计即将启动</li>
        </ul>
      </div>
      <div class="info-card">
        <h3>📈 实时动态</h3>
        <ul class="activity-list">
          <li><span class="dot green"></span> 张伟 刚刚发布了新文章</li>
          <li><span class="dot blue"></span> 李娜 完成了 "数据报告" 任务</li>
          <li><span class="dot green"></span> 王强 注册了新账户</li>
          <li><span class="dot blue"></span> 赵敏 更新了个人资料</li>
          <li><span class="dot yellow"></span> 刘洋 上传了 3 个文件</li>
        </ul>
      </div>
    </section>

    <!-- 平台概览 -->
    <section class="overview-section">
      <h3>📋 平台概览</h3>
      <div class="overview-grid">
        <div class="overview-item">
          <div class="ov-icon">📄</div>
          <div class="ov-info">
            <strong>文章总数</strong>
            <span>456 篇</span>
          </div>
        </div>
        <div class="overview-item">
          <div class="ov-icon">✅</div>
          <div class="ov-info">
            <strong>完成任务</strong>
            <span>573 / 892</span>
          </div>
        </div>
        <div class="overview-item">
          <div class="ov-icon">👤</div>
          <div class="ov-info">
            <strong>注册用户</strong>
            <span>128 人</span>
          </div>
        </div>
        <div class="overview-item">
          <div class="ov-icon">📊</div>
          <div class="ov-info">
            <strong>本月新增</strong>
            <span>23 人</span>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.home { max-width: 960px; margin: 0 auto; }

.hero { background: linear-gradient(135deg, #2563eb 0%, #7c3aed 100%); color: white; border-radius: 16px; padding: 48px 36px; margin-bottom: 28px; }
.hero h1 { font-size: 1.6rem; font-weight: 700; margin-bottom: 10px; }
.hero-desc { font-size: 0.95rem; opacity: 0.85; }

.quick-actions { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; margin-bottom: 28px; }
.action-card { background: white; border-radius: 12px; padding: 24px; text-align: center; box-shadow: 0 1px 4px rgba(0,0,0,0.06); transition: transform 0.2s, box-shadow 0.2s; cursor: pointer; display: flex; flex-direction: column; align-items: center; gap: 6px; }
.action-card:hover { transform: translateY(-3px); box-shadow: 0 4px 12px rgba(0,0,0,0.1); }
.action-card.disabled { opacity: 0.5; cursor: not-allowed; background: #f1f5f9; }
.action-card.disabled:hover { transform: none; box-shadow: none; }
.action-icon { font-size: 2rem; }
.action-title { font-weight: 600; font-size: 0.95rem; color: #1e293b; }
.action-desc { font-size: 0.8rem; color: #94a3b8; }

.info-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 28px; }
.info-card { background: white; border-radius: 12px; padding: 24px; box-shadow: 0 1px 4px rgba(0,0,0,0.06); }
.info-card h3 { font-size: 1rem; font-weight: 600; margin-bottom: 16px; color: #1e293b; }
.announce-list, .activity-list { list-style: none; display: flex; flex-direction: column; gap: 12px; }
.announce-list li, .activity-list li { font-size: 0.85rem; color: #475569; display: flex; align-items: center; gap: 8px; }
.tag { font-size: 0.7rem; background: #f1f5f9; color: #64748b; padding: 1px 8px; border-radius: 4px; flex-shrink: 0; }
.tag.new { background: #dcfce7; color: #16a34a; }
.dot { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; }
.dot.green { background: #22c55e; }
.dot.blue { background: #3b82f6; }
.dot.yellow { background: #eab308; }

.overview-section h3 { font-size: 1rem; font-weight: 600; margin-bottom: 16px; color: #1e293b; }
.overview-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; }
.overview-item { background: white; border-radius: 12px; padding: 20px; display: flex; align-items: center; gap: 14px; box-shadow: 0 1px 4px rgba(0,0,0,0.06); }
.ov-icon { font-size: 1.6rem; }
.ov-info { display: flex; flex-direction: column; }
.ov-info strong { font-size: 0.8rem; color: #94a3b8; font-weight: 500; }
.ov-info span { font-size: 1.1rem; font-weight: 700; color: #1e293b; }

@media (max-width: 768px) {
  .hero { padding: 32px 20px; }
  .quick-actions { grid-template-columns: 1fr 1fr; }
  .info-grid { grid-template-columns: 1fr; }
  .overview-grid { grid-template-columns: repeat(2, 1fr); }
}
@media (max-width: 480px) {
  .quick-actions { grid-template-columns: 1fr; }
  .overview-grid { grid-template-columns: 1fr; }
}
</style>
