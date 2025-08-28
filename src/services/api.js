import axios from 'axios'

// 基础 axios 实例
export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '', // 若使用 Vite 代理，留空即可
  timeout: 15000
})

// 响应拦截：统一提取响应；错误透传
api.interceptors.response.use(
  (res) => {
    // 规范化 headers: axios 默认是小写 key 的对象
    return {
      data: res.data,
      status: res.status,
      statusText: res.statusText,
      headers: res.headers,
      config: res.config
    }
  },
  (error) => Promise.reject(error)
)

// 通用请求方法：{ method, url, headers, params, data, responseType }
export const request = async (opts) => {
  const { method = 'GET', url, headers = {}, params, data, responseType } = opts || {}
  if (!url) throw new Error('url is required')
  return api.request({ method, url, headers, params, data, responseType })
}

export default api

