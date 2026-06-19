import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { motion } from 'framer-motion';
import { isNewProduct } from '../utils/helpers';
import { User } from 'lucide-react';

export default function Home() {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [reviews, setReviews] = useState([]);

  const [reviewForm, setReviewForm] = useState({ name: '', rating: 5, comment: '' });
  const [reviewSuccess, setReviewSuccess] = useState(false);

  const handleReviewSubmit = async () => {
    if (!reviewForm.name || !reviewForm.comment) return;
    await supabase.from('reviews').insert([reviewForm]);
    setReviewSuccess(true);
    setReviewForm({ name: '', rating: 5, comment: '' });
    // Refresh reviews
    const { data } = await supabase
      .from('reviews')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(6);
    setReviews(data || []);
    setTimeout(() => setReviewSuccess(false), 3000);
  };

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
    const fetchReviews = async () => {
      const { data } = await supabase
        .from('reviews')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(6);
      setReviews(data || []);
    };
    fetchProducts();
    fetchReviews();
  }, []);

  const storyText = "نقدم أرقى تشكيلات العبايات المصممة بعناية لتناسب ذوقك وأناقتك";
  const storyWords = storyText.split(" ");

  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="w-full"
    >
      {/* ===== HERO SECTION ===== */}
      <section className="relative w-full min-h-screen flex items-center justify-center bg-cream overflow-hidden">
        {/* Decorative background elements */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-20 right-20 w-[500px] h-[500px] bg-primary-light/20 rounded-full blur-[120px] animate-float"></div>
          <div className="absolute bottom-20 left-20 w-[400px] h-[400px] bg-gold/8 rounded-full blur-[100px] animate-float" style={{ animationDelay: '3s' }}></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/3 rounded-full blur-[150px]"></div>
          
          {/* Pure CSS Rose Petals */}
          <div className="petals-container">
            {[...Array(20)].map((_, i) => (
              <div 
                key={i} 
                className="petal" 
                style={{ 
                  left: `${Math.random() * 100}%`, 
                  width: `${Math.random() * 10 + 8}px`,
                  height: `${Math.random() * 10 + 8}px`,
                  animationDelay: `${Math.random() * 10}s`,
                  animationDuration: `${Math.random() * 8 + 8}s`
                }}
              ></div>
            ))}
          </div>
        </div>

        <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
          {/* Main headline */}
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold text-dark mb-6 leading-tight tracking-tight font-heading-1"
          >
            أناقتك تبدأ من <span className="text-primary">هنا</span>
          </motion.h1>

          {/* Gold decorative line */}
          <div className="flex justify-center mb-8">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: "12rem" }}
              transition={{ duration: 1, delay: 0.6, ease: "easeInOut" }}
              className="h-[1px] bg-gradient-to-r from-transparent via-gold to-transparent"
            ></motion.div>
          </div>

          {/* Subtitle */}
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            className="text-lg md:text-2xl text-dark/60 font-light max-w-2xl mx-auto leading-relaxed font-tajawal"
          >
            تشكيلة حصرية من العبايات الخليجية الفاخرة
          </motion.p>

          {/* CTA Button */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="mt-12"
          >
            <Link 
              to="/collection"
              className="shine-effect inline-flex items-center justify-center px-10 py-4 text-base font-medium font-tajawal rounded-full text-white bg-primary hover:bg-primary-dark transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
            >
              اكتشفي المجموعة
            </Link>
          </motion.div>
        </div>

        {/* Bottom fade to white */}
        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-white to-transparent z-10"></div>
      </section>

      {/* ===== FEATURED PRODUCTS SECTION ===== */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="text-4xl md:text-5xl font-bold text-dark mb-4 font-heading-1"
            >
              أبرز المنتجات
            </motion.h2>
            <motion.div 
              initial={{ width: 0 }}
              whileInView={{ width: "6rem" }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="h-[1px] bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mt-4"
            ></motion.div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-10 mb-14">
            {featuredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
              >
                <Link 
                  to={`/product/${product.id}`}
                  className="group block bg-white rounded-2xl overflow-hidden border border-transparent hover:border-primary-light/60 transition-all duration-300 hover:shadow-[0_8px_40px_rgba(160,104,122,0.1)] hover:-translate-y-2"
                >
                  {/* Image: 70% height */}
                  <div className="relative aspect-[2/3] overflow-hidden bg-cream">
                    <motion.img 
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.3 }}
                      src={product.image} 
                      alt={product.name}
                      className="w-full h-full object-cover origin-center"
                    />
                    {/* Category badge */}
                    <div className="absolute top-4 right-4">
                      <span className="inline-block px-3 py-1.5 bg-primary-light text-primary text-xs font-bold font-tajawal rounded-full shadow-sm">
                        {product.category}
                      </span>
                    </div>
                    {isNewProduct(product.created_at) && (
                      <div className="absolute top-[8px] left-[8px] bg-[#C9A87C] text-[#2C1810] text-[12px] font-bold px-[10px] py-[4px] rounded-[6px] shadow-sm z-10">
                        وصل جديد
                      </div>
                    )}
                  </div>
                  
                  {/* Product info: 30% height */}
                  <div className="p-3 sm:p-5 text-right">
                    <h3 className="text-sm sm:text-lg font-bold text-dark mb-1 sm:mb-2 group-hover:text-primary transition-colors duration-300 line-clamp-1 font-tajawal">
                      {product.name}
                    </h3>
                    <div className="flex items-center justify-between mt-2 sm:mt-4">
                      <p className="text-gold font-bold text-sm sm:text-lg dir-ltr font-tajawal">
                        {product.price.toLocaleString('ar-EG')} ج.م
                      </p>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
          
          <div className="text-center">
            <Link 
              to="/collection"
              className="shine-effect inline-flex items-center justify-center px-10 py-3.5 text-base font-medium font-tajawal rounded-full text-white bg-primary hover:bg-primary-dark transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5"
            >
              عرض المجموعة كاملة
            </Link>
          </div>
        </div>
      </section>

      {/* Thin gold horizontal divider */}
      <motion.div 
        initial={{ width: 0 }}
        whileInView={{ width: "100%" }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, ease: "easeInOut" }}
        className="h-[1px] bg-gradient-to-r from-transparent via-gold to-transparent"
      ></motion.div>

      {/* ===== ABOUT SECTION ===== */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-cream text-center">
        <div className="max-w-3xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-bold text-dark mb-6 font-heading-1"
          >
            من نحن
          </motion.h2>
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: "4rem" }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-[1px] bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mb-8"
          ></motion.div>
          <p className="text-xl md:text-2xl text-dark/70 font-light leading-relaxed font-tajawal flex flex-wrap justify-center gap-1.5">
            {storyWords.map((word, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
              >
                {word}
              </motion.span>
            ))}
          </p>
        </div>
      </section>

      {/* ===== REVIEWS SECTION ===== */}
      {reviews.length > 0 && (
        <>
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: "100%" }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="h-[1px] bg-gradient-to-r from-transparent via-gold to-transparent"
          ></motion.div>
          <section className="py-20 px-4 sm:px-6 lg:px-8 bg-cream dark:bg-dark text-center">
            <div className="max-w-[1100px] mx-auto">
              <div className="mb-8">
                <motion.h2 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="text-4xl md:text-[40px] font-bold text-[#2C1810] dark:text-[#FAF6F5] mb-4 font-heading-1"
                >
                  آراء عملائنا
                </motion.h2>
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: "4rem" }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="h-[1px] bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mt-4"
                ></motion.div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {reviews.map((r, index) => (
                  <motion.div 
                    key={r.id} 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="bg-[#FFFFFF] dark:bg-[#2C1820] border border-[#E8D5D8] dark:border-[#4D3040] rounded-2xl py-8 px-6 shadow-[0_4px_20px_rgba(0,0,0,0.08)] text-right flex flex-col relative"
                  >
                    <div className="absolute top-4 right-6 text-[#C9A87C] text-[48px] font-serif leading-none select-none opacity-80">
                      "
                    </div>
                    <p className="text-[15px] leading-[1.7] text-[#2C1810] dark:text-[#FAF6F5] flex-grow z-10 pt-8">
                      {r.comment}
                    </p>
                    <div className="mt-3 flex flex-col items-end">
                      <div className="text-[#C9A87C] text-[18px] tracking-widest mb-1 dir-ltr">
                        {'★'.repeat(r.rating)}{'☆'.repeat(5 - r.rating)}
                      </div>
                      <strong className="text-[16px] font-bold text-[#2C1810] dark:text-[#FAF6F5] mt-3">{r.name}</strong>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        </>
      )}

      {/* ===== SUBMIT REVIEW FORM ===== */}
      <motion.div 
        initial={{ width: 0 }}
        whileInView={{ width: "100%" }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, ease: "easeInOut" }}
        className="h-[1px] bg-gradient-to-r from-transparent via-gold to-transparent"
      ></motion.div>
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-cream dark:bg-dark text-center">
        <div className="max-w-[1100px] mx-auto flex justify-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-full max-w-[500px] bg-[#FFFFFF] dark:bg-[#2C1820] border border-[#E8D5D8] dark:border-[#4D3040] rounded-2xl p-10 shadow-[0_4px_20px_rgba(0,0,0,0.08)] text-right"
          >
            <div className="text-center mb-6">
              <h2 className="font-heading-1 text-[28px] text-[#2C1810] dark:text-[#FAF6F5] mb-2">شاركينا رأيك</h2>
              <p className="text-sm text-[#2C1810]/60 dark:text-[#FAF6F5]/60">رأيك يهمنا ويسعدنا</p>
            </div>

            <input 
              placeholder="اسمك" 
              value={reviewForm.name} 
              onChange={e => setReviewForm({...reviewForm, name: e.target.value})} 
              className="w-full mb-4 py-[14px] px-4 border border-[#E8D5D8] dark:border-[#4D3040] rounded-[10px] bg-transparent text-[#2C1810] dark:text-[#FAF6F5] focus:border-[#A0687A] focus:ring-1 focus:ring-[#A0687A] outline-none transition-all placeholder:text-[#2C1810]/40 dark:placeholder:text-[#FAF6F5]/40" 
            />
            
            <textarea 
              placeholder="اكتبي تجربتك..." 
              value={reviewForm.comment}
              onChange={e => setReviewForm({...reviewForm, comment: e.target.value})} 
              className="w-full mb-4 py-[14px] px-4 border border-[#E8D5D8] dark:border-[#4D3040] rounded-[10px] bg-transparent text-[#2C1810] dark:text-[#FAF6F5] focus:border-[#A0687A] focus:ring-1 focus:ring-[#A0687A] outline-none transition-all placeholder:text-[#2C1810]/40 dark:placeholder:text-[#FAF6F5]/40 resize-none" 
              rows="4" 
            />
            
            <div className="my-5 flex justify-center gap-2" dir="ltr">
              {[1,2,3,4,5].map(star => (
                <span 
                  key={star} 
                  onClick={() => setReviewForm({...reviewForm, rating: star})}
                  className="cursor-pointer text-[32px] transition-transform hover:scale-110"
                  style={{color: star <= reviewForm.rating ? '#C9A87C' : '#ccc'}}
                >
                  ★
                </span>
              ))}
            </div>
            
            <button 
              onClick={handleReviewSubmit} 
              className="w-full py-[14px] bg-[#A0687A] hover:bg-[#8B5468] text-white rounded-full font-semibold transition-colors duration-300"
            >
              إرسال الرأي
            </button>
            
            {reviewSuccess && (
              <motion.p 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="mt-6 text-[#A0687A] text-center font-medium flex items-center justify-center gap-2"
              >
                <span className="text-gold text-lg">✨</span>
                شكراً! تم إرسال رأيك بنجاح 🌸
              </motion.p>
            )}
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
}
