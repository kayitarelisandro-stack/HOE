
import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Product } from '../types';
import { Icons, WHATSAPP_NUMBER, formatPrice } from '../constants';
import WhatsAppButton from '../components/WhatsAppButton';

interface ProductDetailProps {
  products: Product[];
  wishlist: string[];
  onToggleWishlist: (id: string) => void;
}

const ProductDetail: React.FC<ProductDetailProps> = ({ products, wishlist, onToggleWishlist }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [customMsg, setCustomMsg] = useState('');

  const product = products.find(p => p.id === id);

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-32 text-center">
        <h2 className="text-3xl md:text-4xl font-black mb-6">Asset not found.</h2>
        <button onClick={() => navigate('/shop')} className="bg-slate-950 text-white px-10 py-4 rounded-full font-black uppercase tracking-widest">Catalog Access</button>
      </div>
    );
  }

  const isWishlisted = wishlist.includes(product.id);

  return (
    <div className="max-w-7xl mx-auto px-6 py-8 md:py-12">
      <button onClick={() => navigate(-1)} className="flex items-center space-x-3 text-slate-400 hover:text-slate-950 mb-12 font-black text-[10px] uppercase tracking-[0.2em] transition-colors"><Icons.ArrowLeft /><span>Back</span></button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        <div className="space-y-8">
          <div className="aspect-square bg-slate-50 rounded-[3rem] overflow-hidden p-12 flex items-center justify-center relative border border-slate-100 shadow-sm">
            <img src={product.image} alt={product.name} className="max-h-full max-w-full object-contain hover:scale-105 transition-transform duration-1000" />
            <button onClick={() => onToggleWishlist(product.id)} className={`absolute top-8 right-8 p-6 rounded-full shadow-lg transition-all ${isWishlisted ? 'bg-[#0033A0] text-white' : 'bg-white text-slate-950 hover:bg-slate-50'}`}><Icons.Heart filled={isWishlisted} /></button>
          </div>
          
          <div className="grid grid-cols-3 gap-6">
             {product.ram && <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100 text-center"><p className="text-[10px] font-black uppercase tracking-widest text-slate-300 mb-2">Memory</p><p className="text-2xl font-black text-slate-950">{product.ram}</p></div>}
             {product.storage && <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100 text-center"><p className="text-[10px] font-black uppercase tracking-widest text-slate-300 mb-2">Storage</p><p className="text-2xl font-black text-slate-950">{product.storage}</p></div>}
             {product.screenSize && <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100 text-center"><p className="text-[10px] font-black uppercase tracking-widest text-slate-300 mb-2">Display</p><p className="text-2xl font-black text-slate-950">{product.screenSize}</p></div>}
          </div>
        </div>

        <div className="space-y-12">
          <div className="space-y-4">
            <span className="text-[#0033A0] font-black tracking-[0.3em] uppercase text-[11px]">{product.brand}</span>
            <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-[0.9] text-slate-950">{product.name}</h1>
            <p className="text-4xl md:text-5xl font-light text-slate-400 tracking-tighter">{formatPrice(product.price)}</p>
          </div>

          <div className="space-y-4">
            <h3 className="font-black text-[10px] uppercase tracking-[0.4em] text-slate-300">Technical Analysis</h3>
            <p className="text-xl text-slate-600 leading-relaxed font-medium">{product.description}</p>
          </div>

          <div className="p-8 md:p-12 bg-slate-950 text-white rounded-[3rem] space-y-8 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 blur-3xl rounded-full"></div>
            <div>
              <h3 className="text-2xl font-black mb-2">Authorized Inquiry.</h3>
              <p className="text-slate-400 text-sm font-medium">Direct communication with our Kigali hub for final availability and delivery logistics.</p>
            </div>
            
            <WhatsAppButton productName={product.name} className="w-full !py-6 md:!py-8 !rounded-full !text-base !bg-white !text-slate-950 !font-black !uppercase !tracking-widest shadow-xl hover:scale-105 active:scale-95 transition-all" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
