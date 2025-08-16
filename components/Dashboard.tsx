// components/Dashboard.tsx
import React, { useState, useEffect } from 'react'
import './Dashboard.css'

interface User {
  email: string
  name: string
}

interface DashboardProps {
  user: User | null
  onLogout: () => void
}

interface Product {
  id: string
  name: string
  price: number
  originalPrice?: number
  discount?: number
  image: string
  category: string
  rating: number
  reviews: number
  inStock: boolean
  isNew?: boolean
  isSale?: boolean
}

interface Category {
  id: string
  name: string
  icon: string
}

const Dashboard: React.FC<DashboardProps> = ({ user, onLogout }) => {
  const [products, setProducts] = useState<Product[]>([])
  const [categories] = useState<Category[]>([
    { id: 'appliances', name: 'Appliances', icon: '🏠' },
    { id: 'phones-tablets', name: 'Phones & Tablets', icon: '📱' },
    { id: 'health-beauty', name: 'Health & Beauty', icon: '💄' },
    { id: 'home-office', name: 'Home & Office', icon: '🏢' },
    { id: 'electronics', name: 'Electronics', icon: '💻' },
    { id: 'supermarket', name: 'Supermarket', icon: '🛒' },
    { id: 'computing', name: 'Computing', icon: '🖥️' },
    { id: 'baby-products', name: 'Baby Products', icon: '👶' },
    { id: 'gaming', name: 'Gaming', icon: '🎮' }
  ])
  
  const [searchTerm, setSearchTerm] = useState('')
  const [cartCount, setCartCount] = useState(3)
  const [loading, setLoading] = useState(true)

  // Mock products data
  useEffect(() => {
    const mockProducts: Product[] = [
      {
        id: '1',
        name: 'Hot TWS Bluetooth 5.0 Wireless Earbuds',
        price: 45.99,
        originalPrice: 89.99,
        discount: 49,
        image: 'https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=300&h=300&fit=crop',
        category: 'electronics',
        rating: 4.5,
        reviews: 234,
        inStock: true,
        isSale: true
      },
      {
        id: '2',
        name: 'Premium Coffee Maker Machine',
        price: 159.99,
        originalPrice: 199.99,
        discount: 20,
        image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=300&h=300&fit=crop',
        category: 'appliances',
        rating: 4.8,
        reviews: 156,
        inStock: true,
        isSale: true
      },
      {
        id: '3',
        name: 'Smartphone 128GB - Latest Model',
        price: 599.99,
        image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=300&h=300&fit=crop',
        category: 'phones-tablets',
        rating: 4.7,
        reviews: 892,
        inStock: true,
        isNew: true
      },
      {
        id: '4',
        name: 'Organic Skincare Set - Natural Glow',
        price: 79.99,
        originalPrice: 120.00,
        discount: 33,
        image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=300&h=300&fit=crop',
        category: 'health-beauty',
        rating: 4.6,
        reviews: 445,
        inStock: true,
        isSale: true
      },
      {
        id: '5',
        name: 'Gaming Mechanical Keyboard RGB',
        price: 129.99,
        image: 'https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=300&h=300&fit=crop',
        category: 'gaming',
        rating: 4.9,
        reviews: 678,
        inStock: true,
        isNew: true
      },
      {
        id: '6',
        name: 'Baby Monitor with Night Vision',
        price: 89.99,
        originalPrice: 129.99,
        discount: 31,
        image: 'https://images.unsplash.com/photo-1544376798-89d0e5a820ac?w=300&h=300&fit=crop',
        category: 'baby-products',
        rating: 4.4,
        reviews: 223,
        inStock: true
      }
    ]
    
    setTimeout(() => {
      setProducts(mockProducts)
      setLoading(false)
    }, 1000)
  }, [])

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to logout?')) {
      onLogout()
    }
  }

  const addToCart = (productId: string) => {
    setCartCount(prev => prev + 1)
    console.log('Added product to cart:', productId)
  }

  if (loading) {
    return <div className="dashboard-loading">Loading Haaj-Good Store...</div>
  }

  return (
    <div className="ecommerce-dashboard">
      {/* Header */}
      <header className="header">
        <div className="header-container">
          <div className="logo">
            <h1>Haaj-Good</h1>
          </div>
          
          <div className="search-bar">
            <input
              type="text"
              placeholder="Search products, brands and categories"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button className="search-btn">Search</button>
          </div>
          
          <div className="header-actions">
            <div className="account-info">
              <span>Hi, {user?.name || 'User'}</span>
            </div>
            <div className="help-center">Help</div>
            <div className="cart" onClick={() => console.log('Cart clicked')}>
              <span>Cart</span>
              <span className="cart-count">{cartCount}</span>
            </div>
            <button className="logout-btn" onClick={handleLogout}>Logout</button>
          </div>
        </div>
      </header>

      <div className="main-content">
        {/* Sidebar */}
        <aside className="sidebar">
          <div className="categories">
            {categories.map(category => (
              <div key={category.id} className="category-item">
                <span className="category-icon">{category.icon}</span>
                <span className="category-name">{category.name}</span>
              </div>
            ))}
          </div>
        </aside>

        {/* Main Area */}
        <main className="main-area">
          {/* Hero Banner */}
          <div className="hero-section">
            <div className="main-banner">
              <div className="banner-content">
                <div className="offer-badge">2999</div>
                <h2>Headsets & Earbuds Bonus this MONTH</h2>
                <p>December</p>
                <div className="product-showcase">
                  <div className="product-circle">
                    <span>Slim & Trendy</span>
                    <span>9,999</span>
                  </div>
                  <div className="product-info">
                    <span>Jean Jacket</span>
                    <span>9,999</span>
                  </div>
                </div>
              </div>
              <div className="banner-image">
                <img src="https://images.unsplash.com/photo-1484704849700-f032a568e944?w=400&h=300&fit=crop" alt="Fashion Banner" />
              </div>
            </div>
            
            <div className="side-banner">
              <div className="store-banner">
                <h3>HAAJ STORE GOOD</h3>
              </div>
              <div className="call-to-order">
                <div className="phone-icon">📞</div>
                <div>
                  <div>Call To Order</div>
                  <div>0907-777-7777</div>
                </div>
              </div>
              <div className="sell-banner">
                <div>Sell on Jumia</div>
              </div>
            </div>
          </div>

          {/* Promotional Banners */}
          <div className="promo-banners">
            <div className="promo-item awoof">
              <div className="promo-content">
                <h4>Awoof This Month</h4>
                <p>Up to 80% discount</p>
              </div>
            </div>
            <div className="promo-item clearance">
              <div className="promo-content">
                <h4>Clearance Sale</h4>
                <p>Big clearance Saturday</p>
              </div>
            </div>
            <div className="promo-item buy2get1">
              <div className="promo-content">
                <h4>BUY 2 GET 1 FOR 1</h4>
              </div>
            </div>
            <div className="promo-item jumia-food">
              <div className="promo-content">
                <h4>JUMIA FOOD</h4>
                <p>Free delivery</p>
              </div>
            </div>
            <div className="promo-item buy-items">
              <div className="promo-content">
                <h4>BUY 4 ITEMS GET 1</h4>
              </div>
            </div>
            <div className="promo-item laptops">
              <div className="promo-content">
                <h4>Laptop your way</h4>
              </div>
            </div>
            <div className="promo-item gadgets">
              <div className="promo-content">
                <h4>Hot tech Gadgets</h4>
              </div>
            </div>
            <div className="promo-item gaming">
              <div className="promo-content">
                <h4>Gaming Chairs</h4>
              </div>
            </div>
          </div>

          {/* Flash Sales */}
          <div className="flash-sales">
            <div className="flash-header">
              <h3>⚡ Flash Sales</h3>
              <div className="timer">Time Left: 23:45:12</div>
              <a href="#" className="see-all">SEE ALL →</a>
            </div>
            
            <div className="products-grid">
              {products.map(product => (
                <div key={product.id} className="product-card">
                  <div className="product-image">
                    <img src={product.image} alt={product.name} />
                    {product.discount && (
                      <div className="discount-badge">-{product.discount}%</div>
                    )}
                    {product.isNew && (
                      <div className="new-badge">NEW</div>
                    )}
                  </div>
                  
                  <div className="product-info">
                    <h4 className="product-name">{product.name}</h4>
                    <div className="product-price">
                      <span className="current-price">₦{product.price.toLocaleString()}</span>
                      {product.originalPrice && (
                        <span className="original-price">₦{product.originalPrice.toLocaleString()}</span>
                      )}
                    </div>
                    
                    <div className="product-rating">
                      <div className="stars">
                        {'★'.repeat(Math.floor(product.rating))}
                        {'☆'.repeat(5 - Math.floor(product.rating))}
                      </div>
                      <span className="rating-text">({product.reviews})</span>
                    </div>
                    
                    <button 
                      className="add-to-cart-btn"
                      onClick={() => addToCart(product.id)}
                      disabled={!product.inStock}
                    >
                      {product.inStock ? 'Add to Cart' : 'Out of Stock'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}

export default Dashboard