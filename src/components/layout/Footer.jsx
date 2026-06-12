import logo from '../../assets/logo.jpg';

export default function Footer() {
  return (
    <footer className="bg-charcoal text-cream py-12 border-t border-gold/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="flex justify-center items-center gap-3 mb-4">
          <img src={logo} alt="BerStore Logo" className="h-10 w-10 object-cover rounded-full border border-gold/30 shadow-sm" />
          <h2 className="text-2xl font-bold text-gold">BerStore</h2>
        </div>
        <p className="text-sm text-cream/70 mb-6">
          الأناقة والفخامة في مكان واحد.
        </p>
        <div className="flex justify-center gap-6 mb-8 text-sm">
          <a href="#" className="hover:text-gold transition-colors duration-200">انستغرام</a>
          <a href="#" className="hover:text-gold transition-colors duration-200">تويتر</a>
          <a href="#" className="hover:text-gold transition-colors duration-200">واتساب</a>
        </div>
        <div className="text-xs text-cream/40">
          &copy; {new Date().getFullYear()} BerStore. جميع الحقوق محفوظة.
        </div>
      </div>
    </footer>
  );
}
