<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { getFans, type Fan } from '../api/request'
import { demo } from '../demoState'

const route = useRoute()
const fans = ref<Fan[]>([])
const scrollTop = ref(0)
const error = ref('')

const ROW = 32          // 每行高度，必须和 CSS 的 .row 高度一致
const VIEW = 12         // 可视区域大约能放几行

// 虚拟滚动：只算“从第几行开始”，只渲染这一小段
const start = computed(() => Math.floor(scrollTop.value / ROW))
const visible = computed(() => fans.value.slice(start.value, start.value + VIEW + 4))
const offsetY = computed(() => start.value * ROW)

onMounted(async () => {
  try {
    fans.value = await getFans(Number(route.params.id))
  } catch (e) {
    error.value = (e as Error).message
  }
})
</script>

<template>
  <p class="eyebrow">CASE 03 / RENDER COST</p>
  <h1>一次画完，还是只画眼前？</h1>
  <p class="sub">粉丝列表（{{ fans.length.toLocaleString() }} 人） · 开关虚拟滚动，比较 DOM 数量和滚动流畅度。</p>
  <label class="virtual-toggle"><input type="checkbox" v-model="demo.virtual" /> 开启虚拟滚动（只渲染可视区域）</label>
  <p v-if="error" class="err">接口失败：{{ error }}</p>
  <p style="color:#6b7284;margin:0 0 10px">
    打开 F12 → Performance 录制，滑动下面的列表，对比“关闭 / 开启虚拟滚动”的差别
  </p>

  <div class="scroll" @scroll="scrollTop = ($event.target as HTMLElement).scrollTop">
    <!-- 关掉虚拟滚动：一次生成 5000 个 DOM，滚动像幻灯片 -->
    <template v-if="!demo.virtual">
      <div v-for="f in fans" :key="f.id" class="row">{{ f.id }} · {{ f.name }}</div>
    </template>

    <!-- 开启：外层撑出总高度，内层只放眼前十几行 -->
    <template v-else>
      <div :style="{ height: fans.length * ROW + 'px', position: 'relative' }">
        <div :style="{ transform: `translateY(${offsetY}px)` }">
          <div v-for="f in visible" :key="f.id" class="row">{{ f.id }} · {{ f.name }}</div>
        </div>
      </div>
    </template>
  </div>
</template>

<style scoped>
.eyebrow{color:#76846e;font:11px 'DM Mono',monospace;letter-spacing:.12em}.sub{color:#69766d;margin-bottom:18px}.virtual-toggle{display:inline-flex;align-items:center;gap:8px;margin-bottom:14px;color:#526d48;font-size:13px}.scroll{background:#fff}.row{padding:0 14px;color:#45544a}
</style>
