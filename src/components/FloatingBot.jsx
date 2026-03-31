import { useState, useEffect, useRef } from 'react';
import { Phone, MessageCircle, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const businessName = "Lumina AI Gaborone";

export default function FloatingBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState({
    service: '',
    email: '',
    company: ''
  });
  const [loading, setLoading] = useState(false);

  const botRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (botRef.current && !botRef.current.contains(event.target)) {
        if (step > 0) setStep(0);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [step]);

  const services = [
    { id: 'website', label: 'I need a BURS-ready Website' },
    { id: 'bot', label: 'I want a WhatsApp Lead-Gen Bot' },
    { id: 'audit', label: 'I need a Digital Compliance Audit' }
  ];

  const handleServiceSelect = (serviceId) => {
    setFormData(prev => ({ ...prev, service: serviceId }));
    setStep(1);
  };

  const handleSubmitEmail = (e) => {
    e.preventDefault();
    setStep(2);
  };

  const handleSubmitCompany = (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      const leadData = {
        timestamp: new Date().toISOString(),
        service: formData.service,
        email: formData.email,
        company: formData.company,
        source: 'website_bot',
        business: businessName
      };
      
      console.log('Lead captured:', leadData);
      
      alert('Thank you! We\'ll contact you via WhatsApp within 2 hours 🚀');
      resetBot();
    }, 1500);
  };

  const resetBot = () => {
    setStep(0);
    setFormData({ service: '', email: '', company: '' });
    setLoading(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-[1000]" ref={botRef}>
      
      {/* Floating Button */}
      <motion.button
        className="w-16 h-16 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white rounded-full shadow-2xl border-4 border-white/20 flex items-center justify-center hover:scale-110 hover:-translate-y-1 transition-all duration-300 backdrop-blur-sm"
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <Phone className="w-6 h-6" />
      </motion.button>

      {/* Bot Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="w-96 bg-gradient-to-b from-white/95 to-white/80 backdrop-blur-2xl rounded-3xl shadow-2xl border border-white/50 overflow-hidden ml-4"
          >
            
            {/* Header */}
            <div className="p-6 border-b border-green-100 bg-gradient-to-r from-green-500/10 to-green-600/10">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.768 4.03 2.04 5.487L.43 24l6.597-1.74a11.814 11.814 0 005.863 2.04c6.557 0 11.891-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-lg text-gray-900">Lumina AI Bot</h3>
                  <p className="text-sm text-gray-600">{businessName}</p>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="p-6 max-h-96 overflow-y-auto">
              
              {step === 0 && (
                <div>
                  <p className="text-gray-800 mb-6 leading-relaxed">
                    Hi! 👋 I'm here to help you get started. What service interests you most?
                  </p>
                  
                  <div className="space-y-3">
                    {services.map((service) => (
                      <motion.button
                        key={service.id}
                        onClick={() => handleServiceSelect(service.id)}
                        className="w-full flex items-center p-4 bg-white/50 hover:bg-white/80 border border-gray-200 rounded-2xl hover:shadow-lg transition-all duration-200 text-left group"
                        whileHover={{ x: 4 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-green-600 rounded-xl flex items-center justify-center flex-shrink-0 mr-4 group-hover:scale-110 transition-transform">
                          <MessageCircle className="w-6 h-6 text-white" />
                        </div>
                        <span className="font-medium text-gray-900">{service.label}</span>
                      </motion.button>
                    ))}
                  </div>

                  {/* Reset */}
                  <button
                    onClick={resetBot}
                    className="mt-6 w-full p-3 text-sm text-gray-500 hover:text-gray-700 transition-colors"
                  >
                    ❌ Close conversation
                  </button>
                </div>
              )}

              {step === 1 && (
                <div>
                  <p className="text-gray-800 mb-6">
                    Great choice! 👌 What's your email address?
                  </p>
                  <form onSubmit={handleSubmitEmail} className="space-y-4">
                    <input
                      type="email"
                      placeholder="your.email@company.com"
                      className="w-full p-4 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none text-gray-900 placeholder-gray-500"
                      value={formData.email}
                      onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                      required
                    />

                    <div className="flex gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() => setStep(0)}
                        className="flex-1 p-4 bg-gray-100 text-gray-700 rounded-2xl hover:bg-gray-200 transition-colors font-medium"
                      >
                        ← Back
                      </button>
                      <button
                        type="submit"
                        className="flex-1 p-4 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-2xl hover:from-green-600 hover:to-green-700 font-medium shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center"
                      >
                        Next →
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {step === 2 && (
                <div>
                  <p className="text-gray-800 mb-6">
                    Perfect! What's your company name?
                  </p>
                  <form onSubmit={handleSubmitCompany} className="space-y-4">
                    <input
                      type="text"
                      placeholder="Your Company Name"
                      className="w-full p-4 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none text-gray-900 placeholder-gray-500"
                      value={formData.company}
                      onChange={(e) => setFormData(prev => ({ ...prev, company: e.target.value }))}
                      required
                    />

                    <div className="flex gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="flex-1 p-4 bg-gray-100 text-gray-700 rounded-2xl hover:bg-gray-200 transition-colors font-medium"
                      >
                        ← Back
                      </button>
                      <button
                        type="submit"
                        disabled={loading}
                        className="flex-1 p-4 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-2xl hover:from-green-600 hover:to-green-700 font-medium shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {loading ? (
                          <>
                            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2"></div>
                            Sending...
                          </>
                        ) : (
                          <>
                            Submit <Send className="w-4 h-4 ml-2" />
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                  
                  {/* Summary */}
                  {formData.email && (
                    <div className="mt-6 p-4 bg-green-50 border border-green-100 rounded-2xl">
                      <p className="text-sm text-green-800">
                        We'll send you a detailed proposal via WhatsApp within 2 hours! 📱
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

