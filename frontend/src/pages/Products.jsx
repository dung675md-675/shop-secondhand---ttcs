// pages/Products.jsx
import { useState, useEffect } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { PageLayout, ProductCard, Breadcrumb, Pagination, LoadingSpinner } from '../components/Layout'
import api from '../utils/api'
import { useCart } from '../context/CartContext'
import toast from 'react-hot-toast'

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [data, setData] = useState({ products:[], total:0, total_pages:1 })
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const { addToCart } = useCart()
  const navigate = useNavigate()

  const page = parseInt(searchParams.get('page')||'1')
  const cat = searchParams.get('category')||''
  const q = searchParams.get('q')||''
  const sort = searchParams.get('sort')||'newest'
  const cond = searchParams.get('condition')||''

  useEffect(() => { api.get('/categories').then(r=>setCategories(r.data)).catch(()=>{}) }, [])

  useEffect(() => {
    setLoading(true)
    const params = new URLSearchParams({ page, per_page:12, sort })
    if (cat) params.set('category', cat)
    if (q)   params.set('q', q)
    if (cond) params.set('condition', cond)
    if (searchParams.get('featured')) params.set('featured', '1')
    api.get(`/products?${params}`).then(r=>setData(r.data)).catch(()=>{}).finally(()=>setLoading(false))
  }, [searchParams])

  const setParam = (key, val) => {
    const p = new URLSearchParams(searchParams)
    if (val) p.set(key, val); else p.delete(key)
    p.delete('page')
    setSearchParams(p)
  }

  const handleAddCart = async (id) => {
    try { await addToCart(id); toast.success('Đã thêm vào giỏ hàng!') }
    catch { navigate('/login') }
  }

  return (
    <PageLayout>
      <Breadcrumb items={[{ label: cat ? categories.find(c=>c.slug===cat)?.name||'Sản phẩm' : 'Tất cả sản phẩm' }]} />
      <div className="container">
        <div className="shop-layout">
          {/* Sidebar */}
          <aside className="shop-sidebar">
            <div className="sidebar-sec">
              <p className="sidebar-title">Danh mục</p>
              <div className={`sidebar-cat${!cat?' active':''}`} onClick={()=>setParam('category','')}>
                <i className="fas fa-th-large"/> Tất cả sản phẩm
              </div>
              {categories.map(c => (
                <div key={c.id} className={`sidebar-cat${cat===c.slug?' active':''}`} onClick={()=>setParam('category',c.slug)}>
                  <i className={c.icon}/> {c.name}
                </div>
              ))}
            </div>
            <div className="sidebar-sec">
              <p className="sidebar-title">Tình trạng</p>
              {[['like_new','✨ Như mới'],['good','👍 Tốt'],['fair','👌 Khá'],['acceptable','✅ Còn dùng']].map(([k,v]) => (
                <label key={k} className="filter-label">
                  <input type="checkbox" checked={cond===k} onChange={e=>setParam('condition',e.target.checked?k:'')} />
                  {v}
                </label>
              ))}
            </div>
          </aside>

          {/* Main */}
          <div>
            <div className="shop-toolbar">
              <span style={{fontSize:'.88rem',color:'var(--text-sub)'}}>
                {q ? <><strong>{data.total}</strong> kết quả cho "<em>{q}</em>"</> : <><strong>{data.products.length}</strong> / <strong>{data.total}</strong> sản phẩm</>}
              </span>
              <select className="sort-select" value={sort} onChange={e=>setParam('sort',e.target.value)}>
                <option value="newest">Mới nhất</option>
                <option value="price_asc">Giá tăng dần</option>
                <option value="price_desc">Giá giảm dần</option>
                <option value="popular">Phổ biến nhất</option>
              </select>
            </div>

            {loading ? <LoadingSpinner /> : data.products.length > 0 ? (<>
              <div className="products-grid">
                {data.products.map(p => <ProductCard key={p.id} product={p} onAddCart={handleAddCart}/>)}
              </div>
              <Pagination current={page} total={data.total_pages} onChange={p=>setParam('page',p)}/>
            </>) : (
              <div className="empty-state">
                <i className="fas fa-search"/>
                <h3>Không tìm thấy sản phẩm</h3>
                <p>Thử thay đổi bộ lọc hoặc từ khóa</p>
                <button className="btn btn-primary" onClick={()=>setSearchParams({})}>Xem tất cả</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </PageLayout>
  )
}
