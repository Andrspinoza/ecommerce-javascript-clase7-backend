import React, { useState, useEffect } from 'react';
import { ShoppingCart, Flame, Search, Utensils, Coffee, Pizza, ArrowRight, Plus } from 'lucide-react';
import './index.css';

// -- COMPONENTES --

const Navbar = ({ cartCount }) => (
  <nav className="navbar">
    <div className="container navbar-container">
      <a href="#" className="nav-logo">
        <Flame color="#F56E0F" size={32} />
        Tu<span className="gradient-text">Sazón</span>
      </a>
      <div className="nav-links">
        <a href="#" className="nav-item active">Inicio</a>
        <a href="#menu" className="nav-item">Menú</a>
        <a href="#nosotros" className="nav-item">Nosotros</a>
        <a href="#contacto" className="nav-item">Contacto</a>
      </div>
      <button className="nav-cart" title="Ver Carrito">
        <ShoppingCart size={20} />
        {cartCount > 0 && (
          <span style={{ 
            position: 'absolute', top: -5, right: -5, 
            background: '#ff3b30', fontSize: '12px', 
            borderRadius: '50%', width: '20px', height: '20px', 
            display: 'flex', alignItems: 'center', justifyContent: 'center' 
          }}>{cartCount}</span>
        )}
      </button>
    </div>
  </nav>
);

const Hero = () => (
  <section className="hero container">
    <h1>El Sabor Que Despierta<br />Tus <span className="gradient-text">Sentidos</span></h1>
    <p>Descubre nuestra exquisita selección de comidas, bebidas y postres preparados con los mejores ingredientes y la pasión de siempre.</p>
    <a href="#menu" className="btn-primary">
      Ver Menú <ArrowRight size={20} />
    </a>
  </section>
);

const ProductCard = ({ product, onAddToCart }) => {
  // Arreglo de imagenes de comida aleatorias y deliciosas de Unsplash
  const foodImages = [
    'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&q=80', // Ensalada/Sano
    'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500&q=80', // Pizza
    'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=500&q=80', // Comida asiatica/Carne
    'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=500&q=80', // Pasta
    'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500&q=80', // Hamburguesa
    'https://images.unsplash.com/photo-1544148103-0773bf10d330?w=500&q=80', // Bebida/Jugo
  ];

  // Asignar imagen basada en el id para que sea consistente
  const imageIndex = parseInt(product.id || 0) % foodImages.length;
  const imageUrl = foodImages[imageIndex];

  return (
    <div className="product-card">
      <div className="product-badge">Top Ventas</div>
      <div className="product-image-container">
        <img 
          src={imageUrl} 
          alt={product.name} 
          onError={(e) => { e.target.src = 'https://placehold.co/400x300/1a1a1e/F56E0F?text=TuSazon' }}
        />
      </div>
      <div className="product-info">
        <h3 className="product-title">{product.name}</h3>
        <p className="product-desc">{product.description || 'Delicioso producto preparado al instante con ingredientes frescos.'}</p>
        <div className="product-footer">
          <span className="product-price">${parseFloat(product.price).toFixed(2)}</span>
          <button className="add-to-cart-btn" onClick={() => onAddToCart(product)} title="Agregar al carrito">
            <Plus size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

const Footer = () => (
  <footer>
    <div className="container">
      <div className="footer-content">
        <div className="footer-brand">
          <h2><Flame color="#F56E0F" size={28} /> Tu<span className="gradient-text">Sazón</span></h2>
          <p>Llevando los mejores sabores a tu mesa. Calidad y pasión en cada bocado.</p>
        </div>
        <div>
          <h3 style={{ marginBottom: '15px' }}>Enlaces</h3>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '8px' }}>Menú</p>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '8px' }}>Nosotros</p>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '8px' }}>Contacto</p>
        </div>
      </div>
      <div className="footer-bottom">
        &copy; {new Date().getFullYear()} TuSazón. Todos los derechos reservados.
      </div>
    </div>
  </footer>
);

// -- MAIN APP --

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch('https://eccomerce-javascript.onrender.com/api/products');
        if (!response.ok) throw new Error('Error al obtener los productos');
        const data = await response.json();
        // Filtramos items invalidos devueltos por la api de prueba
        const validProducts = data.filter(p => p.name && p.name !== 'string' && parseFloat(p.price) > 0);
        setProducts(validProducts);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const handleAddToCart = (product) => {
    setCart([...cart, product]);
    // Optional: add a small toast notification here
  };

  return (
    <>
      <Navbar cartCount={cart.length} />
      
      <main>
        <Hero />
        
        <section id="menu" className="products-section container">
          <div className="section-header">
            <h2 className="section-title">Nuestro <span className="gradient-text">Menú Especial</span></h2>
          </div>

          {loading && (
            <div className="loading-container">
              <div className="loader"></div>
              <p>Preparando los platillos...</p>
            </div>
          )}

          {error && (
            <div className="error-container">
              <h3>Oops! Algo salió mal</h3>
              <p>{error}</p>
            </div>
          )}

          {!loading && !error && (
            <div className="products-grid">
              {products.map(product => (
                <ProductCard 
                  key={product.id} 
                  product={product} 
                  onAddToCart={handleAddToCart}
                />
              ))}
            </div>
          )}
        </section>
      </main>

      <Footer />
    </>
  );
}

export default App;
