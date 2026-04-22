import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'
import toast from 'react-hot-toast'

export default function Register() {
  const [form, setForm] = useState({
    username: '', email: '', password: '', confirm_password: '',
    full_name: '', phone: ''
  })
  const [showPw, setShowPw]     = useState(false)
  const [loading, setLoading]   = useState(false)
  const [errors, setErrors]     = useState([])
  const { register }  = useAuth()
  const { fetchCart } = useCart()
  const navigate      = useNavigate()

  const f = k => ({ value: form[k], onChange: e => setForm(p => ({ ...p, [k]: e.target.value })) })

  const validate = () => {
    const errs = []
    if (!form.username || form.username.length < 4) errs.push('Tên đăng nhập phải có ít nhất 4 ký tự!')
    if (!form.email || !/\S+@\S+\.\S+/.test(form.email)) errs.push('Email không hợp lệ!')
    if (!form.password || form.password.length < 6) errs.push('Mật khẩu phải có ít nhất 6 ký tự!')
    if (form.password !== form.confirm_password) errs.push('Mật khẩu xác nhận không khớp!')
    return errs
  }

  const handleSubmit = async e => {
    e.preventDefault()
    const errs = validate()
    if (errs.length) { setErrors(errs); return }
    setErrors([])
    setLoading(true)
    try {
      await register(form)
      await fetchCart()
      toast.success('Đăng ký thành công! Chào mừng bạn đến với TechSecond!')
      navigate('/')
    } catch (e) {
      toast.error(e.response?.data?.error || 'Lỗi đăng ký, vui lòng thử lại!')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-wrapper">
      <div className="auth-box" style={{ maxWidth: 960 }}>
        {/* Left */}
        <div className="auth-left">
          <Link to="/" style={{ display: 'flex', alignItems: 'center', background: 'rgba(255,255,255,.1)', borderRadius: 10, padding: '6px 14px', gap: 2, width: 'fit-content', marginBottom: 24, textDecoration: 'none' }}>
            <span className="logo-2nd">2nd</span><span className="logo-tech">Tech</span>
          </Link>
          <h2>Tạo tài khoản mới!</h2>
          <p>Tham gia cộng đồng mua bán đồ công nghệ lớn nhất Việt Nam</p>
          <div className="auth-features">
            {[
              ['fas fa-gift',    'Ưu đãi độc quyền cho thành viên'],
              ['fas fa-history', 'Theo dõi lịch sử đơn hàng dễ dàng'],
              ['fas fa-bell',    'Thông báo sản phẩm mới nhất'],
              ['fas fa-shield-alt', 'Bảo mật thông tin tuyệt đối'],
              ['fas fa-headset', 'Hỗ trợ 24/7 tận tâm'],
            ].map(([ic, t]) => (
              <div key={t} className="auth-feature"><i className={ic} /> {t}</div>
            ))}
          </div>
          {/* Stats */}
          <div style={{ display: 'flex', gap: 16, marginTop: 24 }}>
            {[['10K+', 'Thành viên'], ['5K+', 'Sản phẩm'], ['99%', 'Hài lòng']].map(([n, l]) => (
              <div key={l} style={{ textAlign: 'center' }}>
                <div style={{ fontFamily: "'Lexend',sans-serif", fontWeight: 900, fontSize: '1.3rem', color: 'var(--cyan)' }}>{n}</div>
                <div style={{ fontSize: '.72rem', color: 'rgba(255,255,255,.6)' }}>{l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right */}
        <div className="auth-right">
          <h3>Đăng ký</h3>
          <p className="auth-subtitle">Điền thông tin để tạo tài khoản miễn phí</p>

          {/* Errors */}
          {errors.length > 0 && (
            <div style={{ background: '#fee2e2', border: '1px solid #fca5a5', borderRadius: 10, padding: '12px 14px', marginBottom: 16 }}>
              {errors.map((e, i) => (
                <div key={i} style={{ fontSize: '.85rem', color: '#991b1b', display: 'flex', alignItems: 'center', gap: 6, marginBottom: i < errors.length - 1 ? 4 : 0 }}>
                  <i className="fas fa-times-circle" /> {e}
                </div>
              ))}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="form-row-2">
              <div className="form-group">
                <label className="form-label">Họ và tên</label>
                <div className="input-wrap">
                  <i className="input-icon fas fa-id-card" />
                  <input className="form-control" placeholder="Nguyễn Văn A" {...f('full_name')} />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Số điện thoại</label>
                <div className="input-wrap">
                  <i className="input-icon fas fa-phone" />
                  <input className="form-control" placeholder="0987654321" type="tel" {...f('phone')} />
                </div>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Tên đăng nhập <span className="req">*</span></label>
              <div className="input-wrap">
                <i className="input-icon fas fa-user" />
                <input className="form-control" placeholder="Ít nhất 4 ký tự" required autoFocus {...f('username')} />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Email <span className="req">*</span></label>
              <div className="input-wrap">
                <i className="input-icon fas fa-envelope" />
                <input className="form-control" type="email" placeholder="email@example.com" required {...f('email')} />
              </div>
            </div>

            <div className="form-row-2">
              <div className="form-group">
                <label className="form-label">Mật khẩu <span className="req">*</span></label>
                <div className="input-wrap">
                  <i className="input-icon fas fa-lock" />
                  <input className="form-control" type={showPw ? 'text' : 'password'} placeholder="Tối thiểu 6 ký tự" required {...f('password')} />
                  <span style={{ position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)', cursor: 'pointer', color: 'var(--gray-400)' }} onClick={() => setShowPw(v => !v)}>
                    <i className={`fas fa-eye${showPw ? '-slash' : ''}`} />
                  </span>
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Xác nhận mật khẩu <span className="req">*</span></label>
                <div className="input-wrap">
                  <i className="input-icon fas fa-lock" />
                  <input className="form-control" type={showPw ? 'text' : 'password'} placeholder="Nhập lại" required {...f('confirm_password')} />
                </div>
              </div>
            </div>

            {/* Password strength */}
            {form.password && (
              <div style={{ marginBottom: 14 }}>
                <div style={{ display: 'flex', gap: 4, marginBottom: 4 }}>
                  {[1, 2, 3, 4].map(i => {
                    const strength = [form.password.length >= 6, /[A-Z]/.test(form.password), /[0-9]/.test(form.password), /[^A-Za-z0-9]/.test(form.password)].filter(Boolean).length
                    return <div key={i} style={{ flex: 1, height: 4, borderRadius: 2, background: i <= strength ? (strength <= 1 ? 'var(--red)' : strength <= 2 ? 'var(--accent)' : 'var(--green)') : 'var(--gray-200)', transition: 'all .3s' }} />
                  })}
                </div>
                <span style={{ fontSize: '.72rem', color: 'var(--text-sub)' }}>
                  {(() => { const s = [form.password.length >= 6, /[A-Z]/.test(form.password), /[0-9]/.test(form.password), /[^A-Za-z0-9]/.test(form.password)].filter(Boolean).length; return s <= 1 ? '😟 Yếu' : s <= 2 ? '😐 Trung bình' : s <= 3 ? '😊 Khá mạnh' : '💪 Rất mạnh' })()}
                </span>
              </div>
            )}

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: 'flex', alignItems: 'flex-start', gap: 8, cursor: 'pointer', fontSize: '.83rem', color: 'var(--text-sub)' }}>
                <input type="checkbox" required style={{ marginTop: 3, accentColor: 'var(--blue)', flexShrink: 0 }} />
                Tôi đồng ý với <a href="#" style={{ color: 'var(--blue)' }}>Điều khoản sử dụng</a> và <a href="#" style={{ color: 'var(--blue)' }}>Chính sách bảo mật</a>
              </label>
            </div>

            <button type="submit" className="btn btn-primary w-full" style={{ padding: '12px', marginBottom: 16 }} disabled={loading}>
              {loading
                ? <><div className="spinner" style={{ width: 18, height: 18, borderWidth: 2 }} /> Đang tạo tài khoản...</>
                : <><i className="fas fa-user-plus" /> Tạo tài khoản miễn phí</>
              }
            </button>
          </form>

          <div className="auth-divider"><span>hoặc</span></div>
          <p className="auth-switch">Đã có tài khoản? <Link to="/login">Đăng nhập ngay</Link></p>
        </div>
      </div>
    </div>
  )
}
