export interface User {
  id: number
  name: string
  fans: number
}

export interface Fan {
  id: number
  name: string
}

/** 统一请求：把 token 塞进 Authorization 头 —— 洞就在这 */
async function request<T>(path: string, token: string | null): Promise<T> {
  // Maoziyun static hosting has no API process. Keep the lesson interactive there
  // with the same auth rules; local npm run api uses real HTTP and Network tools.
  if (import.meta.env.PROD) {
    await new Promise((resolve) => setTimeout(resolve, 180))
    if (token !== 'demo-token-abc') {
      throw new Error('401 Unauthorized')
    }
    if (path.endsWith('/fans')) {
      return Array.from({ length: 5000 }, (_, index) => ({
        id: index + 1,
        name: `粉丝 ${String(index + 1).padStart(4, '0')}`,
      })) as T
    }
    if (path.endsWith('/demo-error')) {
      throw new Error('500 Internal Server Error')
    }
    return { id: 42, name: '李雷', fans: 5000 } as T
  }

  const res = await fetch(path, {
    // token 是 null 时，这里拼出来就是 "Bearer null"，后端必然 401
    // 故障复现：没有 token 时会发出 "Bearer null"。
    headers: { Authorization: `Bearer ${token}` },
  })
  if (!res.ok) {
    throw new Error(`${res.status} ${res.statusText}`)
  }
  return res.json() as Promise<T>
}

export async function getUser(id: number): Promise<User> {
  const token = localStorage.getItem('token')

  // ▼ 第 3 步就在这里：右键这一行 → Add conditional breakpoint → id === 42
  //   断住之后，鼠标悬停 token，会看到 null —— 这就是 401 的根因
  if (id === 42) {
    // 故意留空：只为了让断点有个自然的落点
  }

  return request<User>(`/api/user/${id}`, token)
}

export async function getFans(id: number): Promise<Fan[]> {
  const token = localStorage.getItem('token')
  return request<Fan[]>(`/api/user/${id}/fans`, token)
}

export async function getFailure(): Promise<void> {
  const token = localStorage.getItem('token')
  return request<void>('/api/demo-error', token)
}
