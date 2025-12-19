// Updated App.js with new components
import React, { useState } from 'react';
import './App.css';
import Header from './components/Header';
import BiscuitList from './components/BiscuitList';
import Cart from './components/Cart';
import Filter from './components/Filter';
import SearchBar from './components/SearchBar';
import FeaturedBanner from './components/FeaturedBanner';
import Testimonials from './components/Testimonials';
import BiscuitDetailModal from './components/BiscuitDetailModal';
import CheckoutFlow from './components/CheckoutFlow';
import WeeklySpecial from './components/WeeklySpecial';
import SubscriptionBox from './components/SubscriptionBox';
import RecipeCard from './components/RecipeCard';
import GiftBuilder from './components/GiftBuilder';
import SortFilter from './components/SortFilter';
import LoyaltyProgram from './components/LoyaltyProgram';
import SeasonalCollection from './components/SeasonalCollection';
import BakingWorkshop from './components/BakingWorkshop';
import CorporateGifting from './components/CorporateGifting';
import ShippingTracker from './components/ShippingTracker';
import CommunityReviews from './components/CommunityReviews';
import About from './components/About';
import InteractiveTasteQuiz from './components/InteractiveTasteQuiz';
import FlashSaleTimer from './components/FlashSaleTimer';
import VirtualBakeryTour from './components/VirtualBakeryTour';
import OrderCustomizer from './components/OrderCustomizer';
import SustainabilityTracker from './components/SustainabilityTracker';
import BiscuitOfTheMonth from './components/BiscuitOfTheMonth';
import ARBiscuitViewer from './components/ARBiscuitViewer';
import BiscuitPairingGuide from './components/BiscuitPairingGuide';
import BiscuitSubscriptionManager from './components/BiscuitSubscriptionManager';
import BiscuitNutritionCalculator from './components/BiscuitNutritionCalculator';
import { biscuitData } from './data/biscuitData';

function App() {
  const [cart, setCart] = useState([]);
  const [biscuits, setBiscuits] = useState(biscuitData);
  const [filter, setFilter] = useState('all');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedBiscuit, setSelectedBiscuit] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [showCheckout, setShowCheckout] = useState(false);
  const [sortBy, setSortBy] = useState('popular');
  const [viewMode, setViewMode] = useState('grid');
  const [totalSpent, setTotalSpent] = useState(125.50);

  const addToCart = (biscuit, quantity = 1) => {
    const existingItem = cart.find(item => item.id === biscuit.id);
    if (existingItem) {
      setCart(cart.map(item => 
        item.id === biscuit.id 
          ? { ...item, quantity: item.quantity + quantity } 
          : item
      ));
    } else {
      setCart([...cart, { ...biscuit, quantity }]);
    }
    setTotalSpent(prev => prev + (biscuit.price * quantity));
  };

  const removeFromCart = (id) => {
    const item = cart.find(item => item.id === id);
    if (item) {
      setTotalSpent(prev => prev - (item.price * item.quantity));
    }
    setCart(cart.filter(item => item.id !== id));
  };

  const updateQuantity = (id, quantity) => {
    const oldItem = cart.find(item => item.id === id);
    if (quantity < 1) {
      removeFromCart(id);
      return;
    }
    setCart(cart.map(item => 
      item.id === id ? { ...item, quantity } : item
    ));
    
    if (oldItem) {
      const difference = (quantity - oldItem.quantity) * oldItem.price;
      setTotalSpent(prev => prev + difference);
    }
  };

  const clearCart = () => {
    const cartTotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    setTotalSpent(prev => prev - cartTotal);
    setCart([]);
  };

  const filterBiscuits = (type) => {
    setFilter(type);
    applyFilters(type, searchTerm);
  };

  const handleSearch = (term) => {
    setSearchTerm(term);
    applyFilters(filter, term);
  };

  const applyFilters = (type, term) => {
    let filtered = biscuitData;
    
    if (type !== 'all') {
      filtered = filtered.filter(biscuit => biscuit.type === type);
    }
    
    if (term.trim() !== '') {
      filtered = filtered.filter(biscuit =>
        biscuit.name.toLowerCase().includes(term.toLowerCase()) ||
        biscuit.description.toLowerCase().includes(term.toLowerCase()) ||
        biscuit.tags?.some(tag => tag.toLowerCase().includes(term.toLowerCase()))
      );
    }
    
    filtered = sortBiscuits(filtered, sortBy);
    setBiscuits(filtered);
  };

  const sortBiscuits = (biscuitsToSort, sortOption) => {
    const sorted = [...biscuitsToSort];
    
    switch(sortOption) {
      case 'price-asc':
        return sorted.sort((a, b) => a.price - b.price);
      case 'price-desc':
        return sorted.sort((a, b) => b.price - a.price);
      case 'rating':
        return sorted.sort((a, b) => b.rating - a.rating);
      case 'name':
        return sorted.sort((a, b) => a.name.localeCompare(b.name));
      case 'popular':
      default:
        return sorted.sort((a, b) => b.rating - a.rating);
    }
  };

  const handleSortChange = (sortOption) => {
    setSortBy(sortOption);
    const sorted = sortBiscuits(biscuits, sortOption);
    setBiscuits(sorted);
  };

  const openBiscuitDetail = (biscuit) => {
    setSelectedBiscuit(biscuit);
  };

  const closeBiscuitDetail = () => {
    setSelectedBiscuit(null);
  };

  const handleCheckout = () => {
    setShowCheckout(true);
    setIsCartOpen(false);
  };

  const handleContinueShopping = () => {
    setShowCheckout(false);
    clearCart();
  };

  const cartTotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);

  return (
    <div className="App">
      {!showCheckout ? (
        <>
          <Header 
            cartCount={cart.reduce((count, item) => count + item.quantity, 0)} 
            toggleCart={() => setIsCartOpen(!isCartOpen)}
          />
          
          <main className="main-content">
            <div className="container">
              <FeaturedBanner />
              
              <div className="hero-section">
                <h1>Delicious Biscuits For Every Occasion</h1>
                <p>Freshly baked, crispy, and full of flavor. Explore our wide selection of premium biscuits.</p>
              </div>
              
              <InteractiveTasteQuiz addToCart={addToCart} />
              
              <FlashSaleTimer addToCart={addToCart} />
              
              <WeeklySpecial addToCart={addToCart} />
              
              <VirtualBakeryTour />
              
              <OrderCustomizer addToCart={addToCart} />
              
              <SustainabilityTracker />

              <BiscuitOfTheMonth addToCart={addToCart} />

              <ARBiscuitViewer />

              <BiscuitPairingGuide />

              <BiscuitSubscriptionManager />

              <BiscuitNutritionCalculator />

              <LoyaltyProgram totalSpent={totalSpent} />
              
              <SeasonalCollection addToCart={addToCart} />
              
              <About />
              
              <div className="search-filter-container">
                <SearchBar onSearch={handleSearch} />
                <div className="filter-sort-row">
                  <Filter currentFilter={filter} onFilterChange={filterBiscuits} />
                  <SortFilter 
                    sortBy={sortBy}
                    onSortChange={handleSortChange}
                    viewMode={viewMode}
                    onViewChange={setViewMode}
                  />
                </div>
              </div>
              
              <div className="content-wrapper">
                <BiscuitList 
                  biscuits={biscuits} 
                  addToCart={addToCart}
                  onBiscuitClick={openBiscuitDetail}
                  viewMode={viewMode}
                />
                
                <Cart 
                  cart={cart} 
                  isOpen={isCartOpen}
                  removeFromCart={removeFromCart}
                  updateQuantity={updateQuantity}
                  clearCart={clearCart}
                  cartTotal={cartTotal}
                  toggleCart={() => setIsCartOpen(!isCartOpen)}
                  onCheckout={handleCheckout}
                />
              </div>
              
              <BakingWorkshop />
              
              <CorporateGifting addToCart={addToCart} />
              
              <div className="featured-sections">
                <SubscriptionBox />
                <RecipeCard />
              </div>
              
              <GiftBuilder addToCart={addToCart} />
              
              <ShippingTracker />
              
              <CommunityReviews />
              
              <Testimonials />
            </div>
          </main>
        </>
      ) : (
        <CheckoutFlow 
          cart={cart}
          onClearCart={clearCart}
          onContinueShopping={handleContinueShopping}
        />
      )}
      
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <h3>🍪 Biscuit Delights</h3>
              <p>Freshly baked happiness in every bite since 2010.</p>
              <div className="social-links">
                <button className="social-btn">📘</button>
                <button className="social-btn">📸</button>
                <button className="social-btn">🐦</button>
                <button className="social-btn">📌</button>
              </div>
            </div>
            <div className="footer-section">
              <h4>Quick Links</h4>
              <ul>
                <li><a href="#home">Home</a></li>
                <li><a href="#products">Products</a></li>
                <li><a href="#quiz">Taste Quiz</a></li>
                <li><a href="#customizer">Customizer</a></li>
                <li><a href="#sustainability">Sustainability</a></li>
                <li><a href="#tour">Virtual Tour</a></li>
                <li><a href="#about">About</a></li>
              </ul>
            </div>
            <div className="footer-section">
              <h4>Contact Us</h4>
              <p>📍 123 Baker Street, Sweet City, SC 12345</p>
              <p>📞 (555) 123-4567</p>
              <p>📧 contact@biscuitdelights.com</p>
              <p>🕒 Mon-Fri: 9AM-6PM EST</p>
            </div>
            <div className="footer-section">
              <h4>Newsletter</h4>
              <p>Subscribe for exclusive offers!</p>
              <div className="newsletter-form">
                <input type="email" placeholder="Your email" />
                <button>Subscribe</button>
              </div>
              <div className="payment-methods">
                <span className="payment-icon">💳</span>
                <span className="payment-icon">📱</span>
                <span className="payment-icon">🍎</span>
                <span className="payment-icon">💰</span>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <p>© 2023 Biscuit Delights Bakery. All rights reserved.</p>
            <div className="footer-links">
              <a href="#privacy">Privacy Policy</a>
              <a href="#terms">Terms of Service</a>
              <a href="#cookies">Cookie Policy</a>
              <a href="#accessibility">Accessibility</a>
            </div>
            <p>Made with ❤️ using React</p>
          </div>
        </div>
      </footer>
      
      {selectedBiscuit && (
        <BiscuitDetailModal
          biscuit={selectedBiscuit}
          isOpen={!!selectedBiscuit}
          onClose={closeBiscuitDetail}
          addToCart={addToCart}
        />
      )}
    </div>
  );
}

export default App;