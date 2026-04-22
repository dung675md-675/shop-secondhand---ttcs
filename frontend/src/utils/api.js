import axios from 'axios'

const api = axios.create({ baseURL: '/api' })

api.interceptors.request.use(cfg => {
  const token = localStorage.getItem('token')
  if (token) cfg.headers.Authorization = `Bearer ${token}`
  return cfg
})

api.interceptors.response.use(
  r => r,
  err => {
    if (err.response?.status === 401) {
      localStorage.removeItem('token')
      window.location.href = '/login'
    }
    return Promise.reject(err)
  }
)

export default api

export const formatPrice = (n) =>
  new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(n)

export const conditionLabel = (grade) => ({
  like_new: { label: 'Như mới', cls: 'badge-success' },
  good:     { label: 'Tốt',    cls: 'badge-primary' },
  fair:     { label: 'Khá',    cls: 'badge-warning' },
  acceptable:{ label:'Còn dùng',cls:'badge-secondary'},
}[grade] || { label: 'N/A', cls: 'badge-secondary' })

export const orderStatusLabel = (s) => ({
  pending:   { label: 'Chờ xác nhận', cls: 'badge-warning' },
  confirmed: { label: 'Đã xác nhận',  cls: 'badge-info' },
  shipping:  { label: 'Đang giao',    cls: 'badge-primary' },
  delivered: { label: 'Đã giao',      cls: 'badge-success' },
  cancelled: { label: 'Đã hủy',       cls: 'badge-danger' },
  returned:  { label: 'Đã trả',       cls: 'badge-secondary' },
}[s] || { label: s, cls: 'badge-secondary' })

export const sellStatusLabel = (s) => ({
  pending:   { label: 'Chờ duyệt',    cls: 'badge-warning' },
  reviewing: { label: 'Đang xét',     cls: 'badge-info' },
  approved:  { label: 'Đã duyệt',     cls: 'badge-success' },
  rejected:  { label: 'Từ chối',      cls: 'badge-danger' },
}[s] || { label: s, cls: 'badge-secondary' })

export const firstImage = (images) =>
  Array.isArray(images) && images.length ? `/${images[0]}` : '/no-image.jpg'
