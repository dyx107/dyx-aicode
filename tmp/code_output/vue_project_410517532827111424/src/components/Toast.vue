<template>
  <Transition name="fade">
    <div v-if="visible" class="toast">{{ message }}</div>
  </Transition>
</template>

<script setup>
import { ref, onMounted, provide } from 'vue'

const visible = ref(false)
const message = ref('')
let timer = null

function show(msg, dur = 1800) {
  message.value = msg
  visible.value = true
  clearTimeout(timer)
  timer = setTimeout(() => { visible.value = false }, dur)
}

provide('toast', show)
</script>

<style scoped>
.toast{position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);background:rgba(0,0,0,.78);color:#fff;padding:12px 28px;border-radius:10px;font-size:15px;z-index:9999;pointer-events:none}
</style>
