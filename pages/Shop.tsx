
import React, { useState, useMemo } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Product } from '../types';
import { CATEGORIES, Icons, formatPrice } from '../constants';
import WhatsAppButton from '../components/WhatsAppButton';

interface ShopProps {
  products: Product[];
  wishlist: string[];
  onToggleWishlist: (id: string) => void;
}

const Shop: React.FC<ShopProps> = ({ products, wishlist, onToggleWishlist }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  
  const categoryFilter = searchParams.get('category') || 'all';
  const brandFilter = searchParams.get('brand') || 'all';
  const wishlistOnly = searchParams.get('wishlist') === 'true';

  const brands = useMemo(() => {
    return Array.from(new Set(products.map(p => p.brand)));
  }, [products]);

  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const matchesWishlist = !wishlistOnly || wishlist.includes(p.id);
      const matchesCategory = categoryFilter === 'all' || p.category === categoryFilter;
      const matchesBrand = brandFilter === 'all' || p.brand === brandFilter;
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.brand.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesWishlist && matchesCategory && matchesBrand && matchesSearch;
    });
  }, [products, categoryFilter, brandFilter, searchQuery, wishlistOnly, wishlist]);

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 md:py-24">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12 md:mb-20">
        <div>
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-black tracking-tight text-slate-950 mb-2 md:mb-4">
            {wishlistOnly ? 'Saved Items.' : 'Collection.'}
          </h1>
          <p className="text-slate-400 font-medium text-base md:text-lg">
            {wishlistOnly ? 'Your curated list of premium hardware.' : 'Browse our full range of premium hardware.'}
          </p>
        </div>
        <div className="relative w-full max-w-md">
          <div className="absolute inset-y-0 left-6 flex items-center text-slate-300">
            <Icons.Search />
          </div>
          <input
            type="text"
            placeholder="Search our catalog..."
            className="w-full bg-slate-50 border-0 py-4 md:py-5 pl-16 pr-6 rounded-full focus:ring-2 focus:ring-slate-100 outline-none transition-all placeholder:text-slate-300 font-bold text-sm md:text-base"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-10 md:gap-16">
        {/* Mobile & Tablet Horizontal Filters */}
        <aside className="lg:w-64 space-y-8 lg:space-y-12">
          {wishlistOnly && (
            <button 
              onClick={() => setSearchParams({})}
              className="w-full bg-[#0033A0] text-white py-4 rounded-2xl text-xs font-black uppercase tracking-widest flex items-center justify-center gap-3"
            >
              <span>Back to all items</span>
            </button>
          )}

          <div className="overflow-hidden">
            <h3 className="hidden lg:block text-[10px] font-bold uppercase tracking-[0.4em] text-slate-300 mb-8">Categories</h3>
            <div className="flex overflow-x-auto pb-4 lg:pb-0 lg:flex-col gap-3 no-scrollbar scroll-smooth">
              <button 
                onClick={() => setSearchParams({ category: 'all', brand: brandFilter, wishlist: wishlistOnly ? 'true' : '' })}
                className={`flex-shrink-0 px-6 py-3 rounded-2xl text-[11px] md:text-sm font-bold transition-all ${categoryFilter === 'all' ? 'bg-slate-950 text-white' : 'bg-slate-50 text-slate-400 hover:bg-slate-100'}`}
              >
                All Products
              </button>
              {CATEGORIES.map(cat => (
                <button 
                  key={cat.id}
                  onClick={() => setSearchParams({ category: cat.id, brand: brandFilter, wishlist: wishlistOnly ? 'true' : '' })}
                  className={`flex-shrink-0 px-6 py-3 rounded-2xl text-[11px] md:text-sm font-bold transition-all ${categoryFilter === cat.id ? 'bg-slate-950 text-white' : 'bg-slate-50 text-slate-400 hover:bg-slate-100'}`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>
          
          <div className="hidden lg:block">
            <h3 className="text-[10px] font-bold uppercase tracking-[0.4em] text-slate-300 mb-8">Brands</h3>
            <div className="flex flex-col gap-3">
              {brands.map(brand => (
                <button 
                  key={brand}
                  onClick={() => setSearchParams({ category: categoryFilter, brand: brandFilter === brand ? 'all' : brand, wishlist: wishlistOnly ? 'true' : '' })}
                  className={`px-6 py-3 rounded-2xl text-sm text-left font-bold transition-all ${brandFilter === brand ? 'bg-slate-950 text-white' : 'bg-slate-50 text-slate-400 hover:bg-slate-100'}`}
                >
                  {brand}
                </button>
              ))}
            </div>
          </div>
        </aside>

        <div className="flex-grow">
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {filteredProducts.map(product => (
                <div 
                  key={product.id}
                  onClick={() => navigate(`/product/${product.id}`)}
                  className="group bg-white rounded-[2rem] p-5 md:p-6 border border-slate-50 shadow-sm hover:shadow-xl transition-all duration-500 cursor-pointer"
                >
                  <div className="aspect-square rounded-[1.5rem] md:rounded-3xl overflow-hidden bg-slate-50 mb-5 md:mb-6 relative flex items-center justify-center p-5 md:p-6">
                    <img 
                      src={product.image} 
                      className={`max-h-full max-w-full object-contain transition-all duration-700 ${product.secondaryImage ? 'group-hover:opacity-0 group-hover:scale-95' : 'group-hover:scale-105'}`} 
                      alt={product.name}
                    />
                    
                    {product.secondaryImage && (
                      <img 
                        src={product.secondaryImage} 
                        className="absolute inset-0 w-full h-full object-cover opacity-0 lg:group-hover:opacity-100 scale-110 lg:group-hover:scale-100 transition-all duration-700 p-2 rounded-[2rem] md:rounded-[3rem]" 
                        alt={`${product.name} Alternate`}
                      />
                    )}
                    
                    <button 
                      onClick={(e) => { e.stopPropagation(); onToggleWishlist(product.id); }}
                      className="absolute top-3 right-3 md:top-4 md:right-4 z-10 p-2.5 bg-white/80 backdrop-blur-md rounded-full shadow-sm hover:scale-110 transition-transform"
                    >
                      <Icons.Heart filled={wishlist.includes(product.id)} />
                    </button>
                  </div>
                  <div className="space-y-1 mb-5 md:mb-6">
                    <p className="text-[9px] md:text-[10px] font-bold text-slate-400 uppercase tracking-widest">{product.brand}</p>
                    <h3 className="text-lg md:text-xl font-bold text-slate-950 tracking-tight leading-snug">{product.name}</h3>
                    <p className="text-xl md:text-2xl font-light text-slate-400 tracking-tight">{formatPrice(product.price)}</p>
                  </div>
                  <WhatsAppButton productName={product.name} className="w-full !py-3.5 md:!py-4 !rounded-[1.25rem] md:!rounded-2xl !text-[10px] md:!text-xs" />
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-24 md:py-40">
              <div className="text-5xl md:text-6xl mb-4 md:mb-6 opacity-20">❤️</div>
              <h3 className="text-2xl md:text-3xl font-black text-slate-900 mb-2">{wishlistOnly ? 'Empty Wishlist' : 'No Results'}</h3>
              <p className="text-slate-400 font-medium text-sm md:text-base">
                {wishlistOnly ? 'Save items to see them here.' : "We couldn't find any items matching your criteria."}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Shop;
