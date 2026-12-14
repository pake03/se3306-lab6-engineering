<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import { getFailure, getUser, type User } from '../api/request'
import { demo } from '../demoState'

const route = useRoute()
const user = ref<User | null>(null)
const error = ref('')
const status = import.meta.env.PROD ? '线上静态演示模式' : '本地 Mock API 模式'

async function load() {
  error.value = ''
  try { user.value = await getUser(Number(route.params.id)) }
  catch (e) { error.value = (e as Error).message }
}

async function loadServerError() {
  error.value = ''
  try { await getFailure() }
  catch (e) { error.value = (e as Error).message }
}

onMounted(load)
</script>

<template>
  <section class="intro">
    <p class="eyebrow">02 / DEBUG THE SYMPTOM</p>
    <h1>从白屏开始，顺着证据往下找。</h1>
    <p class="lede">打开复现开关、观察 Console 与 Network，再改一行验证根因。当前：{{ status }}</p>
  </section>

  <section class="lab-card">
    <div class="card-head"><span>CASE 01—02</span><span class="tag">{{ route.fullPath }}</span></div>
    <h2>用户主页 #{{ route.params.id }}</h2>
    <div class="controls">
      <label><input type="checkbox" v-model="demo.unsafe" /> 不判空（复现白屏）</label>
      <button @click="load">重新请求</button>
      <button @click="loadServerError">模拟接口 500</button>
      <RouterLink class="action-link" :to="`/user/${route.params.id}/fans`">打开 5000 条粉丝列表 →</RouterLink>
    </div>
    <p v-if="error" class="err">接口失败：{{ error }}。退出演示账号后重新请求可复现 401。</p>
    <!-- 故障复现：关闭可选链后，user 为 null 时此处触发 TypeError。 -->
    <p v-if="demo.unsafe">姓名：{{ user.name }}</p>
    <!-- 修复示例：可选链加兜底，让未返回的数据也能安全渲染。 -->
    <p v-else>姓名：{{ user?.name ?? '（还没有数据）' }}</p>
    <div v-if="user" class="profile-result">
      <span class="avatar">{{ user.name.slice(0,1) }}</span>
      <div><strong>{{ user.name }}</strong><span>演示用户 · {{ user.fans.toLocaleString() }} 位关注者</span></div>
      <span class="ready">请求成功</span>
    </div>
  </section>

  <section class="steps">
    <article><span>01</span><h3>Console</h3><p>读第一条红字和组件行号，定位 null.name。</p></article>
    <article><span>02</span><h3>Sources</h3><p>在 getUser 设条件断点，确认 token 的值。</p></article>
    <article><span>03</span><h3>Network</h3><p>查看 Authorization 请求头与 401 响应内容。</p></article>
  </section>
</template>

<style scoped>
.intro { max-width:760px; margin-bottom:34px; }
.eyebrow,.card-head,.steps article>span { color:#76846e; font:11px 'DM Mono',monospace; letter-spacing:.12em; }
h1 { max-width:680px; margin:14px 0; font-size:clamp(32px,5vw,56px); line-height:1.12; letter-spacing:-.045em; font-weight:600; }
.lede { color:#66736b; font-size:15px; line-height:1.8; }
.lab-card { padding:30px; border:1px solid #e0e6de; border-radius:18px; background:#fff; }
.card-head { display:flex; justify-content:space-between; }
.tag { color:#839087; letter-spacing:0; }
h2 { margin:22px 0; font-size:22px; }
.controls { display:flex; gap:12px; align-items:center; flex-wrap:wrap; color:#59685e; font-size:13px; }
.controls button,.action-link { padding:10px 14px; border:1px solid #dce4da; border-radius:9px; background:#f7f9f4; color:#263b2d; text-decoration:none; }
.err { margin:20px 0; padding:12px; border-radius:8px; background:#fff0ec; color:#a63e2e; }
.profile-result { margin-top:24px; padding:18px; border-radius:12px; background:#f5f8f2; display:flex; align-items:center; gap:14px; }
.avatar { width:40px; height:40px; display:grid; place-items:center; border-radius:50%; background:#d9f36d; font-size:18px; }
.profile-result strong,.profile-result div span { display:block; }
.profile-result div span { margin-top:3px; font-size:12px; color:#778379; }
.ready { margin-left:auto; color:#52833d; font-size:12px; }
.steps { display:grid; grid-template-columns:repeat(3,1fr); gap:14px; margin-top:20px; }
.steps article { padding:20px; border:1px solid #e0e6de; border-radius:14px; background:#fbfcf9; }
.steps h3 { margin:12px 0 6px; font:500 14px 'DM Mono',monospace; }
.steps p { margin:0; color:#758178; font-size:12px; line-height:1.7; }
@media(max-width:650px){.steps{grid-template-columns:1fr}.lab-card{padding:20px}}
</style>
