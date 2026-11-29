import axios from 'axios'
import { ElMessage } from 'element-plus'

const request = axios.create({
    baseURL: '/api',
    timeout: 10000
})

request.interceptors.request.use((config) => {
    const token = localStorage.getItem('token')
    if (token) {
        config.headers.Authorization = `Bearer ${token}`
    }
    return config
})

request.interceptors.response.use(
    (response) => {
        const result = response.data
        if (result.code === 200) {
            return result.data
        }
        if (result.code === 401) {
            localStorage.removeItem('token')
            ElMessage.error(result.message || '请重新登录')
            window.location.href = '/login'
            return Promise.reject(new Error(result.message))
        }
        ElMessage.error(result.message || '请求失败')
        return Promise.reject(new Error(result.message))
    },
    (error) => {
        ElMessage.error('网络异常，请稍后重试')
        return Promise.reject(error)
    }
)

export default request
