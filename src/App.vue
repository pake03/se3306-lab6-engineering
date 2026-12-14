<script setup lang="ts">
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { demo } from './demoState'
import { globalError } from './errorState'

const route = useRoute()
const router = useRouter()
const loggedIn = ref(Boolean(localStorage.getItem('token')))

async function login() {
  localStorage.setItem('token', 'demo-token-abc')
  loggedIn.value = true
  const redirect = typeof route.query.redirect === 'string' ? route.query.redirect : '/user/42'
  await router.push(redirect)
  location.reload()
}

function logout() {
  localStorage.removeItem('token')
  loggedIn.value = false
  router.push('/user/42')
}
</script>

<template>
  <div class="shell">
    <header class="topbar">
      <RouterLink class="brand" to="/">
        <span class="brand-mark">06</span>
        <span>FIELDNOTES <small>工程化实验室</small></span>
      </RouterLink>
      <nav aria-label="实验导航">
        <RouterLink to="/user/42">查错练习</RouterLink>
        <RouterLink to="/security">安全检查</RouterLink>
        <RouterLink to="/concepts">工程笔记</RouterLink>
        <a href="/performance/slow.html" target="_blank" rel="noreferrer">性能对照 ↗</a>
      </nav>
      <label class="repro-toggle"><input type="checkbox" v-model="demo.unsafe" @change="!demo.unsafe && (globalError = '')" /> 复现白屏</label>
      <div class="account">
        <span class="status-dot" :class="{ active: loggedIn }"></span>
        <span>{{ loggedIn ? '已登录' : '访客模式' }}</span>
        <button v-if="!loggedIn" class="login-button" @click="login">登录演示账号</button>
        <button v-else class="quiet-button" @click="logout">退出</button>
      </div>
    </header>
    <div v-if="globalError" class="global-error" role="status">
      <span>{{ globalError }}</span>
      <button aria-label="关闭错误提示" @click="globalError = ''">×</button>
    </div>
    <main class="content"><RouterView /></main>
    <footer class="footer">
      <span>SE3306 · EXPERIMENT 06</span>
      <span>先观察，再定位，然后验证。</span>
    </footer>
  </div>
</template>

<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Noto+Sans+SC:wght@400;500;600;700&display=swap');
:root { font-family: 'DM Sans','Noto Sans SC',sans-serif; color: #17221e; background: #f5f6f2; font-synthesis: none; }
* { box-sizing: border-box; }
body { margin: 0; min-width: 320px; }
button, a { font: inherit; }
button { cursor: pointer; }
.shell { min-height: 100vh; display: flex; flex-direction: column; }
.topbar { min-height: 76px; padding: 0 clamp(20px,5vw,76px); display: flex; align-items: center; justify-content: space-between; gap: 24px; background: #fbfcf9; border-bottom: 1px solid #e1e6df; }
.brand { display: flex; align-items: center; gap: 11px; text-decoration: none; color: inherit; font-size: 13px; letter-spacing: .09em; font-weight: 700; white-space: nowrap; }
.brand small { display: block; margin-top: 2px; color: #78847b; letter-spacing: .02em; font-size: 10px; font-weight: 500; }
.brand-mark { width: 38px; height: 38px; border-radius: 12px; background: #d9f36d; display: grid; place-items: center; font: 500 13px 'DM Mono',monospace; }
.topbar nav { display: flex; align-items: center; gap: clamp(12px,2.2vw,32px); }
.topbar nav a { color: #657169; text-decoration: none; font-size: 13px; }
.topbar nav a.router-link-active { color: #1c382d; font-weight: 700; }
.repro-toggle { display:flex; align-items:center; gap:6px; color:#7e675f; font-size:11px; white-space:nowrap; }
.account { display: flex; align-items: center; gap: 8px; color: #69766d; font-size: 12px; white-space: nowrap; }
.status-dot { width: 7px; height: 7px; border-radius: 50%; background: #a6ada7; }
.status-dot.active { background: #69a64c; }
.login-button,.quiet-button { border: 0; border-radius: 999px; padding: 9px 14px; color: #17221e; background: #e8efdf; font-weight: 600; font-size: 12px; }
.quiet-button { background: transparent; color: #6d7970; }
.content { flex: 1; width: min(1120px,calc(100% - 40px)); margin: 0 auto; padding: 56px 0 76px; }
.footer { border-top: 1px solid #e1e6df; display: flex; justify-content: space-between; padding: 20px clamp(20px,5vw,76px); color: #7a857c; font: 10px 'DM Mono',monospace; letter-spacing: .06em; }
.global-error { width: min(1120px,calc(100% - 40px)); margin: 16px auto 0; padding: 12px 16px; display:flex; justify-content:space-between; border: 1px solid #edb4a8; background:#fff1ed; color:#a63e2e; border-radius:10px; }
.global-error button { border:0; background:transparent; font-size:18px; color:inherit; }
@media (max-width: 850px) { .topbar { padding-block: 15px; flex-wrap: wrap; } .topbar nav { order: 3; width: 100%; overflow-x: auto; padding: 4px 0; } .account { margin-left: auto; } }
@media (max-width: 520px) { .brand { font-size: 11px; } .account { font-size: 0; } .account button { font-size: 11px; } .footer { gap:12px; flex-wrap:wrap; } }
</style>
