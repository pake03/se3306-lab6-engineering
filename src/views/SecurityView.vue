<script setup lang="ts">
import { ref } from 'vue'
const comment = ref('<img src=x onerror=alert(1)>')
const auditCommand = 'npm audit --omit=dev'
</script>
<template>
  <section class="page-head"><p class="eyebrow">03 / TRUST BOUNDARIES</p><h1>安全不是一行配置，<br />是每一层都少信一点。</h1><p>三种常见风险，三条能落到代码上的防线。下面的输入只作为文本显示，不会当作 HTML 执行。</p></section>
  <div class="grid">
    <article class="card"><span class="number">01 / XSS</span><h2>用户内容只当内容</h2><label for="comment">试着输入一段 HTML</label><input id="comment" v-model="comment" /><div class="preview"><small>安全预览 · Vue 插值会转义</small><p>{{ comment }}</p></div><code>&lt;div&gt;{{ '{' }}{{ '{' }} comment {{ '}' }}{{ '}' }}&lt;/div&gt;</code><p class="note">避免直接输出 v-html。业务必须支持富文本时，先用可信白名单消毒。</p></article>
    <article class="card"><span class="number">02 / SECRETS</span><h2>浏览器里没有秘密</h2><div class="flow"><span>前端页面</span><b>请求</b><span>服务端 / 边缘函数</span></div><p>任何打进 dist 的变量都能被访客读到。API 密钥只放服务端，再由服务端调用上游服务。</p><div class="safe">✓ 公开配置可以用 VITE_ 前缀<br />✓ 密钥只保存在服务端环境变量</div></article>
    <article class="card"><span class="number">03 / DEPENDENCIES</span><h2>安装前先核对包名</h2><p>拼错一个字母可能安装到仿冒依赖。检查包名、维护者、版本与来源，再运行审计。</p><pre><code>{{ auditCommand }}&#10;npm audit fix</code></pre><p class="note">自动修复前先检查版本变更和 breaking changes，提交锁文件并在 CI 重建。</p></article>
  </div>
</template>
<style scoped>
.page-head{max-width:760px;margin-bottom:38px}.eyebrow,.number{font:11px 'DM Mono',monospace;letter-spacing:.12em;color:#76846e}.page-head h1{font-size:clamp(34px,5vw,56px);line-height:1.12;letter-spacing:-.04em;margin:14px 0}.page-head>p:last-child{color:#69766d;line-height:1.8}.grid{display:grid;grid-template-columns:repeat(2,1fr);gap:16px}.card{padding:26px;border:1px solid #e0e6de;border-radius:16px;background:#fff}.card:last-child{grid-column:1/-1}.card h2{font-size:19px;margin:16px 0}.card p{font-size:13px;line-height:1.8;color:#66736b}.card label,.preview small{font-size:11px;color:#78847b}.card input{display:block;width:100%;margin:7px 0 12px;padding:10px;border:1px solid #dce4da;border-radius:8px}.preview{padding:12px;background:#f5f7f1;border-radius:9px;overflow-wrap:anywhere}.preview p{color:#24382b;font-family:monospace}.card>code,.card p code{padding:3px 5px;background:#f1f4ed;border-radius:4px;color:#526d48}.note{font-size:12px!important}.flow{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:24px 0}.flow span{padding:10px 12px;border-radius:8px;background:#edf3e7;font-size:12px}.flow b{color:#84917e;font-size:11px}.safe{padding:13px;background:#f3f8ed;border-radius:8px;color:#537442;font-size:12px;line-height:2}.card pre{padding:16px;background:#18231e;color:#d9f36d;border-radius:10px;overflow:auto}.card pre code{font:12px 'DM Mono',monospace}@media(max-width:700px){.grid{grid-template-columns:1fr}.card:last-child{grid-column:auto}.card{padding:21px}}
</style>
