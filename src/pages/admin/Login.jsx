import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function Login() {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (password === import.meta.env.VITE_ADMIN_PASSWORD) {
      localStorage.setItem('isAdmin', 'true');
      navigate('/admin');
    } else {
      setError('كلمة المرور غلط');
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="min-h-screen flex items-center justify-center bg-cream px-4"
    >
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
        className="max-w-md w-full bg-white p-8 rounded-3xl shadow-[0_4px_40px_rgba(160,104,122,0.08)] border border-primary-light/40 text-center relative overflow-hidden"
      >
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary-light/15 rounded-bl-full -z-10"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-gold/5 rounded-tr-full -z-10"></div>
        
        <h1 className="text-3xl font-bold text-dark mb-2 font-tajawal">لوحة التحكم</h1>
        <div className="w-16 h-[1px] bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mb-8"></div>
        
        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <input
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError('');
              }}
              placeholder="كلمة المرور"
              className="w-full px-4 py-3 rounded-xl border border-dark/15 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors duration-300 dir-ltr text-center font-tajawal"
              dir="ltr"
            />
            {error && (
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-red-500 text-sm mt-2 font-tajawal"
              >
                {error}
              </motion.p>
            )}
          </div>
          
          <motion.button
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            className="shine-effect w-full bg-primary hover:bg-primary-dark text-white font-bold py-3 px-4 rounded-full font-tajawal transition-colors shadow-md hover:shadow-lg"
          >
            دخول
          </motion.button>
        </form>
      </motion.div>
    </motion.div>
  );
}
