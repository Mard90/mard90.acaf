import React, { useState } from 'react';
import { siteConfig } from '../../data/mock';
import { MessageCircle, X, Phone } from 'lucide-react';
import { Button } from '../ui/button';

const WhatsAppButton = () => {
  const [isOpen, setIsOpen] = useState(false);

  const handleWhatsAppClick = (number) => {
    const message = encodeURIComponent('Olá! Gostaria de mais informações sobre a ACAF.');
    window.open(`https://wa.me/351${number}?text=${message}`, '_blank');
  };

  return (
    <div className="fixed bottom-24 right-6 z-50">
      {/* Numbers popup */}
      {isOpen && (
        <div className="absolute bottom-16 right-0 bg-white rounded-lg shadow-xl p-4 mb-2 min-w-[200px] animate-fade-in">
          <p className="text-sm font-medium text-gray-700 mb-3">Contacte-nos via WhatsApp</p>
          <div className="space-y-2">
            {siteConfig.whatsappNumbers.map((number, index) => (
              <button
                key={index}
                onClick={() => handleWhatsAppClick(number)}
                className="flex items-center gap-2 w-full p-2 rounded-lg hover:bg-green-50 transition-colors text-left"
              >
                <Phone className="w-4 h-4 text-green-600" />
                <span className="text-sm text-gray-700">+351 {number}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Main button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`relative w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 ${isOpen ? 'bg-gray-600 rotate-90' : 'bg-[#25D366] whatsapp-pulse'}`}
        aria-label="WhatsApp"
      >
        {isOpen ? (
          <X className="w-6 h-6 text-white" />
        ) : (
          <MessageCircle className="w-6 h-6 text-white" />
        )}
      </button>
    </div>
  );
};

export default WhatsAppButton;
