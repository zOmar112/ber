import { useState } from 'react';
import { supabase } from '../../lib/supabase';
import logo from '../../assets/logo.jpg';

export default function Footer() {
  const [phone, setPhone] = useState('');
  const [status, setStatus] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubscribe = async (e) => {
    e.preventDefault();
    setErrorMessage('');
    
    const phoneRegex = /^01\d{9}$/;
    if (!phoneRegex.test(phone)) {
      setStatus('error');
      setErrorMessage('الرقم يجب أن يكون 11 رقماً ويبدأ بـ 01');
      return;
    }

    setStatus('loading');
    
    const { error } = await supabase
      .from('subscribers')
      .insert([{ phone }]);

    if (error) {
      setStatus('error');
      if (error.code === '23505') {
        setErrorMessage('هذا الرقم مسجل بالفعل');
      } else {
        setErrorMessage('حدث خطأ، يرجى المحاولة مرة أخرى');
      }
    } else {
      setStatus('success');
      setPhone('');
    }
  };
  return (
    <footer className="relative bg-dark text-cream">
      {/* Gold accent line at top */}
      <div className="h-[2px] bg-gradient-to-r from-transparent via-gold to-transparent"></div>
      
      <div className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center items-center gap-3 mb-4">
            <img 
              src={logo} 
              alt="Ber Store Logo" 
              className="h-10 w-10 object-cover rounded-full border border-gold/30 shadow-sm" 
            />
            <h2 className="font-playfair text-2xl font-bold text-gold">Ber Store</h2>
          </div>
          <p className="text-sm text-cream/70 mb-6 font-tajawal">
            الأناقة والفخامة في مكان واحد.
          </p>

          {/* Signup Section */}
          <div className="max-w-md mx-auto mb-8 bg-cream/5 p-6 rounded-2xl border border-gold/20">
            <h3 className="text-gold font-tajawal font-bold text-lg mb-4">اشتركي ليصلك كل جديد</h3>
            <form onSubmit={handleSubscribe} className="flex flex-col gap-3">
              <div className="relative">
                <input
                  type="tel"
                  placeholder="01XXXXXXXXX"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  dir="ltr"
                  className={`w-full px-4 py-3 rounded-xl bg-white/10 border text-cream placeholder-cream/40 focus:outline-none focus:ring-1 transition-colors ${
                    status === 'error' ? 'border-red-500 focus:ring-red-500 focus:border-red-500' : 'border-gold/30 focus:ring-gold focus:border-gold'
                  }`}
                />
              </div>
              {status === 'error' && <p className="text-red-500 text-sm text-right font-tajawal">{errorMessage}</p>}
              {status === 'success' && <p className="text-green-400 text-sm text-right font-tajawal">تم تسجيلك بنجاح!</p>}
              
              <button
                type="submit"
                disabled={status === 'loading'}
                className="w-full bg-gold hover:bg-gold/90 text-dark font-bold py-3 px-4 rounded-xl transition-all font-tajawal disabled:opacity-70"
              >
                {status === 'loading' ? 'جاري الاشتراك...' : 'اشتراك'}
              </button>
            </form>
          </div>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-6 mb-8 text-sm font-tajawal">
            <a href="#" className="text-cream/60 hover:text-gold transition-colors duration-300 min-h-[44px] flex items-center justify-center px-4">انستغرام</a>
            <a href="#" className="text-cream/60 hover:text-gold transition-colors duration-300 min-h-[44px] flex items-center justify-center px-4">تويتر</a>
            <a href="#" className="text-cream/60 hover:text-gold transition-colors duration-300 min-h-[44px] flex items-center justify-center px-4">واتساب</a>
          </div>
          <div className="w-32 h-[1px] bg-gradient-to-r from-transparent via-cream/20 to-transparent mx-auto mb-6"></div>
          <div className="text-xs text-cream/40 font-tajawal">
            &copy; {new Date().getFullYear()} Ber Store. جميع الحقوق محفوظة.
          </div>
        </div>
      </div>
    </footer>
  );
}
