import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import api from '../../utils/api'

const fmt = n => new Intl.NumberFormat('vi-VN', { style:'currency', currency:'VND' }).format(n)

const STATUS = {
  pending:{l:'Chờ xác nhận',c:'badge-warning'}, confirmed:{l:'Đã xác nhận',c:'badge-info'},
  shipping:{l:'Đang giao',c:'badge-primary'}, delivered:{l:'Đã giao',c:'badge-success'},
  cancelled:{l:'Đã hủy',c:'badge-danger'}, returned:{l:'Đã trả',c:'badge-secondary'}
}

export default function Dashboard() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/admin/dashboard').then(r=>setData(r.data)).catch(()=>{}).finally(()=>setLoading(false))
  }, [])

  if (loading) return <div className="loading-wrap"><div className="spinner"/></div>
  if (!data) return null

  return (
    <>
      <div className="page-header">
        <div>
          <h1 className="page-title"><i className="fas fa-tachometer-alt"/> Dashboard</h1>
          <p style={{fontSize:'.83rem',color:'var(--text-sub)',marginTop:4}}>Tổng quan hệ thống TechSecond</p>
        </div>
        <Link to="/admin/products/add" className="btn btn-primary"><i className="fas fa-plus"/> Thêm sản phẩm</Link>
      </div>

      {/* Stats */}
      <div className="stats-grid">
        {[
          { cls:'s-revenue', icon:'fas fa-money-bill-wave', label:'Doanh thu', value:fmt(data.revenue), sub:'Đơn đã giao' },
          { cls:'s-orders',  icon:'fas fa-clipboard-list',  label:'Tổng đơn',  value:data.orders, sub:`${data.pending_orders} chờ xử lý` },
          { cls:'s-products',icon:'fas fa-box',             label:'Sản phẩm',  value:data.products, sub:'Đang bán' },
          { cls:'s-users',   icon:'fas fa-users',           label:'Người dùng',value:data.users, sub:'Tài khoản thành viên' },
        ].map(s => (
          <div key={s.label} className={`stat-card ${s.cls}`}>
            <div className="stat-icon"><i className={s.icon}/></div>
            <div>
              <p className="stat-label">{s.label}</p>
              <h3 className="stat-value">{s.value}</h3>
              <p style={{fontSize:'.75rem',color:'var(--text-sub)',marginTop:5,fontWeight: s.cls==='s-orders'&&data.pending_orders>0?'700':'400',color: s.cls==='s-orders'&&data.pending_orders>0?'var(--accent)':'var(--text-sub)'}}>{s.sub}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div style={{display:'flex',gap:10,marginBottom:24,flexWrap:'wrap'}}>
        <Link to="/admin/products/add" className="btn btn-primary btn-sm"><i className="fas fa-plus-circle"/> Thêm sản phẩm</Link>
        <Link to="/admin/orders?status=pending" className="btn btn-sm" style={{background:'var(--accent)',color:'#fff'}}><i className="fas fa-clock"/> Đơn chờ ({data.pending_orders})</Link>
        <Link to="/admin/sell-requests?status=pending" className="btn btn-sm" style={{background:'var(--blue-l)',color:'#fff'}}><i className="fas fa-hand-holding-usd"/> Yêu cầu bán ({data.pending_sells})</Link>
        <Link to="/admin/users" className="btn btn-secondary btn-sm"><i className="fas fa-users"/> Quản lý users</Link>
      </div>

      {/* Recent Orders */}
      <div className="admin-card">
        <div className="admin-card-header">
          <h3><i className="fas fa-clock" style={{color:'var(--accent)',marginRight:6}}/>Đơn hàng gần đây</h3>
          <Link to="/admin/orders" className="btn btn-secondary btn-sm">Xem tất cả</Link>
        </div>
        <div style={{overflowX:'auto'}}>
          <table className="admin-table">
            <thead>
              <tr><th>Mã đơn</th><th>Khách hàng</th><th>Tổng tiền</th><th>Thanh toán</th><th>Trạng thái</th><th>Ngày đặt</th></tr>
            </thead>
            <tbody>
              {data.recent_orders?.length === 0 && (
                <tr><td colSpan={6} style={{textAlign:'center',padding:'40px',color:'var(--text-sub)'}}>Chưa có đơn hàng nào</td></tr>
              )}
              {data.recent_orders?.map(o => {
                const st = STATUS[o.status]||{l:o.status,c:'badge-secondary'}
                const pm = {cod:'COD',bank_transfer:'Chuyển khoản',momo:'MoMo'}[o.payment_method]||'COD'
                return (
                  <tr key={o.id}>
                    <td><span style={{fontFamily:"'Lexend',sans-serif",fontWeight:700,color:'var(--blue)'}}>{o.order_code}</span></td>
                    <td><strong>{o.shipping_name}</strong><br/><small style={{color:'var(--text-sub)'}}>{o.shipping_phone}</small></td>
                    <td className="text-price">{fmt(o.total_amount)}</td>
                    <td><span className="badge badge-secondary">{pm}</span></td>
                    <td><span className={`badge ${st.c}`}>{st.l}</span></td>
                    <td style={{fontSize:'.8rem',color:'var(--text-sub)'}}>{new Date(o.created_at).toLocaleDateString('vi-VN')}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </>
  )
}
