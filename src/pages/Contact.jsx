import { MessageCircle, Camera, Phone } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Contact() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="w-full min-h-screen bg-cream py-16 px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center overflow-hidden"
    >
      <div className="max-w-xl w-full text-center mb-10">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold text-dark mb-4 font-heading-1"
        >
          تواصلي معنا
        </motion.h1>
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: "6rem" }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="h-[1px] bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mt-4"
        ></motion.div>
      </div>
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
        className="max-w-md w-full bg-white rounded-3xl shadow-[0_4px_40px_rgba(160,104,122,0.08)] border border-primary-light/40 p-8 text-center relative overflow-hidden"
      >
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary-light/15 rounded-bl-full -z-10"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-gold/5 rounded-tr-full -z-10"></div>
        
        <p className="text-xl text-dark/70 mb-8 font-medium font-tajawal">
          يسعدنا الرد على استفساراتك
        </p>

        <div className="flex flex-col gap-5">
          {/* WhatsApp Button */}
          <motion.a 
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            href="https://wa.me/201024883837" 
            target="_blank" 
            rel="noopener noreferrer"
            className="shine-effect flex items-center justify-center gap-3 w-full bg-[#25D366] hover:bg-[#128C7E] text-white py-4 px-6 rounded-full font-bold text-lg font-tajawal transition-colors shadow-md hover:shadow-lg"
          >
            <MessageCircle className="w-6 h-6" />
            واتساب
          </motion.a>

          {/* Instagram Button */}
          <motion.a 
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            href="https://www.instagram.com/ber_store.3?igsh=aGxlaGVzcXAzaDE2" 
            target="_blank" 
            rel="noopener noreferrer"
            className="shine-effect flex items-center justify-center gap-3 w-full bg-gradient-to-r from-[#833AB4] via-[#FD1D1D] to-[#F56040] hover:opacity-90 text-white py-4 px-6 rounded-full font-bold text-lg font-tajawal transition-colors shadow-md hover:shadow-lg"
          >
            <Camera className="w-6 h-6" />
            إنستاجرام
          </motion.a>

          {/* Phone Display */}
          <div className="flex items-center justify-center gap-3 w-full bg-cream border border-primary-light text-dark py-4 px-6 rounded-full font-bold text-lg font-tajawal mt-2">
            <Phone className="w-6 h-6 text-gold" />
            <span className="dir-ltr">01000000000</span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
