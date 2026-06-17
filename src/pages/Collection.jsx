import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { motion, AnimatePresence } from 'framer-motion';
import Loader from '../components/Loader';
import { isNewProduct } from '../utils/helpers';

export default function Collection() {
  const [activeFilter, setActiveFilter] = useState('الكل');
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const categories = ['الكل', 'كويتي', 'إماراتي', 'سعودي', 'قطري'];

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

  if (loading) {
    return <Loader />;
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="w-full min-h-screen bg-cream py-12 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-bold text-dark font-heading-1 mb-4"
          >
            مجموعتنا
          </motion.h1>
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: "6rem" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-[1px] bg-gradient-to-r from-transparent via-gold to-transparent mx-auto"
          ></motion.div>
        </div>
        
        {/* Filter Bar with Sliding Background */}
        <div className="flex overflow-x-auto justify-start sm:justify-center gap-3 md:gap-4 mb-12 pb-4 scrollbar-hide">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveFilter(category)}
              className={`relative flex-shrink-0 min-h-[44px] px-6 py-2.5 rounded-full text-sm font-medium font-tajawal transition-colors duration-300 border ${
                activeFilter === category
                  ? 'border-primary text-white shadow-md'
                  : 'border-primary text-primary hover:bg-primary/5'
              }`}
            >
              {activeFilter === category && (
                <motion.div
                  layoutId="activeFilterBg"
                  className="absolute inset-0 bg-primary rounded-full -z-10"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              <span className="relative z-10">{category}</span>
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <motion.div 
          layout
          className="grid grid-cols-2 lg:grid-cols-3 gap-5 md:gap-8"
        >
          <AnimatePresence mode='popLayout'>
            {filteredProducts.map((product, index) => (
              <motion.div
                layout
                key={product.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
              >
                <Link 
                  to={`/product/${product.id}`}
                  className="group block bg-white rounded-2xl overflow-hidden border border-transparent hover:border-primary-light/60 transition-all duration-300 hover:shadow-[0_8px_40px_rgba(160,104,122,0.1)] hover:-translate-y-2"
                >
                  {/* Image Container */}
                  <div className="relative aspect-[2/3] overflow-hidden bg-cream">
                    <motion.img 
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.3 }}
                      src={product.image} 
                      alt={product.name}
                      className="w-full h-full object-cover origin-center"
                    />
                    <div className="absolute top-3 right-3 md:top-4 md:right-4">
                      <span className="inline-block px-2.5 py-1 md:px-3 md:py-1.5 bg-primary-light text-primary text-[10px] md:text-xs font-bold font-tajawal rounded-full shadow-sm">
                        {product.category}
                      </span>
                    </div>
                    {isNewProduct(product.created_at) && (
                      <div className="absolute top-[8px] left-[8px] bg-[#C9A87C] text-[#2C1810] text-[12px] font-bold px-[10px] py-[4px] rounded-[6px] shadow-sm z-10">
                        وصل جديد
                      </div>
                    )}
                  </div>
                  
                  {/* Product Info */}
                  <div className="p-4 md:p-5 text-right">
                    <h3 className="text-sm md:text-lg font-bold text-dark mb-1 md:mb-2 group-hover:text-primary transition-colors duration-300 line-clamp-1 font-tajawal">
                      {product.name}
                    </h3>
                    <div className="flex items-center justify-between mt-2 md:mt-4">
                      <p className="text-gold font-bold text-sm md:text-lg dir-ltr font-tajawal">
                        {product.price.toLocaleString('ar-EG')} ج.م
                      </p>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        
        {filteredProducts.length === 0 && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20 text-dark/50 text-lg font-tajawal"
          >
            لا توجد منتجات حالياً
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
