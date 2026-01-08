import React, { useState, useEffect } from 'react'; 
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Icons, CATEGORIES, SOCIAL_LINKS, CONTACT_PHONE } from '../constants';
import logoImg from "./logo.png"; // Updated logo import

interface LayoutProps {
  children: React.ReactNode;
  wishlistCount: number;
}

const Layout: React.FC<LayoutProps> = ({ children, wishlistCount }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }, [isMenuOpen]);

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <header className="fixed top-0 left-0 right-0 z-[60] apple-glass border-b border-slate-100/40">
        <nav className="max-w-7xl mx-auto px-6 h-20 md:h-24 flex items-center justify-between">
          <Link to="/" className="hover:opacity-80 transition-all active:scale-95 group flex items-center h-full py-5">
            <img src={logoImg} alt="Home of Electronics" className="h-8 md:h-12 object-contain" />
          </Link>

          <div className="hidden lg:flex items-center space-x-12 text-[10px] font-black uppercase tracking-[0.5em] text-slate-400">
            {CATEGORIES.slice(0, 4).map(cat => (
              <Link key={cat.id} to={`/shop?category=${cat.id}`} className="hover:text-slate-950 transition-colors relative group">
                {cat.name}
                <span className="absolute -bottom-2 left-0 w-0 h-[1.5px] bg-[#0033A0] transition-all group-hover:w-full"></span>
              </Link>
            ))}
            <div className="h-4 w-[1px] bg-slate-200"></div>
            <Link to="/shop" className="text-slate-950 font-black hover:text-[#0033A0] transition-colors">Registry</Link>
          </div>

          <div className="flex items-center space-x-2 md:space-x-4">
            <button onClick={() => navigate('/shop')} className="p-3 hover:bg-slate-50 rounded-full transition-all active:scale-90 text-slate-950" aria-label="Search">
              <Icons.Search size={22} />
            </button>
            <div className="relative group cursor-pointer" onClick={() => navigate('/shop?wishlist=true')}>
               <button className="p-3 hover:bg-slate-50 rounded-full transition-all active:scale-90 text-slate-950" aria-label="Wishlist">
                <Icons.Heart size={22} filled={wishlistCount > 0} />
               </button>
              {wishlistCount > 0 && <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-[#0033A0] text-white text-[8px] font-black flex items-center justify-center rounded-full shadow-lg border-2 border-white">{wishlistCount}</span>}
            </div>
            
            {/* Minimalist Hamburger Corrected */}
            <button 
              className="lg:hidden w-10 h-10 flex flex-col items-center justify-center gap-[6px] relative z-[75] transition-all active:scale-90" 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle Menu"
            >
              <span className={`w-6 h-[1.5px] transition-all duration-300 ease-out rounded-full ${isMenuOpen ? 'bg-white rotate-45 translate-y-[7.5px]' : 'bg-slate-950'}`}></span>
              <span className={`w-6 h-[1.5px] transition-all duration-300 ease-out rounded-full ${isMenuOpen ? 'opacity-0 scale-x-0' : 'bg-slate-950'}`}></span>
              <span className={`w-6 h-[1.5px] transition-all duration-300 ease-out rounded-full ${isMenuOpen ? 'bg-white -rotate-45 -translate-y-[7.5px]' : 'bg-slate-950'}`}></span>
            </button>
          </div>
        </nav>

        {/* Mobile Navigation Sidebar */}
        <div className={`fixed inset-0 bg-slate-950 z-[65] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          <div className="relative h-full flex flex-col p-8 md:p-12 justify-center">
            <div className="space-y-10">
               <span className="text-[10px] font-black text-blue-500 uppercase tracking-[0.6em] block">System Menu</span>
               <div className="flex flex-col gap-6">
                 <Link to="/" className="text-5xl md:text-7xl font-black text-white tracking-tighter hover:text-blue-500 transition-colors">Home</Link>
                 <Link to="/shop" className="text-5xl md:text-7xl font-black text-white tracking-tighter hover:text-blue-500 transition-colors">Registry</Link>
                 <Link to="/shop?wishlist=true" className="text-5xl md:text-7xl font-black text-[#0033A0] tracking-tighter hover:text-white transition-colors">Saved</Link>
                 <Link to="/admin" className="text-2xl font-black text-slate-500 tracking-tighter hover:text-white transition-colors mt-4">Admin Control</Link>
               </div>
            </div>

            <div className="mt-16 pt-12 border-t border-white/5 grid grid-cols-2 gap-4">
               {CATEGORIES.slice(0, 4).map(cat => (
                 <Link key={cat.id} to={`/shop?category=${cat.id}`} className="p-6 bg-white/5 rounded-[2.5rem] flex flex-col items-center hover:bg-white/10 transition-all border border-white/5 group">
                    <span className="text-2xl mb-2 group-hover:scale-110 transition-transform">{cat.icon}</span>
                    <span className="text-[9px] font-black text-white uppercase tracking-widest">{cat.name}</span>
                 </Link>
               ))}
            </div>
          </div>
        </div>
      </header>

      <main className="flex-grow pb-28 lg:pb-0 pt-20 md:pt-24">{children}</main>

      {/* Persistent App-style Navigation for Mobile */}
      <nav className="lg:hidden fixed bottom-8 left-8 right-8 z-[60] bg-white/80 backdrop-blur-2xl border border-slate-200/50 px-8 py-5 flex justify-around items-center rounded-[2.8rem] shadow-[0_25px_50px_-12px_rgba(0,0,0,0.15)] safe-area-bottom">
        <Link to="/" className={`flex flex-col items-center gap-1.5 transition-all active:scale-95 ${location.pathname === '/' ? 'text-[#0033A0] font-black' : 'text-slate-400'}`}>
          <Icons.Home size={22} />
          <span className="text-[8px] font-black uppercase tracking-widest">Home</span>
        </Link>
        <Link to="/shop" className={`flex flex-col items-center gap-1.5 transition-all active:scale-95 ${location.pathname === '/shop' && !location.search.includes('wishlist') ? 'text-[#0033A0] font-black' : 'text-slate-400'}`}>
          <Icons.Shop size={22} />
          <span className="text-[8px] font-black uppercase tracking-widest">Shop</span>
        </Link>
        <Link to="/shop?wishlist=true" className={`flex flex-col items-center gap-1.5 transition-all active:scale-95 ${location.search.includes('wishlist') ? 'text-[#0033A0] font-black' : 'text-slate-400'}`}>
          <Icons.Heart size={22} filled={location.search.includes('wishlist')} />
          <span className="text-[8px] font-black uppercase tracking-widest">Saved</span>
        </Link>
      </nav>

      <footer className="bg-slate-950 text-white pt-24 pb-32 md:pb-16 px-6 mt-20 md:mt-40 rounded-t-[3.5rem] md:rounded-t-[6rem] relative overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-24 relative z-10">
          <div className="space-y-8">
            <img src={logoImg} alt="Home of Electronics" className="h-10 md:h-12 object-contain" />
            <p className="text-slate-400 text-sm font-medium leading-relaxed max-w-xs">
              Absolute standard for professional hardware acquisition in Kigali. Authorized retailer for Apple and Sony 2026 lineups.
            </p>
            <div className="flex items-center gap-4">
              <a href={SOCIAL_LINKS.INSTAGRAM} target="_blank" rel="noreferrer" className="p-3 bg-white/5 rounded-2xl hover:bg-white/10 hover:text-blue-500 transition-all">
                <Icons.Instagram />
              </a>
              <a href={SOCIAL_LINKS.TIKTOK} target="_blank" rel="noreferrer" className="p-3 bg-white/5 rounded-2xl hover:bg-white/10 hover:text-blue-500 transition-all">
                <Icons.TikTok />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-blue-500 mb-8">Departments</h4>
            <ul className="space-y-4">
              {CATEGORIES.map(cat => (
                <li key={cat.id}>
                  <Link to={`/shop?category=${cat.id}`} className="text-slate-400 hover:text-white transition-colors text-xs font-bold tracking-tight uppercase">
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-blue-500 mb-8">Concierge</h4>
            <ul className="space-y-4">
              <li className="text-slate-400 text-xs font-bold uppercase tracking-tight">Kigali, Rwanda</li>
              <li className="text-slate-400 text-xs font-bold uppercase tracking-tight">{CONTACT_PHONE}</li>
              <li>
                <a href={SOCIAL_LINKS.WHATSAPP_CHANNEL} target="_blank" rel="noreferrer" className="text-blue-400 hover:text-blue-300 transition-colors text-xs font-bold uppercase tracking-tight underline underline-offset-4">
                  WhatsApp Registry
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-blue-500 mb-8">Operations</h4>
            <ul className="space-y-4">
              <li>
                <Link to="/admin" className="text-slate-400 hover:text-white transition-colors text-xs font-bold tracking-tight uppercase">
                  Registry Access
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto mt-24 pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-[9px] font-black text-slate-600 uppercase tracking-[0.4em]">© 2026 HOME OF ELECTRONICS KIGALI. AUTHORIZED AGENT.</p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
