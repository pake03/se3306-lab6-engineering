# SE3306 实验六：工程化体验

一个可运行的 Vue 3 + TypeScript 实验站，包含性能对照、前端查错、安全演示、鉴权路由与工程数据流笔记。

## 运行

环境：Node.js 20 或更新版本、npm。

```bash
npm ci
npm run api       # 终端一：本地 Mock API，端口 8787
npm run dev       # 终端二：前端，通常在 http://localhost:5173
```

用户主页可复现空值渲染错误、401、条件断点和 5000 行列表卡顿。点击顶部登录演示账号后访问粉丝列表；退出后重新请求可观察 401。用户主页的“模拟接口 500”用于说明业务错误提示和全局 errorHandler 的职责不同。

## 性能对照

在生产构建上做比较：

```bash
npm run build
npm run preview
```

访问 `/performance/slow.html` 和 `/performance/fast.html`。使用 Chrome Lighthouse 的 Mobile / Performance 配置，分别记录 Performance 分数、LCP、TBT 与 DOM 数量。建议重复三次并记录中位数；分数取决于设备与网络，不在项目里预填虚构结果。slow 与 fast 对比主线程长任务、图片体积、布局占位和列表首屏渲染数量。

## 实验页面

- `/user/42`：Console、Sources、Network 查错练习。
- `/user/42/fans`：路由鉴权与虚拟滚动对照。
- `/security`：XSS 转义、客户端密钥边界、依赖包名与审计。
- `/concepts`：Pinia 与 Query 的职责、Web 与小程序的差异。
- `/performance/slow.html`、`/performance/fast.html`：性能审计两版页面。

帽子云使用静态托管，没有常驻 Node API 进程。生产构建因此在浏览器里模拟同样的演示响应，让线上页面可交互；本地运行则通过独立 Mock API 提供真实 HTTP 状态码和 Network 请求。演示 token 不是安全机制，真正的授权必须在服务端完成。

## 安全与提交自查

```bash
npm audit
npm run build
```

不要把真实密钥放进 `VITE_` 变量或前端代码；审计修复后检查锁文件和版本变化。
