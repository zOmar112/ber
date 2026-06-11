import { MessageCircle, Camera, Phone } from 'lucide-react';

export default function Contact() {
  return (
    <div className="w-full min-h-screen bg-cream py-16 px-4 sm:px-6 lg:px-8 animate-fade-in flex flex-col items-center justify-center">
      <div className="max-w-xl w-full text-center mb-10">
        <h1 className="text-4xl md:text-5xl font-bold text-charcoal mb-4">تواصلي معنا</h1>
        <div className="w-24 h-1 bg-gold mx-auto rounded-full"></div>
      </div>
      
      <div className="max-w-md w-full bg-white rounded-3xl shadow-xl border border-gold/10 p-8 text-center relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-gold/5 rounded-bl-full -z-10"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-gold/5 rounded-tr-full -z-10"></div>
        
        <p className="text-xl text-charcoal/80 mb-8 font-medium">
          يسعدنا الرد على استفساراتك
        </p>

        <div className="flex flex-col gap-5">
          {/* WhatsApp Button */}
          <a 
            href="https://wa.me/201000000000" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 w-full bg-[#25D366] hover:bg-[#128C7E] text-white py-4 px-6 rounded-2xl font-bold text-lg transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-1"
          >
            <MessageCircle className="w-6 h-6" />
            واتساب
          </a>

          {/* Instagram Button */}
          <a 
            href="https://instagram.com/placeholder" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 w-full bg-gradient-to-r from-[#833AB4] via-[#FD1D1D] to-[#F56040] hover:opacity-90 text-white py-4 px-6 rounded-2xl font-bold text-lg transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-1"
          >
            <Camera className="w-6 h-6" />
            إنستاجرام
          </a>

          {/* Phone Display */}
          <div className="flex items-center justify-center gap-3 w-full bg-cream border border-gold/20 text-charcoal py-4 px-6 rounded-2xl font-bold text-lg mt-2">
            <Phone className="w-6 h-6 text-gold" />
            <span className="dir-ltr">01000000000</span>
          </div>
        </div>
      </div>
    </div>
  );
}
