
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetail from './pages/ProductDetail';
import Admin from './pages/Admin';
import WhatsAppButton from './components/WhatsAppButton';
import AIAdvisor from './components/AIAdvisor';
import { INITIAL_PRODUCTS } from './constants';
import { Product } from './types';

const App: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('hoe_products');
    const savedWishlist = localStorage.getItem('hoe_wishlist');
    
    // Check if the key exists at all. If it's the first time ever, load INITIAL_PRODUCTS.
    // If it exists but is "[]", it means it was purged.
    if (saved !== null) {
      try {
        setProducts(JSON.parse(saved));
      } catch (e) {
        setProducts(INITIAL_PRODUCTS);
      }
    } else {
      setProducts(INITIAL_PRODUCTS);
    }

    if (savedWishlist) {
      try {
        setWishlist(JSON.parse(savedWishlist));
      } catch (e) {
        setWishlist([]);
      }
    }
    setIsLoaded(true);
  }, []);

  const saveProducts = (newProducts: Product[]) => {
    setProducts(newProducts);
    localStorage.setItem('hoe_products', JSON.stringify(newProducts));
  };

  const toggleWishlist = (id: string) => {
    const updated = wishlist.includes(id) 
      ? wishlist.filter(item => item !== id)
      : [...wishlist, id];
    setWishlist(updated);
    localStorage.setItem('hoe_wishlist', JSON.stringify(updated));
  };

  const addProduct = (p: Product) => {
    const updated = [p, ...products];
    saveProducts(updated);
  };

  const deleteProduct = (id: string) => {
    const updated = products.filter(p => p.id !== id);
    saveProducts(updated);
  };

  const purgeProducts = () => {
    saveProducts([]);
  };

  if (!isLoaded) return null;

  return (
    <Router>
      <Layout wishlistCount={wishlist.length}>
        <Routes>
          <Route path="/" element={<Home products={products} wishlist={wishlist} onToggleWishlist={toggleWishlist} />} />
          <Route path="/shop" element={<Shop products={products} wishlist={wishlist} onToggleWishlist={toggleWishlist} />} />
          <Route path="/product/:id" element={<ProductDetail products={products} wishlist={wishlist} onToggleWishlist={toggleWishlist} />} />
          <Route path="/admin" element={
            <Admin 
              products={products} 
              onAddProduct={addProduct} 
              onDeleteProduct={deleteProduct}
              onPurge={purgeProducts}
            />
          } />
        </Routes>
        <WhatsAppButton />
        <AIAdvisor products={products} />
      </Layout>
    </Router>
  );
};

export default App;
