import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { globalError } from './errorState'

const app = createApp(App)

// 关键：接住子组件的渲染错误，否则一处报错整页白到底、连演示开关都点不到
app.config.errorHandler = (err, _instance, info) => {
  console.error('[demo] 捕获到错误（' + info + '）：', err)
  globalError.value = `组件错误已被全局兜底捕获：${info}。请查看 Console 获取文件和行号。`
}

app.use(router).mount('#app')
