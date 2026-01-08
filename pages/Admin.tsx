
import React, { useState, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { Product } from '../types';
import { CATEGORIES, Icons, formatPrice, Logo } from '../constants';

interface AdminProps {
  products: Product[];
  onAddProduct: (p: Product) => void;
  onDeleteProduct: (id: string) => void;
  onPurge: () => void;
}

const Admin: React.FC<AdminProps> = ({ products, onAddProduct, onDeleteProduct, onPurge }) => {
  const location = useLocation();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [isAdding, setIsAdding] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const fromAI = location.state?.fromAI === true;

  const [newProduct, setNewProduct] = useState<Partial<Product>>({
    brand: '',
    name: '',
    price: 0,
    category: 'phones',
    status: 'Normal',
    inStock: true,
    description: '',
    image: '',
    secondaryImage: '',
    ram: '',
    storage: '',
    screenSize: '',
    specs: []
  });

  const [specsString, setSpecsString] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'Admin') {
      setIsAuthenticated(true);
    } else {
      alert("Unauthorized Access: Invalid Credentials.");
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 1.5 * 1024 * 1024) {
        alert("Performance Warning: Asset exceeds 1.5MB. Please optimize for faster registry loading.");
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewProduct(prev => ({ ...prev, image: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProduct.image) {
      alert("Registry requirement: Asset visualization (Image) is mandatory.");
      return;
    }

    const finalSpecs = specsString
      .split(',')
      .map(s => s.trim())
      .filter(s => s !== "");

    const product: Product = {
      brand: newProduct.brand || "Standard",
      name: newProduct.name || "Unnamed Asset",
      price: Number(newProduct.price) || 0,
      category: newProduct.category || "phones",
      status: (newProduct.status as any) || "Normal",
      inStock: newProduct.inStock ?? true,
      description: newProduct.description || "",
      id: `hoe-asset-${Date.now()}`,
      image: newProduct.image,
      secondaryImage: newProduct.secondaryImage || "",
      ram: newProduct.ram,
      storage: newProduct.storage,
      screenSize: newProduct.screenSize,
      specs: finalSpecs
    };
    
    onAddProduct(product);
    setIsAdding(false);
    // Reset Form
    setNewProduct({ brand: '', name: '', price: 0, category: 'phones', status: 'Normal', inStock: true, description: '', image: '', secondaryImage: '', ram: '', storage: '', screenSize: '', specs: [] });
    setSpecsString('');
  };

  const confirmPurge = (e: React.MouseEvent) => {
    e.preventDefault();
    if (confirm("CRITICAL WARNING: This will permanently delete ALL data from the Kigali Inventory Registry. This action is irreversible. Proceed?")) {
      onPurge();
    }
  };

  const confirmDelete = (e: React.MouseEvent, id: string, name: string) => {
    e.preventDefault();
    e.stopPropagation();
    if (confirm(`Authorize removal of ${name} from the active database?`)) {
      onDeleteProduct(id);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white px-6">
        <div className="max-w-md w-full bg-slate-950 text-white rounded-[3.5rem] p-12 md:p-16 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.4)] border border-white/5 animate-in zoom-in-95 duration-700 overflow-hidden relative">
          <div className="text-center mb-12 relative z-10">
            <Logo dark className="h-16 md:h-20 mb-10" />
            {fromAI && (
              <div className="mb-8 animate-in fade-in slide-in-from-top-4 duration-1000">
                <span className="inline-block px-4 py-1.5 bg-[#0033A0] text-white text-[9px] font-black uppercase tracking-[0.4em] rounded-full mb-4 animate-pulse">System Secured</span>
                <h2 className="text-2xl font-black tracking-tighter text-blue-400">Welcome back, Saido.</h2>
              </div>
            )}
            <h1 className="text-3xl font-black tracking-tighter mb-4">Registry Access.</h1>
          </div>
          <form onSubmit={handleLogin} className="space-y-6 md:space-y-8 relative z-10">
            <input 
              type="password" 
              placeholder="Admin Pin" 
              className="w-full bg-white/5 border border-white/10 p-6 rounded-3xl outline-none focus:ring-2 focus:ring-[#0033A0] text-center font-black tracking-[0.8em] text-lg placeholder:tracking-normal placeholder:text-white/20 transition-all" 
              value={password} 
              onChange={e => setPassword(e.target.value)} 
              autoFocus 
            />
            <button className="w-full bg-white text-black py-6 rounded-full font-black uppercase tracking-widest text-[10px] shadow-2xl transition-all hover:bg-slate-200 active:scale-95">Authenticate</button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 md:py-24 animate-in fade-in duration-700">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 mb-20">
        <div>
          <span className="text-[10px] font-black text-blue-500 uppercase tracking-[0.6em] mb-4 block">Kigali Headquarters</span>
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-slate-950 mb-4">Registry.</h1>
          <p className="text-slate-400 font-medium text-lg max-w-xl">Central management for Rwanda's definitive electronics inventory.</p>
        </div>
        <div className="flex flex-wrap gap-4">
          {products.length > 0 && (
            <button 
              onClick={confirmPurge}
              className="px-8 py-5 border-2 border-red-50 text-red-500 rounded-full font-black uppercase tracking-widest text-[10px] hover:bg-red-500 hover:text-white hover:border-red-500 transition-all active:scale-95 shadow-sm"
            >
              Purge Database
            </button>
          )}
          <button 
            onClick={() => setIsAdding(!isAdding)} 
            className={`px-10 py-5 rounded-full font-black uppercase tracking-widest flex items-center gap-4 transition-all text-xs shadow-xl active:scale-95 ${isAdding ? 'bg-red-50 text-red-500' : 'bg-slate-950 text-white hover:bg-slate-800'}`}
          >
            {isAdding ? 'Close Portal' : 'Register New Asset'}
          </button>
        </div>
      </div>

      {isAdding && (
        <div className="bg-slate-50 rounded-[4rem] p-10 md:p-20 border border-slate-100 mb-24 animate-in slide-in-from-top-12 duration-700 shadow-inner">
          <div className="flex flex-col lg:flex-row gap-20">
            <div className="lg:w-1/3 space-y-8">
              <label className="text-[11px] font-black uppercase tracking-[0.5em] text-slate-400 block ml-6">Digital visualization</label>
              <div 
                onClick={() => fileInputRef.current?.click()}
                className="aspect-square bg-white border-2 border-dashed border-slate-200 rounded-[4rem] flex flex-col items-center justify-center cursor-pointer hover:border-[#0033A0] hover:bg-blue-50/50 transition-all overflow-hidden relative group shadow-sm"
              >
                {newProduct.image ? (
                  <>
                    <img src={newProduct.image} className="w-full h-full object-contain p-12 group-hover:scale-110 transition-transform duration-700" alt="Preview" />
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
                      <span className="text-white text-[10px] font-black uppercase tracking-widest bg-black/20 px-8 py-4 rounded-full border border-white/20">Replace Visualization</span>
                    </div>
                  </>
                ) : (
                  <div className="text-center p-12">
                    <div className="w-20 h-20 bg-slate-50 rounded-3xl flex items-center justify-center mx-auto mb-6 text-slate-300">
                      <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
                    </div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em]">Upload High-Res Asset</p>
                  </div>
                )}
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  className="hidden" 
                  accept="image/*" 
                  onChange={handleImageUpload} 
                />
              </div>
            </div>

            <div className="lg:w-2/3">
              <h2 className="text-4xl font-black tracking-tighter mb-12 text-slate-950">Technical Meta-Data</h2>
              <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400 ml-6">Manufacturer</label>
                  <input required placeholder="e.g. Apple" className="w-full bg-white border border-slate-100 p-6 rounded-3xl outline-none focus:ring-2 focus:ring-[#0033A0] font-bold shadow-sm" value={newProduct.brand} onChange={e => setNewProduct({...newProduct, brand: e.target.value})} />
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400 ml-6">Model Signature</label>
                  <input required placeholder="e.g. MacBook Pro M4" className="w-full bg-white border border-slate-100 p-6 rounded-3xl outline-none focus:ring-2 focus:ring-[#0033A0] font-bold shadow-sm" value={newProduct.name} onChange={e => setNewProduct({...newProduct, name: e.target.value})} />
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400 ml-6">Registry Value (RWF)</label>
                  <input required type="number" className="w-full bg-white border border-slate-100 p-6 rounded-3xl outline-none focus:ring-2 focus:ring-[#0033A0] font-black shadow-sm" value={newProduct.price} onChange={e => setNewProduct({...newProduct, price: Number(e.target.value)})} />
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400 ml-6">Operational Sector</label>
                  <select className="w-full bg-white border border-slate-100 p-6 rounded-3xl outline-none focus:ring-2 focus:ring-[#0033A0] font-bold shadow-sm appearance-none cursor-pointer" value={newProduct.category} onChange={e => setNewProduct({...newProduct, category: e.target.value})}>
                    {CATEGORIES.map(cat => <option key={cat.id} value={cat.id}>{cat.name}</option>)}
                  </select>
                </div>
                
                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400 ml-6">Memory Configuration</label>
                  <input placeholder="e.g. 32GB RAM" className="w-full bg-white border border-slate-100 p-6 rounded-3xl outline-none focus:ring-2 focus:ring-[#0033A0] font-bold shadow-sm" value={newProduct.ram} onChange={e => setNewProduct({...newProduct, ram: e.target.value})} />
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400 ml-6">Internal Storage</label>
                  <input placeholder="e.g. 1TB SSD" className="w-full bg-white border border-slate-100 p-6 rounded-3xl outline-none focus:ring-2 focus:ring-[#0033A0] font-bold shadow-sm" value={newProduct.storage} onChange={e => setNewProduct({...newProduct, storage: e.target.value})} />
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400 ml-6">Visual Interface Size</label>
                  <input placeholder="e.g. 16.2 inch" className="w-full bg-white border border-slate-100 p-6 rounded-3xl outline-none focus:ring-2 focus:ring-[#0033A0] font-bold shadow-sm" value={newProduct.screenSize} onChange={e => setNewProduct({...newProduct, screenSize: e.target.value})} />
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400 ml-6">Market Tier</label>
                  <select className="w-full bg-white border border-slate-100 p-6 rounded-3xl outline-none focus:ring-2 focus:ring-[#0033A0] font-bold shadow-sm appearance-none cursor-pointer" value={newProduct.status} onChange={e => setNewProduct({...newProduct, status: e.target.value as any})}>
                    <option value="Normal">General Listing</option>
                    <option value="Hot">High Demand / Hot</option>
                    <option value="New">Recently Added</option>
                    <option value="Featured">Flagship Asset</option>
                  </select>
                </div>

                <div className="md:col-span-2 space-y-3">
                  <label className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400 ml-6">Key Attributes (Comma Separated)</label>
                  <input 
                    placeholder="e.g. OLED Display, 120Hz Refresh, Ceramic Shield" 
                    className="w-full bg-white border border-slate-100 p-6 rounded-3xl outline-none focus:ring-2 focus:ring-[#0033A0] font-bold shadow-sm" 
                    value={specsString} 
                    onChange={e => setSpecsString(e.target.value)} 
                  />
                </div>

                <div className="md:col-span-2 space-y-3">
                  <label className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400 ml-6">Professional Analysis (Description)</label>
                  <textarea placeholder="Describe the professional value and technical superiority of this asset..." className="w-full bg-white border border-slate-100 p-8 rounded-[2.5rem] outline-none h-44 font-medium shadow-sm focus:ring-2 focus:ring-[#0033A0] resize-none" value={newProduct.description} onChange={e => setNewProduct({...newProduct, description: e.target.value})} />
                </div>
                
                <button type="submit" className="md:col-span-2 bg-[#0033A0] text-white py-7 rounded-full font-black uppercase tracking-[0.3em] shadow-2xl transition-all hover:bg-blue-700 active:scale-[0.98] text-[11px] mt-6">
                  Authorize Registry Placement
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

      <div className="bg-white rounded-[3rem] md:rounded-[5rem] border border-slate-100 shadow-[0_30px_60px_-12px_rgba(0,0,0,0.05)] overflow-hidden mb-40">
        <div className="p-10 md:p-14 border-b border-slate-50 flex items-center justify-between bg-slate-50/40">
          <h2 className="text-3xl md:text-4xl font-black tracking-tight text-slate-950 leading-none">Registry Database.</h2>
          <span className="text-[11px] font-black text-slate-400 uppercase tracking-[0.5em]">{products.length} Items Indexed</span>
        </div>
        <div className="overflow-x-auto">
          {products.length > 0 ? (
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/20 border-b border-slate-100">
                  <th className="px-10 py-10 text-[10px] font-black uppercase tracking-[0.4em] text-slate-300">Visual Asset</th>
                  <th className="px-10 py-10 text-[10px] font-black uppercase tracking-[0.4em] text-slate-300">Identification</th>
                  <th className="px-10 py-10 text-[10px] font-black uppercase tracking-[0.4em] text-slate-300">Technical Spec</th>
                  <th className="px-10 py-10 text-[10px] font-black uppercase tracking-[0.4em] text-slate-300 text-center">Market Value</th>
                  <th className="px-10 py-10 text-[10px] font-black uppercase tracking-[0.4em] text-slate-300 text-right">Control</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {products.map(p => (
                  <tr key={p.id} className="hover:bg-slate-50/50 transition-all group">
                    <td className="px-10 py-8">
                      <div className="w-24 h-24 bg-slate-50 rounded-[2rem] overflow-hidden p-3 flex items-center justify-center border border-slate-100 shadow-sm">
                        <img src={p.image} className="max-w-full max-h-full object-contain group-hover:scale-110 transition-transform duration-500" alt={p.name} />
                      </div>
                    </td>
                    <td className="px-10 py-10">
                      <span className="font-black text-2xl text-slate-950 group-hover:text-[#0033A0] transition-colors block leading-tight mb-2">{p.name}</span>
                      <div className="flex items-center gap-3">
                        <span className="text-[10px] text-slate-400 font-black uppercase tracking-widest">{p.brand}</span>
                        <span className={`text-[8px] font-black uppercase tracking-widest px-3 py-1 rounded-full ${
                          p.status === 'Hot' ? 'bg-orange-100 text-orange-600' : 
                          p.status === 'Featured' ? 'bg-blue-100 text-blue-600' : 
                          p.status === 'New' ? 'bg-green-100 text-green-600' : 'bg-slate-100 text-slate-500'
                        }`}>{p.status}</span>
                      </div>
                    </td>
                    <td className="px-10 py-10">
                      <div className="flex flex-wrap gap-2">
                        {p.ram && <span className="text-[9px] font-black bg-white border border-slate-100 px-3 py-1.5 rounded-xl text-slate-500 uppercase tracking-widest shadow-sm">{p.ram}</span>}
                        {p.storage && <span className="text-[9px] font-black bg-white border border-slate-100 px-3 py-1.5 rounded-xl text-slate-500 uppercase tracking-widest shadow-sm">{p.storage}</span>}
                      </div>
                    </td>
                    <td className="px-10 py-10 text-center font-black text-2xl text-slate-950 tracking-tighter">{formatPrice(p.price)}</td>
                    <td className="px-10 py-10 text-right">
                      <button 
                        onClick={(e) => confirmDelete(e, p.id, p.name)} 
                        className="inline-flex items-center gap-3 px-6 py-3.5 bg-red-50 text-red-500 rounded-2xl font-black uppercase tracking-[0.2em] text-[10px] hover:bg-red-500 hover:text-white transition-all shadow-sm active:scale-95 group/del"
                      >
                        <Icons.Trash />
                        <span className="hidden sm:inline">Delete</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className="py-56 text-center bg-slate-50/10">
              <div className="w-28 h-28 bg-white rounded-full flex items-center justify-center mx-auto mb-10 text-slate-100 shadow-xl border border-slate-50">
                <Icons.Shop />
              </div>
              <p className="text-3xl font-black text-slate-300 tracking-tighter mb-6 leading-none">Registry Interface Offline.</p>
              <button onClick={() => setIsAdding(true)} className="text-[#0033A0] font-black uppercase tracking-[0.4em] text-[11px] hover:scale-110 transition-transform flex items-center gap-3 mx-auto">
                <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-ping"></span>
                Initialize Database Entry
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Admin;
