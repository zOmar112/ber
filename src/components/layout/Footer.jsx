export default function Footer() {
  return (
    <footer className="bg-charcoal text-cream py-12 border-t border-gold/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-2xl font-bold mb-4 text-gold">عالم العبايات</h2>
        <p className="text-sm text-cream/70 mb-6">
          الأناقة والفخامة في مكان واحد.
        </p>
        <div className="flex justify-center gap-6 mb-8 text-sm">
          <a href="#" className="hover:text-gold transition-colors duration-200">انستغرام</a>
          <a href="#" className="hover:text-gold transition-colors duration-200">تويتر</a>
          <a href="#" className="hover:text-gold transition-colors duration-200">واتساب</a>
        </div>
        <div className="text-xs text-cream/40">
          &copy; {new Date().getFullYear()} عالم العبايات. جميع الحقوق محفوظة.
        </div>
      </div>
    </footer>
  );
}
