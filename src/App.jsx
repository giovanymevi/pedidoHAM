import { useState, useEffect } from 'react';
import './App.css';
import { ShoppingCart, Plus, Minus, Trash2, Phone, Flame, Star, Beef, Crown, X } from 'lucide-react';

// IMPORTAR IMÁGENES (asume que tienes las imágenes en src/assets/images/)
import bestiaImg from './assets/images/burger-chamos.jpg';
import puerquitaImg from './assets/images/burger-puerquita.jpg';
import favoritaImg from './assets/images/burger-favorita.jpg';
import especialImg from './assets/images/burger-especial.jpg';
import mechiburgerImg from './assets/images/burger-mechiburger.jpg';
import doblecarneImg from './assets/images/burger-doblecarne.jpg';
import mixtaImg from './assets/images/burger-mixta.jpg';
import caseraImg from './assets/images/burger-delacasa.jpg';
import clasicaImg from './assets/images/burger-clasica.jpg';

// Base de datos de hamburguesas con imágenes
const burgers = [
  { 
    id: "bestia", 
    name: "La Bestia · Chamos", 
    price: 38000, 
    ingredients: "120gr carne de res, 120gr pechuga de pollo a la plancha, 120gr lomito, 120gr chuleta de cerdo ahumada, chorizo y huevo.", 
    badge: "🔥 La Bestia", 
    icon: <Crown size={18} />,
    image: bestiaImg,
    isPopular: true
  },
  { 
    id: "puerquita", 
    name: "Puerquita", 
    price: 33000, 
    ingredients: "120gr de exquisita chuleta de cerdo ahumada, 120gr de carne de res, 120gr pechuga de pollo a la plancha y huevo.", 
    badge: "🐷 Ahumada", 
    icon: <Flame size={18} />,
    image: puerquitaImg,
    isPopular: false
  },
  { 
    id: "favorita", 
    name: "Favorita", 
    price: 28000, 
    ingredients: "240gr de carne de res, doble porción de tocineta y doble porción de queso cheddar.", 
    badge: "⭐ Favorita", 
    icon: <Star size={18} />,
    image: favoritaImg,
    isPopular: true
  },
  { 
    id: "especial", 
    name: "Especial", 
    price: 28000, 
    ingredients: "120gr de lomo fino de res, 120gr de pechuga de pollo a la plancha, 120gr de carne de res, tocineta y huevo.", 
    badge: "🥩 Premium", 
    icon: <Beef size={18} />,
    image: especialImg,
    isPopular: false
  },
  { 
    id: "mechiburger", 
    name: "Mechiburger", 
    price: 25000, 
    ingredients: "120gr de pechuga a la plancha, 100gr de carne mechada, tocineta y huevo.", 
    badge: "🧀 Mechada", 
    icon: <Beef size={18} />,
    image: mechiburgerImg,
    isPopular: false
  },
  { 
    id: "doblecarne", 
    name: "Doble Carne", 
    price: 25000, 
    ingredients: "240gr de carne de res y huevo.", 
    badge: "🍔 Doble", 
    icon: <Beef size={18} />,
    image: doblecarneImg,
    isPopular: false
  },
  { 
    id: "mixta", 
    name: "Mixta", 
    price: 23000, 
    ingredients: "120gr de pechuga de pollo a la plancha, 120gr de carne de res y huevo.", 
    badge: "🐔+🐮", 
    icon: <Beef size={18} />,
    image: mixtaImg,
    isPopular: false
  },
  { 
    id: "casera", 
    name: "De la Casa", 
    price: 20000, 
    ingredients: "120gr de carne de res, tocineta y queso cheddar.", 
    badge: "🏆 Clásica", 
    icon: <Star size={18} />,
    image: caseraImg,
    isPopular: false
  },
  { 
    id: "clasica", 
    name: "Clásica", 
    price: 20000, 
    ingredients: "120gr de carne de res, tocineta y huevo. (Best seller)", 
    badge: "🌟 Best seller", 
    icon: <Flame size={18} />,
    image: clasicaImg,
    isPopular: true
  }
];

function App() {
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('chamosCart');
    return savedCart ? JSON.parse(savedCart) : [];
  });
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Guardar carrito en localStorage
  useEffect(() => {
    localStorage.setItem('chamosCart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (burger) => {
    setCart(prevCart => {
      const existing = prevCart.find(item => item.id === burger.id);
      if (existing) {
        return prevCart.map(item =>
          item.id === burger.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...burger, quantity: 1 }];
    });
  };

  const updateQuantity = (id, delta) => {
    setCart(prevCart => 
      prevCart.map(item => {
        if (item.id === id) {
          const newQuantity = item.quantity + delta;
          return newQuantity > 0 ? { ...item, quantity: newQuantity } : null;
        }
        return item;
      }).filter(Boolean)
    );
  };

  const removeItem = (id) => {
    setCart(prevCart => prevCart.filter(item => item.id !== id));
  };

  const getTotal = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const getCartCount = () => {
    return cart.reduce((count, item) => count + item.quantity, 0);
  };

  const sendWhatsAppOrder = () => {
    if (cart.length === 0) {
      alert("🛒 Tu carrito está vacío. Agrega alguna hamburguesa antes de pedir.");
      return;
    }

    let message = "🍔 *PEDIDO GMV BURGER* 🍔\n";
    message += "────────────────\n";
    cart.forEach(item => {
      message += `• ${item.name}  x${item.quantity}  → $${(item.price * item.quantity).toLocaleString()}\n`;
    });
    const total = getTotal();
    message += `────────────────\n`;
    message += `💰 *TOTAL: $${total.toLocaleString()}*\n`;
    message += `📦 *incluye papas, quesos, salsas y vegetales frescos*\n`;
    message += `🚚 *Domicilio o recoger* — Respóndeme con dirección o confirmación\n`;
    message += `🔥 ¡Parrillero listo! 🔥`;

    // Cambia este número por el WhatsApp real del restaurante
    const phoneNumber = "573000000000";
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  };

  return (
    <div className="app">
      <header className="hero">
        <h1>🍔 GMV BURGER</h1>
        <p>A la parrilla, todos los días · Como Dios Manda</p>
        <p>Carne jugosa, pan recién horneado y los ingredientes más frescos</p>
        <div className="hours">
          <Flame size={16} style={{ display: 'inline', marginRight: '5px' }} />
          Lun–Dom · 5:00 pm – 11:00 pm · Domicilios disponibles
          <Flame size={16} style={{ display: 'inline', marginLeft: '5px' }} />
        </div>
        <a href="https://amandarina.cl" target="_blank" rel="noopener noreferrer" className="creator-button">
          hecho por amandarina.cl
        </a>
      </header>

      <div className="app-container">
        <div className="menu-section">
          <h2>🍔 Nuestro menú</h2>
          <div className="burgers-grid">
            {burgers.map(burger => (
              <div key={burger.id} className="burger-card">
                <div className="burger-image-container">
                  <img 
                    src={burger.image} 
                    alt={burger.name}
                    className="burger-image"
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/400x300/2c1a12/fbd26a?text=GMV+Burger';
                    }}
                  />
                  {burger.isPopular && <span className="popular-badge">🔥 Más pedida</span>}
                </div>
                <div className="burger-info">
                  <div className="burger-name">
                    <span>{burger.name}</span>
                    <span className="price">${burger.price.toLocaleString()}</span>
                  </div>
                  <div className="badge">
                    {burger.icon} {burger.badge}
                  </div>
                  <div className="ingredients">🧂 {burger.ingredients}</div>
                  <button className="btn-add" onClick={() => addToCart(burger)}>
                    + Agregar al pedido
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Overlay para móvil */}
        {isCartOpen && <div className="cart-overlay" onClick={() => setIsCartOpen(false)}></div>}
        
        <div className={`cart-sidebar ${isCartOpen ? 'mobile-open' : ''}`}>
          <div className="cart-header">
            <h3>
              <ShoppingCart size={24} />
              Tu pedido
            </h3>
            <button className="mobile-close" onClick={() => setIsCartOpen(false)}>
              <X size={24} />
            </button>
          </div>
          
          {cart.length === 0 ? (
            <div className="empty-cart">
              <div className="empty-cart-icon">🍔</div>
              <p>Tu antojo aún no llega...</p>
              <small>¡Agrega una hamburguesa!</small>
            </div>
          ) : (
            <>
              <ul className="cart-items">
                {cart.map(item => (
                  <li key={item.id} className="cart-item">
                    <div className="cart-item-info">
                      <div className="cart-item-title">{item.name}</div>
                      <div className="cart-item-price">${item.price.toLocaleString()} c/u</div>
                    </div>
                    <div className="cart-item-actions">
                      <button onClick={() => updateQuantity(item.id, -1)}>
                        <Minus size={16} />
                      </button>
                      <span className="item-quantity">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, 1)}>
                        <Plus size={16} />
                      </button>
                      <button onClick={() => removeItem(item.id)} className="remove-btn">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="cart-total">
                <span>Total:</span>
                <span className="total-amount">${getTotal().toLocaleString()}</span>
              </div>
            </>
          )}
          
          <button className="btn-whatsapp" onClick={sendWhatsAppOrder}>
            <Phone size={20} />
            Pedir por WhatsApp
          </button>
          <p className="cart-note">
            *Todas incluyen papas, jamón, queso, papa picada, lechuga, tomate, cebolla y salsas.
          </p>
        </div>

        {/* Botón flotante para móvil */}
        {getCartCount() > 0 && (
          <button className="mobile-cart-btn" onClick={() => setIsCartOpen(true)}>
            <ShoppingCart size={24} />
            <span className="cart-badge">{getCartCount()}</span>
          </button>
        )}
      </div>

      <footer>
        <p>🔥 GMV Burger · Sabor que enamora 🔥</p>
        
        <small>© 2024 - Hecho con amor para los amantes de las buenas hamburguesas
          Proyecto realizado por Giovanny Mendoza Villamizar
        </small>
      </footer>
    </div>
  );
}

export default App;