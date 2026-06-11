import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';

export default function Home() {
  const [featuredProducts, setFeaturedProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      const { data } = await supabase
        .from('products')
        .select('*')
        .eq('is_sold', false)
        .order('created_at', { ascending: false })
        .limit(3);
      setFeaturedProducts(data || []);
    };
    fetchProducts();
  }, []);

  return (
    <div className="w-full animate-fade-in">
      {/* Hero Section */}
      <section className="relative w-full h-[80vh] flex items-center justify-center bg-cream overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-cream via-cream to-cream/90 z-0"></div>
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-gold/5 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-gold/5 rounded-full blur-3xl"></div>

        <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold text-charcoal mb-6 leading-tight tracking-tight">
            أناقتك تبدأ من <span className="text-gold">هنا</span>
          </h1>
          <p className="text-lg md:text-2xl text-charcoal/70 font-light max-w-2xl mx-auto leading-relaxed">
            اكتشفي تشكيلتنا الحصرية من العبايات الفاخرة التي تجمع بين الأصالة والعصرية لتناسب ذوقك الرفيع.
          </p>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-charcoal mb-4">أبرز المنتجات</h2>
            <div className="w-24 h-1 bg-gold mx-auto rounded-full"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10 mb-12">
            {featuredProducts.map((product) => (
              <Link 
                key={product.id} 
                to={`/product/${product.id}`}
                className="group block bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gold/10"
              >
                <div className="relative aspect-[2/3] overflow-hidden bg-cream">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute top-4 right-4">
                    <span className="inline-block px-3 py-1 bg-white/90 backdrop-blur-sm text-charcoal text-xs font-semibold rounded-full border border-gold/50 shadow-sm">
                      {product.category}
                    </span>
                  </div>
                </div>
                
                <div className="p-5 text-right">
                  <h3 className="text-lg font-bold text-charcoal mb-2 group-hover:text-gold transition-colors duration-300 line-clamp-1">
                    {product.name}
                  </h3>
                  <div className="flex items-center justify-between mt-4">
                    <p className="text-gold font-bold text-lg dir-ltr">
                      {product.price.toLocaleString('ar-EG')} ج.م
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
          
          <div className="text-center">
            <Link 
              to="/collection"
              className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-full text-white bg-charcoal hover:bg-gold transition-colors duration-300 shadow-md hover:shadow-lg"
            >
              عرض المجموعة كاملة
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-cream text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl font-bold text-charcoal mb-6">قصتنا</h2>
          <div className="w-16 h-1 bg-gold mx-auto rounded-full mb-8"></div>
          <p className="text-xl md:text-2xl text-charcoal/80 font-light leading-relaxed">
            نقدم أرقى تشكيلات العبايات المصممة بعناية لتناسب ذوقك وأناقتك
          </p>
        </div>
      </section>
    </div>
  );
}
