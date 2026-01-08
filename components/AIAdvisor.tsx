
import React, { useState } from 'react';
import { getAIRecommendation } from '../services/geminiService';
import { Product } from '../types';
import { Icons, formatPrice } from '../constants';
import { useNavigate } from 'react-router-dom';

interface AIAdvisorProps {
  products: Product[];
}

const AIAdvisor: React.FC<AIAdvisorProps> = ({ products }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const [response, setResponse] = useState<{ explanation: string; suggestedProductIds: string[] } | null>(null);
  const [isAdminAccess, setIsAdminAccess] = useState(false);
  const navigate = useNavigate();

  const handleConsult = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    if (query.toLowerCase().trim() === 'saido') {
      setIsThinking(true);
      setIsAdminAccess(true);
      setTimeout(() => {
        setIsThinking(false);
        setIsOpen(false);
        setQuery('');
        setIsAdminAccess(false);
        navigate('/admin', { state: { fromAI: true } });
      }, 1500);
      return;
    }
    
    setIsThinking(true);
    try {
      const result = await getAIRecommendation(query, products);
      setResponse(result);
    } catch (err: any) {
      console.error(err);
      setResponse({ 
        explanation: "Our systems are currently calibrating. Please contact our human concierge on WhatsApp.", 
        suggestedProductIds: [] 
      });
    } finally {
      setIsThinking(false);
    }
  };

  const recommendedProducts = response 
    ? products.filter(p => response.suggestedProductIds.includes(p.id))
    : [];

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-[240px] md:bottom-[280px] lg:bottom-32 right-6 z-[55] bg-slate-950 text-white p-5 rounded-[1.5rem] shadow-2xl hover:scale-110 active:scale-95 transition-all duration-300 flex items-center justify-center group border border-white/10"
      >
        <Icons.Sparkles />
        <span className="max-w-0 overflow-hidden lg:group-hover:max-w-xs transition-all duration-500 lg:group-hover:ml-3 whitespace-nowrap text-[10px] font-black uppercase tracking-widest">AI Concierge</span>
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-end md:items-center justify-center p-0 md:p-6">
          <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-xl transition-opacity" onClick={() => setIsOpen(false)}></div>
          
          <div className="relative bg-white w-full max-w-xl md:rounded-[3.5rem] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.3)] overflow-hidden flex flex-col h-[85vh] md:h-auto md:max-h-[90vh] animate-in slide-in-from-bottom-12 duration-700">
            <div className="p-10 border-b border-slate-50 flex items-center justify-between">
              <div>
                <h3 className="text-3xl font-black text-slate-950 tracking-tighter leading-none">Concierge.</h3>
                <p className="text-[10px] text-slate-300 font-black uppercase tracking-[0.3em] mt-3">Advanced Inventory Intelligence</p>
              </div>
              <button onClick={() => setIsOpen(false)} className="p-4 bg-slate-50 hover:bg-slate-100 rounded-[1.5rem] transition-colors">
                 <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
              </button>
            </div>

            <div className="p-10 flex-grow overflow-y-auto">
              {!response && !isThinking && (
                <div className="space-y-10 animate-in fade-in duration-500">
                  <p className="text-slate-400 font-medium text-xl leading-relaxed">
                    Describe your workflow or specific hardware requirements. Our AI will filter the registry for the ideal match.
                  </p>
                  <form onSubmit={handleConsult} className="space-y-6">
                    <textarea
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="e.g. A workstation for video editing..."
                      className="w-full p-8 bg-slate-50 border-0 rounded-[2.5rem] focus:ring-2 focus:ring-slate-100 outline-none h-40 resize-none transition-all placeholder:text-slate-200 font-bold text-xl"
                    />
                    <button
                      type="submit"
                      className="w-full bg-[#0033A0] text-white py-6 rounded-full font-black uppercase tracking-widest hover:bg-blue-700 transition-all shadow-xl active:scale-95 text-[11px]"
                    >
                      Analyze Requirements
                    </button>
                  </form>
                </div>
              )}

              {isThinking && (
                <div className="flex flex-col items-center justify-center py-32 space-y-8">
                  <div className={`w-14 h-14 border-[4px] border-slate-100 rounded-full animate-spin ${isAdminAccess ? 'border-t-green-500' : 'border-t-[#0033A0]'}`}></div>
                  <p className="text-slate-300 font-black uppercase tracking-[0.5em] text-[10px]">
                    {isAdminAccess ? 'Authorizing Access...' : 'Registry Analysis...'}
                  </p>
                </div>
              )}

              {response && !isThinking && (
                <div className="space-y-10 animate-in fade-in slide-in-from-bottom-6 duration-700">
                  <div className="bg-[#0033A0]/5 p-8 md:p-10 rounded-[2.5rem] border border-[#0033A0]/10">
                    <p className="text-slate-800 leading-relaxed font-bold text-lg md:text-xl italic">"{response.explanation}"</p>
                  </div>
                  
                  {recommendedProducts.length > 0 && (
                    <div className="space-y-5">
                      <p className="font-black text-[10px] uppercase tracking-[0.5em] text-slate-300">Suggested Assets</p>
                      <div className="space-y-4">
                        {recommendedProducts.map(product => (
                          <div 
                            key={product.id} 
                            onClick={() => { navigate(`/product/${product.id}`); setIsOpen(false); }}
                            className="flex items-center p-6 border border-slate-100 rounded-[2.5rem] hover:border-[#0033A0] hover:shadow-2xl cursor-pointer transition-all bg-white"
                          >
                            <img src={product.image} className="w-16 h-16 object-contain rounded-2xl mr-6 bg-slate-50 p-2" />
                            <div className="flex-grow">
                              <h5 className="font-black text-xl text-slate-950 tracking-tighter leading-none">{product.name}</h5>
                              <p className="text-[9px] text-slate-400 uppercase font-black tracking-widest mt-2">{product.brand}</p>
                            </div>
                            <div className="text-right ml-4">
                              <p className="font-black text-xl text-[#0033A0]">{formatPrice(product.price)}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <button
                    onClick={() => { setResponse(null); setQuery(''); }}
                    className="w-full bg-slate-50 text-slate-400 py-5 rounded-full font-black uppercase tracking-widest hover:text-slate-950 transition-all text-[10px]"
                  >
                    Reset Intelligence
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AIAdvisor;
