<script setup lang="ts">
const rows = [
  ['开关、当前 tab、临时草稿', 'Pinia / 本地组件状态', '只被一个组件用到的状态留在组件内部'],
  ['列表、详情、分页结果', 'TanStack Query', '按 queryKey 缓存、重试并管理加载状态'],
  ['换用户后重新取数据', "queryKey: ['fans', id]", '把会变化的参数放进 key'],
]
const translations = [
  ['模板', 'div / span', 'view / text'],
  ['路由', 'vue-router', 'pages.json'],
  ['尺寸', 'px / rem', 'rpx'],
  ['生命周期', 'onMounted', 'onLoad / onShow'],
]
</script>
<template>
  <section class="page-head"><p class="eyebrow">04 / ARCHITECTURE NOTES</p><h1>状态各有归处，<br />跨端需要重新翻译。</h1><p>把数据放到负责它的层级里；把业务逻辑带过去，把界面规则重新实现。</p></section>
  <section class="panel"><div class="panel-title"><span>STATE OWNERSHIP</span><span>UI 状态 vs 服务端数据</span></div><div class="table-wrap"><table><thead><tr><th>数据</th><th>负责者</th><th>容易走错的点</th></tr></thead><tbody><tr v-for="row in rows" :key="row[0]"><td>{{ row[0] }}</td><td>{{ row[1] }}</td><td>{{ row[2] }}</td></tr></tbody></table></div><pre><code>useQuery({
  queryKey: ['fans', id], // key 包含会变化的用户 id
  queryFn: () =&gt; getFans(id),
})</code></pre></section>
  <section class="panel"><div class="panel-title"><span>CROSS-PLATFORM</span><span>带走逻辑，重写呈现</span></div><div class="table-wrap"><table><thead><tr><th>规则</th><th>Web</th><th>小程序</th></tr></thead><tbody><tr v-for="row in translations" :key="row[0]"><td>{{ row[0] }}</td><td>{{ row[1] }}</td><td>{{ row[2] }}</td></tr></tbody></table></div><p class="footnote">界面组件与生命周期依赖各平台运行时，需要分别实现并验证。可以复用纯业务逻辑、数据结构和校验规则。</p></section>
  <RouterLink class="back" to="/user/42">← 返回查错练习</RouterLink>
</template>
<style scoped>
.page-head{max-width:760px;margin-bottom:38px}.eyebrow,.panel-title span:first-child{font:11px 'DM Mono',monospace;letter-spacing:.12em;color:#76846e}.page-head h1{font-size:clamp(34px,5vw,56px);line-height:1.12;letter-spacing:-.04em;margin:14px 0}.page-head>p:last-child,.footnote{color:#69766d;line-height:1.8}.panel{padding:26px;margin-bottom:16px;border:1px solid #e0e6de;border-radius:16px;background:#fff}.panel-title{display:flex;justify-content:space-between;gap:16px;margin-bottom:20px;color:#69766d;font-size:12px}.table-wrap{overflow:auto}table{width:100%;border-collapse:collapse;text-align:left;font-size:13px}th{color:#839087;font-size:11px;font-weight:500}td,th{padding:13px 10px;border-bottom:1px solid #edf0eb}td:first-child{color:#24382b;font-weight:600}td{color:#66736b}pre{margin:20px 0 0;padding:16px;background:#18231e;color:#d9f36d;border-radius:10px;overflow:auto}pre code{font:12px/1.8 'DM Mono',monospace}.footnote{font-size:12px;margin:16px 0 0}.back{color:#536d49;text-decoration:none;font-size:13px}
</style>
