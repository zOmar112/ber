import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';

export default function Collection() {
  const [activeFilter, setActiveFilter] = useState('الكل');
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const categories = ['الكل', 'كلاسيك', 'مطرزة', 'كاجوال'];

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      const { data } = await supabase
        .from('products')
        .select('*')
        .eq('is_sold', false)
        .order('created_at', { ascending: false });
      setProducts(data || []);
      setLoading(false);
    };
    fetchProducts();
  }, []);

  const filteredProducts = activeFilter === 'الكل' 
    ? products 
    : products.filter(product => product.category === activeFilter);

  return (
    <div className="w-full min-h-screen bg-cream py-12 px-4 sm:px-6 lg:px-8 animate-fade-in">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-charcoal text-center mb-10">مجموعتنا</h1>
        
        {/* Filter Bar */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveFilter(category)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-colors duration-300 border ${
                activeFilter === category
                  ? 'bg-gold border-gold text-white shadow-md'
                  : 'bg-transparent border-charcoal/20 text-charcoal/70 hover:border-gold hover:text-gold'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
          {filteredProducts.map((product) => (
            <Link 
              key={product.id} 
              to={`/product/${product.id}`}
              className="group block bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gold/10"
            >
              {/* Image Container */}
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
              
              {/* Product Info */}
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
        
        {loading && (
          <div className="flex justify-center py-20">
            <div className="w-12 h-12 border-4 border-gold border-t-transparent rounded-full animate-spin"></div>
          </div>
        )}
        
        {filteredProducts.length === 0 && !loading && (
          <div className="text-center py-20 text-charcoal/60 text-lg">
            لا توجد منتجات حالياً
          </div>
        )}
      </div>
    </div>
  );
}
