<template>
  <a-layout-footer class="footer">
    <div class="footer-content">
      <p class="copyright">
        <a

          target="_blank"
          rel="noopener noreferrer"
          class="author-link"
        >
          Written by Dream
        </a>
      </p>
    </div>
  </a-layout-footer>
</template>

<script setup lang="ts">
// 无需额外的响应式数据
</script>

<style scoped>
.footer {
  background: transparent;
  text-align: center;
  padding: 20px;
  margin-top: 40px;
  border-top: 1px solid rgba(255, 255, 255, 0.35);
}

.copyright {
  margin: 0;
  color: #666;
  font-size: 14px;
}
</style>
