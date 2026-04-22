import { useState } from 'react'
import { Link } from 'react-router-dom'
import { PageLayout, Breadcrumb } from '../components/Layout'
import api from '../utils/api'
import { useAuth } from '../context/AuthContext'
import toast from 'react-hot-toast'

export default function Sell() {
  const { user } = useAuth()
  const [form, setForm] = useState({
    product_name:'', brand:'', model_name:'', condition_desc:'',
    expected_price:'', contact_name: user?.full_name||'',
    contact_phone: user?.phone||'', contact_email: user?.email||'', images:[]
  })
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)

  const f = k => ({ value: form[k], onChange: e => setForm(p=>({...p,[k]:e.target.value})) })

  const handleSubmit = async e => {
    e.preventDefault()
    if (!form.product_name || !form.contact_phone) { toast.error('Vui lòng điền đầy đủ thông tin!'); return }
    setSubmitting(true)
    try {
      await api.post('/sell-requests', form)
      setSuccess(true)
    } catch(e) { toast.error(e.response?.data?.error||'Lỗi gửi yêu cầu') }
    finally { setSubmitting(false) }
  }

  return (
    <PageLayout>
      <Breadcrumb items={[{label:'Muốn bán'}]}/>
      <div className="container" style={{padding:'36px 20px'}}>
        {success ? (
          <div style={{maxWidth:580,margin:'0 auto',textAlign:'center',padding:'50px 20px'}}>
            <div style={{width:72,height:72,background:'var(--green)',borderRadius:'50%',display:'flex',alignItems:'center',justifyContent:'center',margin:'0 auto 16px',fontSize:'2rem',color:'#fff'}}>
              <i className="fas fa-check"/>
            </div>
            <h2 style={{fontFamily:"'Lexend',sans-serif",fontWeight:800,marginBottom:8}}>Gửi yêu cầu thành công!</h2>
            <p style={{color:'var(--text-sub)',marginBottom:24}}>Chúng tôi sẽ liên hệ với bạn trong vòng 24 giờ để định giá và tư vấn.</p>
            <div style={{display:'flex',gap:12,justifyContent:'center',flexWrap:'wrap'}}>
              <button className="btn btn-primary" onClick={()=>setSuccess(false)}><i className="fas fa-plus"/> Gửi yêu cầu khác</button>
              <Link to="/" className="btn btn-secondary">Về trang chủ</Link>
            </div>
          </div>
        ) : (
          <div className="sell-layout">
            <div className="sell-form-card">
              <h2 style={{fontFamily:"'Lexend',sans-serif",fontWeight:800,marginBottom:6}}>
                <i className="fas fa-hand-holding-usd" style={{color:'var(--blue)',marginRight:8}}/>Đăng ký bán thiết bị
              </h2>
              <p style={{color:'var(--text-sub)',marginBottom:24}}>Điền thông tin bên dưới, chúng tôi sẽ liên hệ định giá và thu mua.</p>
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label className="form-label">Tên sản phẩm <span className="req">*</span></label>
                  <div className="input-wrap"><i className="input-icon fas fa-box"/>
                    <input className="form-control" placeholder="VD: iPhone 13 Pro Max" required {...f('product_name')}/>
                  </div>
                </div>
                <div className="form-row-2">
                  <div className="form-group"><label className="form-label">Hãng</label>
                    <div className="input-wrap"><i className="input-icon fas fa-industry"/>
                      <input className="form-control" placeholder="Apple, Samsung..." {...f('brand')}/></div></div>
                  <div className="form-group"><label className="form-label">Model</label>
                    <div className="input-wrap"><i className="input-icon fas fa-tag"/>
                      <input className="form-control" placeholder="iPhone 13 PM 256GB" {...f('model_name')}/></div></div>
                </div>
                <div className="form-group">
                  <label className="form-label">Mô tả tình trạng máy</label>
                  <textarea className="form-control no-icon" rows={3} style={{padding:'10px 12px',resize:'vertical'}}
                    placeholder="Máy đẹp bao nhiêu %, pin bao nhiêu %, còn bảo hành không..." {...f('condition_desc')}/>
                </div>
                <div className="form-group">
                  <label className="form-label">Giá mong muốn (₫)</label>
                  <div className="input-wrap"><i className="input-icon fas fa-money-bill"/>
                    <input className="form-control" type="number" placeholder="Để trống nếu muốn thỏa thuận" {...f('expected_price')}/>
                  </div>
                </div>
                <h4 style={{fontFamily:"'Lexend',sans-serif",fontWeight:700,margin:'20px 0 12px',paddingTop:16,borderTop:'1px solid var(--gray-200)'}}>Thông tin liên hệ</h4>
                <div className="form-row-2">
                  <div className="form-group"><label className="form-label">Họ tên <span className="req">*</span></label>
                    <div className="input-wrap"><i className="input-icon fas fa-user"/>
                      <input className="form-control" placeholder="Nguyễn Văn A" required {...f('contact_name')}/></div></div>
                  <div className="form-group"><label className="form-label">Số điện thoại <span className="req">*</span></label>
                    <div className="input-wrap"><i className="input-icon fas fa-phone"/>
                      <input className="form-control" placeholder="0987654321" required {...f('contact_phone')}/></div></div>
                </div>
                <div className="form-group">
                  <label className="form-label">Email</label>
                  <div className="input-wrap"><i className="input-icon fas fa-envelope"/>
                    <input className="form-control" type="email" placeholder="email@example.com" {...f('contact_email')}/>
                  </div>
                </div>
                <button type="submit" className="btn btn-primary btn-lg w-full" disabled={submitting}>
                  {submitting?'Đang gửi...':<><i className="fas fa-paper-plane"/> Gửi yêu cầu bán</>}
                </button>
              </form>
            </div>

            <div className="sell-info-card">
              <h3><i className="fas fa-info-circle" style={{marginRight:8}}/>Quy trình thu mua</h3>
              {[['Gửi thông tin','Điền form bên cạnh để đăng ký'],['Nhận báo giá','Chúng tôi liên hệ trong 24h'],['Kiểm tra máy','Mang thiết bị đến cửa hàng gần nhất'],['Nhận tiền ngay','Thanh toán tiền mặt hoặc chuyển khoản']].map(([t,d],i)=>(
                <div key={t} className="sell-step">
                  <div className="sell-step-num">{i+1}</div>
                  <div className="sell-step-text"><strong>{t}</strong><span>{d}</span></div>
                </div>
              ))}
              <div style={{background:'rgba(255,255,255,.08)',borderRadius:'var(--radius)',padding:16,marginTop:20}}>
                <p style={{fontSize:'.85rem',color:'rgba(255,255,255,.8)',marginBottom:8}}>Hoặc gọi trực tiếp:</p>
                <a href="tel:0795507777" style={{color:'var(--cyan)',fontWeight:700,fontSize:'1rem'}}>0795 507 777</a>
              </div>
            </div>
          </div>
        )}
      </div>
    </PageLayout>
  )
}
