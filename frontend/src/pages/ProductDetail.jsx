
import { useState, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { PageLayout, Breadcrumb, ProductCard, LoadingSpinner } from '../components/Layout'
import api, { formatPrice, conditionLabel, firstImage } from '../utils/api'
import { useCart } from '../context/CartContext'
import toast from 'react-hot-toast'

export default function ProductDetail() {
  const { slug } = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [mainImg, setMainImg] = useState(0)
  const { addToCart } = useCart()
  const navigate = useNavigate()

  useEffect(() => {
    setLoading(true)
    api.get(`/products/${slug}`).then(r => { setProduct(r.data); setMainImg(0) }).catch(() => navigate('/products')).finally(() => setLoading(false))
  }, [slug])

  if (loading) return <PageLayout><LoadingSpinner/></PageLayout>
  if (!product) return null

  const { name, price, original_price, images=[], specs={}, stock, description, condition_grade, brand, is_featured, related=[], cat_name, cat_slug } = product
  const disc = original_price&&original_price>price?Math.round((1-price/original_price)*100):0
  const cond = conditionLabel(condition_grade)
  const imgs = images.length ? images : ['/no-image.jpg']

  const handleAdd = async () => {
    if (!localStorage.getItem('token')) { navigate('/login'); return }
    try { await addToCart(product.id); toast.success('Đã thêm vào giỏ hàng!') }
    catch (e) { toast.error(e.response?.data?.error||'Lỗi') }
  }

  return (
    <PageLayout>
      <Breadcrumb items={[
        ...(cat_name?[{label:cat_name,href:`/products?category=${cat_slug}`}]:[]),
        {label: name.substring(0,40)+'...'}
      ]}/>
      <div className="container">
        <div className="product-detail">
          {/* Gallery */}
          <div>
            <div className="gallery-main">
              <img src={`/${imgs[mainImg]}`} alt={name} onError={e=>e.target.src='/no-image.jpg'}/>
            </div>
            {imgs.length>1 && (
              <div className="gallery-thumbs">
                {imgs.map((img,i) => (
                  <div key={i} className={`gallery-thumb${i===mainImg?' active':''}`} onClick={()=>setMainImg(i)}>
                    <img src={`/${img}`} alt="" onError={e=>e.target.src='/no-image.jpg'}/>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div>
            <div style={{display:'flex',gap:8,flexWrap:'wrap',marginBottom:10}}>
              <span className={`badge ${cond.cls}`}>{cond.label}</span>
              {brand&&<span className="badge badge-secondary">{brand}</span>}
              {is_featured&&<span className="badge badge-warning"><i className="fas fa-fire"/> HOT</span>}
              {disc>0&&<span className="badge badge-danger">Giảm {disc}%</span>}
            </div>
            <h1 style={{fontFamily:"'Lexend',sans-serif",fontSize:'1.4rem',fontWeight:800,lineHeight:1.3,color:'var(--navy)',marginBottom:14}}>{name}</h1>

            <div className="price-box">
              <div className="price-main">{formatPrice(price)}</div>
              {original_price&&<><div className="price-old-detail">Giá gốc: {formatPrice(original_price)}</div>
              {disc>0&&<div className="price-save"><i className="fas fa-tag"/> Tiết kiệm: {formatPrice(original_price-price)}</div>}</>}
            </div>

            {Object.keys(specs).length>0 && (
              <table className="specs-table">
                <tbody>
                  {Object.entries(specs).map(([k,v]) => (
                    <tr key={k}><td>{k}</td><td>{v}</td></tr>
                  ))}
                </tbody>
              </table>
            )}

            <div style={{marginBottom:20,padding:'10px 14px',background:'var(--gray-50)',borderRadius:8,display:'flex',alignItems:'center',gap:8}}>
              {stock>0 ? (<><i className="fas fa-check-circle" style={{color:'var(--green)'}}/><span style={{color:'var(--green)',fontWeight:700}}>Còn hàng ({stock} chiếc)</span></>)
                       : (<><i className="fas fa-times-circle" style={{color:'var(--red)'}}/><span style={{color:'var(--red)',fontWeight:700}}>Hết hàng</span></>)}
            </div>

            <div className="action-btns-row">
              <button className="btn btn-primary btn-lg" style={{flex:1}} onClick={handleAdd} disabled={stock===0}>
                <i className="fas fa-cart-plus"/> Thêm giỏ hàng
              </button>
              <Link to="/cart" className="btn btn-danger btn-lg" style={{flex:1}} onClick={handleAdd}>
                <i className="fas fa-bolt"/> Mua ngay
              </Link>
            </div>

            <div style={{display:'flex',gap:16,marginTop:20,paddingTop:16,borderTop:'1px solid var(--gray-200)',flexWrap:'wrap'}}>
              {[['fas fa-shield-alt','Bảo hành 3 tháng'],['fas fa-undo','Đổi trả 7 ngày'],['fas fa-truck','Giao toàn quốc']].map(([ic,t]) => (
                <span key={t} style={{display:'flex',alignItems:'center',gap:6,fontSize:'.82rem',color:'var(--text-sub)'}}>
                  <i className={ic} style={{color:'var(--blue)'}}/> {t}
                </span>
              ))}
            </div>
          </div>
        </div>

        {description && (
          <div style={{background:'#fff',borderRadius:'var(--radius)',padding:28,marginTop:24,boxShadow:'var(--shadow-sm)',border:'1px solid var(--gray-200)'}}>
            <h3 style={{fontFamily:"'Lexend',sans-serif",fontWeight:800,fontSize:'1.1rem',color:'var(--navy)',marginBottom:14}}>
              <i className="fas fa-align-left" style={{color:'var(--blue)',marginRight:8}}/>Mô tả sản phẩm
            </h3>
            <div style={{fontSize:'.92rem',lineHeight:1.8,whiteSpace:'pre-line'}}>{description}</div>
          </div>
        )}

        {related.length>0 && (
          <div className="section">
            <div className="section-header">
              <h2 className="section-title"><i className="fas fa-layer-group" style={{color:'var(--blue)'}}/>Sản phẩm liên quan</h2>
            </div>
            <div className="products-grid">
              {related.map(p => <ProductCard key={p.id} product={p} onAddCart={id=>addToCart(id).then(()=>toast.success('Đã thêm!')).catch(()=>navigate('/login'))}/>)}
            </div>
          </div>
        )}
      </div>
    </PageLayout>
  )
}
