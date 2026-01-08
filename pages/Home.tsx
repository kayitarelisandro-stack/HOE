
import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { CATEGORIES, Icons, BRAND_TAGLINE, formatPrice } from '../constants';
import { Product } from '../types';
import WhatsAppButton from '../components/WhatsAppButton';

interface HomeProps {
  products: Product[];
  wishlist: string[];
  onToggleWishlist: (id: string) => void;
}

const Home: React.FC<HomeProps> = ({ products, wishlist, onToggleWishlist }) => {
  const navigate = useNavigate();
  const featuredProducts = products.filter(p => p.status !== 'Normal').slice(0, 4);

  return (
    <div className="bg-white pb-20 overflow-x-hidden selection:bg-[#0033A0] selection:text-white">
      {/* Editorial Hero */}
      <section className="relative min-h-[85vh] md:min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,_rgba(0,51,160,0.08),_transparent_70%)] -z-10"></div>
        <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-2 items-center gap-10 md:gap-24 pt-12 md:pt-0">
          <div className="text-center lg:text-left animate-in fade-in slide-in-from-bottom-12 duration-1000 order-2 lg:order-1">
            <span className="inline-block py-2 px-5 bg-slate-50 border border-slate-100 rounded-full text-[10px] font-black tracking-[0.5em] text-blue-600 uppercase mb-8">
              Kigali Premium Outlet
            </span>
            <h1 className="text-6xl sm:text-7xl md:text-[110px] lg:text-[130px] font-black tracking-tighter text-slate-950 mb-8 leading-[0.85]">
              Pure <br />
              <span className="text-slate-200">Hardware.</span>
            </h1>
            <p className="text-lg md:text-2xl text-slate-400 max-w-lg mx-auto lg:mx-0 mb-12 leading-relaxed font-medium">
              Rwanda's absolute standard for 2026's most revolutionary technology. Authenticity, guaranteed.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-5">
              <button 
                onClick={() => navigate('/shop')}
                className="w-full sm:w-auto bg-slate-950 text-white px-14 py-6 rounded-full text-lg font-black transition-all hover:scale-105 active:scale-95 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.3)]"
              >
                Enter Registry
              </button>
              <WhatsAppButton className="w-full sm:w-auto px-14 py-6 !bg-white !text-slate-950 border-2 border-slate-100 !font-black !rounded-full shadow-lg" />
            </div>
          </div>
          <div className="relative flex justify-center items-center order-1 lg:order-2">
            <div className="relative w-full max-w-[340px] sm:max-w-md lg:max-w-xl animate-float">
              <img 
                src="https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&q=100&w=1400" 
                alt="iPhone" 
                className="w-full rounded-[3.5rem] md:rounded-[5rem] shadow-[0_60px_120px_-20px_rgba(0,0,0,0.25)]"
              />
              <div className="absolute -bottom-8 -right-4 md:-bottom-12 md:-right-8 bg-white/80 backdrop-blur-2xl p-6 md:p-10 rounded-[2.5rem] md:rounded-[3.5rem] shadow-2xl border border-white/50">
                <p className="text-[10px] font-black text-blue-600 uppercase tracking-[0.4em] mb-2">Flagship Asset</p>
                <p className="text-2xl md:text-4xl font-black text-slate-950 tracking-tighter">Pro Max.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-24 md:py-32 px-6 max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-16">
          <div>
            <span className="text-[10px] font-black text-slate-300 uppercase tracking-[0.5em] mb-4 block">Stock Categories</span>
            <h2 className="text-5xl md:text-6xl font-black tracking-tighter text-slate-950">Departments.</h2>
          </div>
          <Link to="/shop" className="text-xs font-black uppercase tracking-[0.3em] text-[#0033A0] flex items-center gap-3 hover:translate-x-3 transition-transform">
            All Items <Icons.ChevronRight />
          </Link>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-5 md:gap-8">
          {CATEGORIES.slice(0, 6).map(cat => (
            <Link 
              key={cat.id} 
              to={`/shop?category=${cat.id}`}
              className="group relative h-72 md:h-[450px] rounded-[3rem] md:rounded-[4rem] overflow-hidden bg-slate-50 transition-all hover:-translate-y-4 hover:shadow-[0_40px_80px_-15px_rgba(0,0,0,0.1)]"
            >
              <img src={cat.image} className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
              <div className="absolute bottom-10 left-10 text-white">
                <span className="text-4xl mb-4 block transition-transform group-hover:scale-125">{cat.icon}</span>
                <p className="text-[10px] font-black uppercase tracking-[0.3em]">{cat.name}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured High Contrast Section */}
      <section className="py-24 md:py-40 bg-slate-950 text-white rounded-[3rem] md:rounded-[6rem] mx-4 overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,_rgba(0,51,160,0.1),_transparent_80%)]"></div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-24">
            <span className="text-blue-500 font-black uppercase tracking-[0.6em] text-[10px] mb-6 block">Reserved Catalog</span>
            <h2 className="text-5xl md:text-8xl font-black tracking-tighter mb-8 leading-none">Apex Tier.</h2>
            <p className="text-slate-400 text-xl font-medium max-w-xl mx-auto">Curated selection of hardware optimized for professional utility.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map(product => (
              <div 
                key={product.id}
                onClick={() => navigate(`/product/${product.id}`)}
                className="group bg-white/5 border border-white/10 rounded-[3.5rem] p-8 hover:bg-white/10 transition-all duration-700 cursor-pointer"
              >
                <div className="aspect-square rounded-[3rem] overflow-hidden bg-black/40 mb-10 relative flex items-center justify-center p-8">
                  <img src={product.image} className="max-h-full max-w-full object-contain transition-transform duration-1000 group-hover:scale-110" />
                  <button 
                    onClick={(e) => { e.stopPropagation(); onToggleWishlist(product.id); }}
                    className={`absolute top-6 right-6 p-4 rounded-full transition-all ${wishlist.includes(product.id) ? 'bg-[#0033A0] text-white' : 'bg-black/40 text-white hover:bg-white hover:text-slate-950'}`}
                  >
                    <Icons.Heart filled={wishlist.includes(product.id)} />
                  </button>
                </div>
                <div className="space-y-2 mb-10">
                  <p className="text-blue-500 text-[10px] font-black uppercase tracking-[0.4em]">{product.brand}</p>
                  <h3 className="text-3xl font-black tracking-tighter group-hover:text-blue-400 transition-colors">{product.name}</h3>
                  <p className="text-4xl font-light text-slate-300 tracking-tighter">{formatPrice(product.price)}</p>
                </div>
                <WhatsAppButton productName={product.name} className="w-full !py-6 !rounded-[2rem] !text-[10px] !bg-white !text-slate-950" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust & Local Delivery */}
      <section className="py-32 md:py-48 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <span className="text-[#0033A0] font-black uppercase tracking-[0.6em] text-[11px] mb-12 block">Direct Concierge</span>
          <h2 className="text-5xl md:text-[110px] font-black tracking-tighter text-slate-950 mb-12 leading-[0.85]">Personal <br /><span className="text-slate-200">Advisory.</span></h2>
          <p className="text-xl md:text-3xl text-slate-400 font-medium mb-16 leading-tight max-w-2xl mx-auto">
            Our specialists handle final logistics, configuration, and express delivery in Kigali.
          </p>
          <WhatsAppButton className="mx-auto !px-20 !py-8 !rounded-full !text-lg !font-black !uppercase !tracking-widest shadow-2xl hover:scale-105" />
        </div>
      </section>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-30px) rotate(1.5deg); }
        }
        .animate-float {
          animation: float 10s ease-in-out infinite;
        }
      `}} />
    </div>
  );
};

export default Home;
