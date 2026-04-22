// pages/Home.jsx
import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { PageLayout, ProductCard } from '../components/Layout'
import api, { formatPrice } from '../utils/api'
import { useCart } from '../context/CartContext'
import toast from 'react-hot-toast'

export default function Home() {
  const [categories, setCategories] = useState([])
  const [featured, setFeatured] = useState([])
  const [newProds, setNewProds] = useState([])
  const { addToCart } = useCart()
  const navigate = useNavigate()

  useEffect(() => {
    api.get('/categories').then(r => setCategories(r.data)).catch(() => {})
    api.get('/products?featured=1&per_page=8').then(r => setFeatured(r.data.products)).catch(() => {})
    api.get('/products?per_page=8&sort=newest').then(r => setNewProds(r.data.products)).catch(() => {})
  }, [])

  const handleAddCart = async (id) => {
    try { await addToCart(id); toast.success('Đã thêm vào giỏ hàng!') }
    catch (e) { toast.error(e.response?.data?.error || 'Lỗi thêm giỏ hàng'); if (!localStorage.getItem('token')) navigate('/login') }
  }

  return (
    <PageLayout>
      {/* Hero */}
      <section className="hero">
        <div className="container">
          <div className="hero-inner">
            <div className="hero-text">
              <span className="hero-sub"><i className="fas fa-award"/> Nền tảng mua bán #1 Việt Nam</span>
              <h1 className="hero-title">Mua của người chán<br/><span>Bán cho người cần</span></h1>
              <p className="hero-desc">Đồ công nghệ cao cấp đã qua sử dụng – kiểm tra 100 điểm, bảo hành uy tín, đổi trả 7 ngày.</p>
              <div className="hero-btns">
                <Link to="/products" className="btn btn-primary btn-lg"><i className="fas fa-shopping-bag"/> Mua ngay</Link>
                <Link to="/sell" className="btn btn-ghost btn-lg"><i className="fas fa-hand-holding-usd"/> Muốn bán</Link>
              </div>
            </div>
            <div className="hero-cards">
              {[
                { icon:'fab fa-apple', sub:'Sản phẩm nổi bật', name:'iPhone 14 Pro Max', price:'22.500.000 ₫' },
                { icon:'fas fa-laptop', sub:'Laptop cao cấp', name:'MacBook Pro M2', price:'28.000.000 ₫' },
                { icon:'fas fa-mobile-alt', sub:'Android flagship', name:'Galaxy S23 Ultra', price:'18.500.000 ₫' },
              ].map(c => (
                <div key={c.name} className="hero-card">
                  <div className="hero-card-icon"><i className={c.icon}/></div>
                  <div className="hero-card-info">
                    <span>{c.sub}</span>
                    <strong>{c.name}</strong>
                    <em>{c.price}</em>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <div className="features-strip">
        <div className="container">
          <div className="features-grid">
            {[['fas fa-shield-alt','Kiểm tra 100 điểm','Đảm bảo chất lượng'],['fas fa-undo-alt','Đổi trả 7 ngày','Không phát sinh chi phí'],['fas fa-truck','Giao hàng toàn quốc','Đóng gói an toàn'],['fas fa-certificate','Bảo hành chính hãng','Minh bạch, uy tín'],['fas fa-headset','Hỗ trợ 24/7','Tư vấn tận tâm']].map(([ic,t,s]) => (
              <div key={t} className="feature-item">
                <i className={ic}/>
                <div><strong>{t}</strong><span>{s}</span></div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Categories */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title"><i className="fas fa-th-large" style={{color:'var(--blue)'}}/>Danh mục sản phẩm</h2>
            <Link to="/products" className="view-all">Xem tất cả <i className="fas fa-arrow-right"/></Link>
          </div>
          <div className="cats-grid">
            {categories.map(c => (
              <Link key={c.id} to={`/products?category=${c.slug}`} className="cat-card">
                <div className="cat-card-icon"><i className={c.icon}/></div>
                <span>{c.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured */}
      {featured.length > 0 && (
        <section className="section" style={{background:'#fff',padding:'44px 0'}}>
          <div className="container">
            <div className="section-header">
              <h2 className="section-title"><i className="fas fa-fire" style={{color:'var(--red)'}}/>Sản phẩm nổi bật</h2>
              <Link to="/products?featured=1" className="view-all">Xem tất cả <i className="fas fa-arrow-right"/></Link>
            </div>
            <div className="products-grid">
              {featured.map(p => <ProductCard key={p.id} product={p} onAddCart={handleAddCart}/>)}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-inner">
            <div className="cta-text">
              <h2>Bạn có đồ công nghệ muốn bán?</h2>
              <p>Thu mua tất cả thiết bị công nghệ đã qua sử dụng với giá tốt nhất. Liên hệ ngay để định giá miễn phí!</p>
              <div className="cta-phones">
                <a href="tel:0795507777" className="cta-phone-btn">
                  <i className="fas fa-phone-alt"/><div><span>Thu mua</span><strong>0795 507 777</strong></div>
                </a>
                <Link to="/sell" className="cta-phone-btn">
                  <i className="fas fa-hand-holding-usd"/><div><span>Gửi yêu cầu online</span><strong>Miễn phí</strong></div>
                </Link>
              </div>
            </div>
            <div className="floating-icons">
              {['fab fa-apple','fas fa-laptop','fas fa-mobile-alt'].map(ic => (
                <div key={ic} className="float-icon"><i className={ic}/></div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* New */}
      {newProds.length > 0 && (
        <section className="section">
          <div className="container">
            <div className="section-header">
              <h2 className="section-title"><i className="fas fa-clock" style={{color:'var(--blue)'}}/>Mới nhập về</h2>
              <Link to="/products?sort=newest" className="view-all">Xem tất cả <i className="fas fa-arrow-right"/></Link>
            </div>
            <div className="products-grid">
              {newProds.map(p => <ProductCard key={p.id} product={p} onAddCart={handleAddCart}/>)}
            </div>
          </div>
        </section>
      )}
    </PageLayout>
  )
}
