
import React from 'react';
import { WHATSAPP_NUMBER } from '../constants';

interface WhatsAppButtonProps {
  productName?: string;
  className?: string;
  customMessage?: string;
}

const WhatsAppButton: React.FC<WhatsAppButtonProps> = ({ productName, className, customMessage }) => {
  const handleClick = () => {
    let message = "Hello Home of Electronics, I'm interested in your premium products.";
    if (productName) {
      message = `Hello Home of Electronics, I'm interested in the ${productName}. Please share more details.`;
    }
    if (customMessage) {
      message = customMessage;
    }
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`, '_blank');
  };

  if (!productName && !className) {
    return (
      <button
        onClick={handleClick}
        className="fixed bottom-36 md:bottom-44 lg:bottom-12 right-6 z-[55] bg-[#25D366] text-white p-5 rounded-[1.5rem] shadow-2xl hover:scale-110 active:scale-95 transition-all duration-300 flex items-center justify-center group border border-white/20"
        aria-label="Chat on WhatsApp"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12.012 2c-5.508 0-9.987 4.479-9.987 9.988 0 1.757.455 3.41 1.253 4.85l-1.332 4.859 4.973-1.305c1.401.765 2.998 1.196 4.693 1.196 5.508 0 9.988-4.479 9.988-9.988 0-5.508-4.479-9.988-9.988-9.988zm0 18.275c-1.545 0-3.055-.395-4.385-1.144l-.314-.179-3.264.856.871-3.176-.197-.313c-.818-1.303-1.251-2.822-1.251-4.351 0-4.563 3.712-8.275 8.275-8.275 4.563 0 8.275 3.712 8.275 8.275 0 4.563-3.712 8.275-8.275 8.275zm4.751-6.208c-.26-.13-1.54-.759-1.777-.847-.237-.087-.41-.13-.583.13-.173.26-.67.847-.822 1.021-.152.173-.304.195-.565.065-.26-.13-1.097-.404-2.09-1.288-.773-.69-1.294-1.542-1.446-1.802-.152-.26-.016-.4.114-.53.117-.117.26-.304.39-.456.13-.152.173-.26.26-.434.087-.173.043-.325-.022-.455-.065-.13-.583-1.407-.797-1.928-.208-.507-.417-.438-.57-.446-.148-.007-.317-.009-.486-.009-.169 0-.444.063-.677.317-.233.254-.889.868-.889 2.116 0 1.248.908 2.455 1.034 2.623.126.169 1.787 2.728 4.329 3.824.605.261 1.077.417 1.444.534.607.193 1.16.166 1.597.101.488-.073 1.54-.629 1.756-1.235.216-.607.216-1.127.151-1.235-.065-.108-.238-.173-.499-.303z"></path></svg>
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs group-hover:ml-3 whitespace-nowrap text-[10px] font-black uppercase tracking-widest transition-all duration-500">Concierge</span>
      </button>
    );
  }

  return (
    <button
      onClick={handleClick}
      className={`bg-slate-950 text-white px-10 py-5 rounded-full font-black uppercase tracking-widest hover:bg-slate-800 transition-all flex items-center justify-center space-x-3 text-xs shadow-xl active:scale-95 ${className}`}
    >
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12.012 2c-5.508 0-9.987 4.479-9.987 9.988 0 1.757.455 3.41 1.253 4.85l-1.332 4.859 4.973-1.305c1.401.765 2.998 1.196 4.693 1.196 5.508 0 9.988-4.479 9.988-9.988 0-5.508-4.479-9.988-9.988-9.988zm0 18.275c-1.545 0-3.055-.395-4.385-1.144l-.314-.179-3.264.856.871-3.176-.197-.313c-.818-1.303-1.251-2.822-1.251-4.351 0-4.563 3.712-8.275 8.275-8.275 4.563 0 8.275 3.712 8.275 8.275 0 4.563-3.712 8.275-8.275 8.275zm4.751-6.208c-.26-.13-1.54-.759-1.777-.847-.237-.087-.41-.13-.583.13-.173.26-.67.847-.822 1.021-.152.173-.304.195-.565.065-.26-.13-1.097-.404-2.09-1.288-.773-.69-1.294-1.542-1.446-1.802-.152-.26-.016-.4.114-.53.117-.117.26-.304.39-.456.13-.152.173-.26.26-.434.087-.173.043-.325-.022-.455-.065-.13-.583-1.407-.797-1.928-.208-.507-.417-.438-.57-.446-.148-.007-.317-.009-.486-.009-.169 0-.444.063-.677.317-.233.254-.889.868-.889 2.116 0 1.248.908 2.455 1.034 2.623.126.169 1.787 2.728 4.329 3.824.605.261 1.077.417 1.444.534.607.193 1.16.166 1.597.101.488-.073 1.54-.629 1.756-1.235.216-.607.216-1.127.151-1.235-.065-.108-.238-.173-.499-.303z"></path></svg>
      <span>WhatsApp Inquiry</span>
    </button>
  );
};

export default WhatsAppButton;
