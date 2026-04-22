// pages/Login.jsx
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'
import toast from 'react-hot-toast'

function EyeToggle({ show, onToggle }) {
  return <span style={{position:'absolute',right:10,top:'50%',transform:'translateY(-50%)',cursor:'pointer',color:'var(--gray-400)'}} onClick={onToggle}><i className={`fas fa-eye${show?'-slash':''}`}/></span>
}

export function Login() {
  const [form, setForm] = useState({ login:'', password:'' })
  const [showPw, setShowPw] = useState(false)
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const { fetchCart } = useCart()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault(); setLoading(true)
    try {
      const user = await login(form)
      await fetchCart()
      toast.success(`Chào mừng ${user.full_name||user.username}!`)
      navigate(user.role==='admin'?'/admin':'/')
    } catch(e) { toast.error(e.response?.data?.error||'Lỗi đăng nhập') }
    finally { setLoading(false) }
  }

  return (
    <div className="auth-wrapper">
      <div className="auth-box">
        <div className="auth-left">
          <Link to="/" style={{display:'flex',alignItems:'center',background:'rgba(255,255,255,.1)',borderRadius:10,padding:'6px 14px',gap:2,width:'fit-content',marginBottom:24}}>
            <span className="logo-2nd">2nd</span><span className="logo-tech">Tech</span>
          </Link>
          <h2>Chào mừng trở lại!</h2>
          <p>"Mua của người chán, Bán cho người cần"</p>
          <div className="auth-features">
            {[['fas fa-shield-alt','Mua sắm an toàn, bảo hành rõ ràng'],['fas fa-truck','Giao hàng toàn quốc nhanh chóng'],['fas fa-undo','Đổi trả dễ dàng trong 7 ngày'],['fas fa-headset','Hỗ trợ khách hàng 24/7']].map(([ic,t])=>(<div key={t} className="auth-feature"><i className={ic}/> {t}</div>))}
          </div>
        </div>
        <div className="auth-right">
          <h3>Đăng nhập</h3>
          <p className="auth-subtitle">Nhập thông tin tài khoản của bạn</p>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Tên đăng nhập / Email</label>
              <div className="input-wrap"><i className="input-icon fas fa-user"/>
                <input className="form-control" placeholder="Username hoặc email" value={form.login} onChange={e=>setForm(f=>({...f,login:e.target.value}))} required autoFocus/>
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Mật khẩu</label>
              <div className="input-wrap"><i className="input-icon fas fa-lock"/>
                <input className="form-control" type={showPw?'text':'password'} placeholder="Mật khẩu" value={form.password} onChange={e=>setForm(f=>({...f,password:e.target.value}))} required/>
                <EyeToggle show={showPw} onToggle={()=>setShowPw(v=>!v)}/>
              </div>
            </div>
            <button type="submit" className="btn btn-primary w-full" style={{padding:'12px',marginBottom:16}} disabled={loading}>
              {loading?'Đang đăng nhập...': <><i className="fas fa-sign-in-alt"/> Đăng nhập</>}
            </button>
          </form>
          <div className="auth-divider"><span>hoặc</span></div>
          <p className="auth-switch">Chưa có tài khoản? <Link to="/register">Đăng ký ngay</Link></p>
        </div>
      </div>
    </div>
  )
}

export function Register() {
  const [form, setForm] = useState({ username:'', email:'', password:'', confirm_password:'', full_name:'', phone:'' })
  const [showPw, setShowPw] = useState(false)
  const [loading, setLoading] = useState(false)
  const { register } = useAuth()
  const { fetchCart } = useCart()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (form.password !== form.confirm_password) { toast.error('Mật khẩu xác nhận không khớp!'); return }
    setLoading(true)
    try {
      const user = await register(form)
      await fetchCart()
      toast.success('Đăng ký thành công!')
      navigate('/')
    } catch(e) { toast.error(e.response?.data?.error||'Lỗi đăng ký') }
    finally { setLoading(false) }
  }

  const f = (k) => ({ value: form[k], onChange: e => setForm(p=>({...p,[k]:e.target.value})) })

  return (
    <div className="auth-wrapper">
      <div className="auth-box" style={{maxWidth:960}}>
        <div className="auth-left">
          <Link to="/" style={{display:'flex',alignItems:'center',background:'rgba(255,255,255,.1)',borderRadius:10,padding:'6px 14px',gap:2,width:'fit-content',marginBottom:24}}>
            <span className="logo-2nd">2nd</span><span className="logo-tech">Tech</span>
          </Link>
          <h2>Tạo tài khoản mới!</h2>
          <p>Tham gia cộng đồng mua bán đồ công nghệ lớn nhất Việt Nam</p>
          <div className="auth-features">
            {[['fas fa-gift','Ưu đãi độc quyền cho thành viên'],['fas fa-history','Theo dõi lịch sử đơn hàng'],['fas fa-bell','Thông báo sản phẩm mới'],['fas fa-star','Tích điểm đổi quà']].map(([ic,t])=>(<div key={t} className="auth-feature"><i className={ic}/> {t}</div>))}
          </div>
        </div>
        <div className="auth-right">
          <h3>Đăng ký</h3>
          <p className="auth-subtitle">Điền thông tin để tạo tài khoản miễn phí</p>
          <form onSubmit={handleSubmit}>
            <div className="form-row-2">
              <div className="form-group"><label className="form-label">Họ và tên</label>
                <div className="input-wrap"><i className="input-icon fas fa-id-card"/><input className="form-control" placeholder="Nguyễn Văn A" {...f('full_name')}/></div></div>
              <div className="form-group"><label className="form-label">Số điện thoại</label>
                <div className="input-wrap"><i className="input-icon fas fa-phone"/><input className="form-control" placeholder="0987654321" {...f('phone')}/></div></div>
            </div>
            <div className="form-group"><label className="form-label">Tên đăng nhập <span className="req">*</span></label>
              <div className="input-wrap"><i className="input-icon fas fa-user"/><input className="form-control" placeholder="Ít nhất 4 ký tự" required {...f('username')}/></div></div>
            <div className="form-group"><label className="form-label">Email <span className="req">*</span></label>
              <div className="input-wrap"><i className="input-icon fas fa-envelope"/><input className="form-control" type="email" placeholder="email@example.com" required {...f('email')}/></div></div>
            <div className="form-row-2">
              <div className="form-group"><label className="form-label">Mật khẩu <span className="req">*</span></label>
                <div className="input-wrap"><i className="input-icon fas fa-lock"/>
                  <input className="form-control" type={showPw?'text':'password'} placeholder="Tối thiểu 6 ký tự" required {...f('password')}/>
                  <EyeToggle show={showPw} onToggle={()=>setShowPw(v=>!v)}/></div></div>
              <div className="form-group"><label className="form-label">Xác nhận mật khẩu <span className="req">*</span></label>
                <div className="input-wrap"><i className="input-icon fas fa-lock"/><input className="form-control" type={showPw?'text':'password'} placeholder="Nhập lại" required {...f('confirm_password')}/></div></div>
            </div>
            <button type="submit" className="btn btn-primary w-full" style={{padding:'12px',marginBottom:16}} disabled={loading}>
              {loading?'Đang tạo tài khoản...':<><i className="fas fa-user-plus"/> Tạo tài khoản</>}
            </button>
          </form>
          <div className="auth-divider"><span>hoặc</span></div>
          <p className="auth-switch">Đã có tài khoản? <Link to="/login">Đăng nhập</Link></p>
        </div>
      </div>
    </div>
  )
}

export default Login
