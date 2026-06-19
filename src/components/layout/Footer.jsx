import logo from '../../assets/logo.jpg';

export default function Footer() {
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

          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-6 mb-8 text-sm font-tajawal">
            <a href="https://www.instagram.com/ber_store.3?igsh=aGxlaGVzcXAzaDE2" target="_blank" rel="noopener noreferrer" className="text-cream/60 hover:text-gold transition-colors duration-300 min-h-[44px] flex items-center justify-center px-4">انستغرام</a>
            <a href="#" className="text-cream/60 hover:text-gold transition-colors duration-300 min-h-[44px] flex items-center justify-center px-4">تويتر</a>
            <a href="https://wa.me/201024883837" target="_blank" rel="noopener noreferrer" className="text-cream/60 hover:text-gold transition-colors duration-300 min-h-[44px] flex items-center justify-center px-4">واتساب</a>
          </div>
          <div className="w-32 h-[1px] bg-gradient-to-r from-transparent via-cream/20 to-transparent mx-auto mb-6"></div>
          <div className="text-xs text-cream/40 font-tajawal">
            &copy; {new Date().getFullYear()} Ber Store. جميع الحقوق محفوظة.
          </div>

          <div className="mt-4 pt-4 border-t border-cream/10 max-w-[200px] mx-auto text-[11px] text-cream/50 text-center font-tajawal">
            صنع بواسطة <a 
              href="https://www.instagram.com/omar._ibra12?igsh=MXRsNnlwbTJubXB5YQ==" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="inline-flex items-center gap-[4px] hover:text-[#C9A87C] transition-colors duration-300"
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                <line x1="17.5" y1="6.5" x2="17.5" y2="6.5"/>
              </svg>
              <span>Omar Soliman</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
