import { useState, useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { motion, AnimatePresence } from 'framer-motion';
import Loader from '../components/Loader';
import ProductCard from '../components/ProductCard';
import { useCart } from '../context/CartContext';
import { Download } from 'lucide-react';
import { toPng } from 'html-to-image';
import { isNewProduct } from '../utils/helpers';

const safeDecode = (str) => {
  if (!str) return str;
  try {
    return decodeURIComponent(escape(str));
  } catch (e) {
    return str;
  }
};

const parseColors = (colors) => {
  if (!colors) return []
  if (Array.isArray(colors)) {
    if (typeof colors[0] === 'string') {
      try { return colors.map(c => JSON.parse(c)) }
      catch { return [] }
    }
    return colors
  }
  if (typeof colors === 'string') {
    try { return JSON.parse(colors) }
    catch { return [] }
  }
  return []
}

export default function Product() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [mainImageIndex, setMainImageIndex] = useState(0);

  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState(null);
  const [error, setError] = useState('');
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [showSizeGuide, setShowSizeGuide] = useState(false);
  const { addToCart } = useCart();
  const storyRef = useRef(null);

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('id', id)
        .maybeSingle();

      setProduct(data);

      if (data) {
        const { data: related } = await supabase
          .from('products')
          .select('*')
          .eq('category', data.category)
          .eq('is_sold', false)
          .neq('id', data.id)
          .limit(3);
        setRelatedProducts(related || []);
      }

      setLoading(false);
    };
    fetchProduct();
  }, [id]);

  if (loading) {
    return <Loader />;
  }

  if (!product) {
    return (
      <div className="w-full min-h-[60vh] flex flex-col items-center justify-center bg-cream">
        <h2 className="text-3xl font-bold text-dark mb-4 font-tajawal">المنتج غير موجود</h2>
        <Link to="/collection" className="text-primary hover:text-primary-dark hover:underline transition-colors duration-300 font-tajawal">العودة للمجموعة</Link>
      </div>
    );
  }

  const decodedName = safeDecode(product.name);
  const colorsList = parseColors(product.colors);
  
  const whatsappMessage = `مرحباً، أود الاستفسار عن هذا المنتج:
🛍️ *${decodedName}*
📁 القسم: ${safeDecode(product.category)}
💰 السعر: ${product.price} ج.م
🔗 رابط المنتج: ${window.location.href}

هل هو متاح؟`;

  const whatsappUrl = `https://wa.me/201024883837?text=${encodeURIComponent(whatsappMessage)}`;
  
  const images = (product.images && product.images.length > 0) 
    ? product.images 
    : [product.image].filter(Boolean);

  const handleAddToCart = () => {
    if (!selectedSize && product.sizes?.length > 0) {
      setError('يرجى اختيار المقاس');
      return;
    }
    if (!selectedColor && colorsList.length > 0) {
      setError('يرجى اختيار اللون');
      return;
    }

    addToCart({
      id: product.id,
      name: decodedName,
      price: product.price,
      image: images[mainImageIndex] || product.image,
      color: selectedColor || { name: 'افتراضي', hex: '#000' },
      size: selectedSize || 'افتراضي',
      quantity: 1
    });

    setToastMessage('تمت الإضافة للسلة بنجاح');
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const handleSaveStory = async () => {
    const node = document.getElementById('story-template');
    if (node) {
      try {
        const dataUrl = await toPng(node, { 
          quality: 1, 
          pixelRatio: 2,
          skipFonts: true,
          cacheBust: true,
          fontEmbedCSS: ''
        });
        const link = document.createElement('a');
        link.download = 'product-story.png';
        link.href = dataUrl;
        link.click();
        
        setToastMessage('تم حفظ الصورة، شاركيها في الستوري!');
        setShowToast(true);
        setTimeout(() => setShowToast(false), 3000);
      } catch (err) {
        console.error('Error generating story image:', err);
      }
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="w-full min-h-screen bg-cream py-12 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row gap-10 md:gap-16">

          {/* Product Image (Right side on desktop due to RTL) */}
          <motion.div 
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="w-full md:w-1/2"
          >
            <div className="rounded-3xl overflow-hidden shadow-lg border border-primary-light/40 aspect-[2/3] mb-4">
              <motion.img
                key={mainImageIndex}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
                src={images[mainImageIndex] || product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            {/* Thumbnails */}
            {images.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
                {images.map((imgUrl, idx) => (
                  <button
                    key={idx}
                    onClick={() => setMainImageIndex(idx)}
                    className={`flex-shrink-0 w-20 h-28 rounded-xl overflow-hidden border-2 transition-all duration-300 focus:outline-none ${
                      mainImageIndex === idx ? 'border-primary scale-105 shadow-md' : 'border-transparent hover:border-primary/50 opacity-80 hover:opacity-100'
                    }`}
                  >
                    <img src={imgUrl} alt={`${product.name} ${idx + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </motion.div>

          {/* Product Details (Left side on desktop due to RTL) */}
          <motion.div 
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            className="w-full md:w-1/2 flex flex-col justify-center"
          >
            {/* Category Badge */}
            <div className="mb-4 flex items-center gap-3">
              <span className="inline-block px-4 py-1.5 bg-primary-light text-primary text-sm font-bold font-tajawal rounded-full">
                {safeDecode(product.category)}
              </span>
              {isNewProduct(product.created_at) && (
                <span className="inline-block bg-[#C9A87C] text-[#2C1810] text-[12px] font-bold px-[10px] py-[4px] rounded-[6px] shadow-sm h-fit">
                  وصل جديد
                </span>
              )}
            </div>

            <h1 className="text-4xl md:text-5xl font-bold text-dark mb-6 leading-tight font-tajawal">
              {decodedName}
            </h1>

            <p className="text-3xl text-gold font-bold mb-8 font-tajawal">
              {product.price.toLocaleString('ar-EG')} ج.م
            </p>

            <p className="text-lg text-dark/70 leading-relaxed mb-10 font-light font-tajawal">
              {safeDecode(product.description)}
            </p>

            {/* Sizes */}
            <div className="mb-8">
              <h3 className="text-sm font-bold text-dark mb-4 uppercase tracking-wider font-tajawal">المقاسات المتوفرة</h3>
              <div className="flex flex-wrap gap-3">
                {!product.sizes || product.sizes.length === 0 ? (
                  <span className="text-dark/50 font-medium font-tajawal">غير محدد</span>
                ) : (
                  product.sizes.map((size, i) => (
                    <motion.button
                      key={size}
                      onClick={() => { setSelectedSize(size); setError(''); }}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ type: "spring", stiffness: 300, delay: 0.6 + (i * 0.1) }}
                      whileTap={{ scale: 0.9 }}
                      className={`min-w-[44px] min-h-[44px] flex-shrink-0 px-3 py-2 rounded-full border-2 flex items-center justify-center font-medium font-tajawal transition-colors focus:outline-none ${selectedSize === size ? 'border-primary text-primary bg-primary-light/20' : 'border-dark/15 text-dark hover:border-primary hover:text-primary'}`}
                    >
                      {size}
                    </motion.button>
                  ))
                )}
              </div>
              <button 
                onClick={() => setShowSizeGuide(true)} 
                className="mt-4 text-sm text-[#C9A87C] underline cursor-pointer font-tajawal hover:text-primary transition-colors focus:outline-none"
              >
                دليل المقاسات
              </button>
            </div>

            {/* Colors */}
            <div className="mb-10">
              <h3 className="text-sm font-bold text-dark mb-4 uppercase tracking-wider font-tajawal">الألوان</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '8px' }}>
                {colorsList.map((color, index) => (
                    <motion.div 
                    key={index} 
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ type: "spring", stiffness: 300, delay: 0.8 + (index * 0.1) }}
                    style={{ display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}
                    onClick={() => { setSelectedColor(color); setError(''); }}
                  >
                    <div style={{
                      width: '44px',
                      height: '44px',
                      borderRadius: '50%',
                      backgroundColor: color.hex,
                      border: selectedColor?.name === color.name ? '3px solid var(--primary)' : '2px solid #E8D5D8',
                      flexShrink: 0
                    }} />
                    <span className="font-tajawal" style={{ fontSize: '13px', color: '#6b5c57', fontWeight: selectedColor?.name === color.name ? 'bold' : 'normal' }}>{color.name}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            {error && <p className="text-red-500 font-tajawal mb-2">{error}</p>}
            
            <div className="mt-auto pt-8 border-t border-dark/8 flex flex-col gap-4">
              <motion.button
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleAddToCart}
                className="shine-effect w-full flex items-center justify-center gap-3 bg-primary hover:bg-primary-dark text-white py-4 px-8 rounded-full font-bold text-lg font-tajawal transition-colors shadow-lg hover:shadow-xl"
              >
                أضيفي للسلة
              </motion.button>

              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#128C7E] text-white py-4 px-8 rounded-full font-bold text-lg font-tajawal transition-colors shadow-lg hover:shadow-xl"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
                </svg>
                استفسر عبر واتساب
              </motion.a>

              <motion.button
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleSaveStory}
                className="w-full flex items-center justify-center gap-3 bg-primary hover:bg-primary-dark text-white py-3 px-6 rounded-full font-bold text-lg font-tajawal transition-colors shadow-lg hover:shadow-xl"
              >
                <Download className="w-6 h-6" />
                حفظ كستوري
              </motion.button>
            </div>
          </motion.div>

        </div>

        {relatedProducts && relatedProducts.length > 0 && (
          <div style={{marginTop: '48px'}}>
            <div style={{borderTop: '1px solid #C9A87C', marginBottom: '24px'}}/>
            <h2 style={{textAlign: 'center', marginBottom: '24px'}}>قد يعجبك أيضاً</h2>
            <div style={{display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px'}}>
              {relatedProducts.map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
      
      {/* Size Guide Modal */}
      <AnimatePresence>
        {showSizeGuide && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4"
            dir="rtl"
            onClick={() => setShowSizeGuide(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white dark:bg-[#2C1820] w-full max-w-2xl rounded-2xl shadow-xl overflow-hidden relative"
            >
              <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex justify-center items-center relative">
                <h3 className="text-xl font-bold font-tajawal text-dark dark:text-white">دليل مقاسات العبايات</h3>
                <button 
                  onClick={() => setShowSizeGuide(false)} 
                  className="absolute left-4 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 focus:outline-none"
                >
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
              </div>
              <div className="p-6 overflow-x-auto">
                <style>
                  {`
                    #size-guide-table tbody tr td {
                      color: #FAF6F5 !important;
                      padding: 10px 12px;
                      text-align: center;
                      font-size: 14px;
                    }
                    #size-guide-table tbody tr:nth-child(even) {
                      background-color: rgba(160, 104, 122, 0.15);
                    }
                    #size-guide-table tbody tr:nth-child(odd) {
                      background-color: rgba(255, 255, 255, 0.05);
                    }
                  `}
                </style>
                <table id="size-guide-table" className="w-full text-center border-collapse">
                  <thead>
                    <tr className="bg-[#A0687A] text-white font-tajawal">
                      <th className="p-3 border border-gray-200 dark:border-gray-700">مقاس العباية (بالإنش)</th>
                      <th className="p-3 border border-gray-200 dark:border-gray-700">طول العباية</th>
                      <th className="p-3 border border-gray-200 dark:border-gray-700">الطول المناسب</th>
                      <th className="p-3 border border-gray-200 dark:border-gray-700">محيط الصدر</th>
                    </tr>
                  </thead>
                  <tbody className="font-tajawal text-dark dark:text-white">
                    {[
                      { size: '50', length: '127 سم', height: '145-150 سم', chest: '38 بوصة' },
                      { size: '52', length: '132 سم', height: '150-155 سم', chest: '40 بوصة' },
                      { size: '54', length: '137 سم', height: '155-160 سم', chest: '42 بوصة' },
                      { size: '56', length: '142 سم', height: '160-165 سم', chest: '44 بوصة' },
                      { size: '58', length: '147 سم', height: '165-170 سم', chest: '46 بوصة' },
                      { size: '60', length: '152 سم', height: '170-175 سم', chest: '48 بوصة' },
                      { size: '62', length: '157 سم', height: '175-180 سم', chest: '50 بوصة' },
                    ].map((row, index) => (
                      <tr key={index}>
                        <td className="border border-gray-200 dark:border-gray-700 font-bold">{row.size}</td>
                        <td className="border border-gray-200 dark:border-gray-700">{row.length}</td>
                        <td className="border border-gray-200 dark:border-gray-700" dir="ltr">{row.height}</td>
                        <td className="border border-gray-200 dark:border-gray-700">{row.chest}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toast Notification */}
      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-8 left-1/2 transform -translate-x-1/2 bg-dark text-white px-6 py-3 rounded-full shadow-2xl z-50 font-tajawal flex items-center gap-2"
          >
            <svg className="w-5 h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
            {toastMessage}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hidden Div for Story */}
      <div className="fixed top-0 left-[-9999px] z-[-1]">
        <div 
          id="story-template"
          ref={storyRef}
          style={{ width: '1080px', height: '1920px', background: 'linear-gradient(180deg, #FAF6F5 0%, #F0E6E8 100%)' }}
          className="flex flex-col items-center px-[60px] relative font-tajawal"
        >
          {/* Logo / Text at top */}
          <div className="mt-[100px] mb-[60px] w-full text-center flex flex-col items-center">
            <span style={{ color: '#C9A87C' }} className="text-3xl mb-4">◆</span>
            <h2 className="font-playfair text-6xl font-bold text-primary tracking-tight">Ber Store</h2>
            <p className="text-3xl mt-4 tracking-wider" style={{ color: '#C9A87C' }}>للعبايات الخليجي</p>
          </div>
          
          {/* Product Image */}
          <div className="w-[860px] h-[1200px] rounded-[3rem] overflow-hidden shadow-2xl border-[2px] border-[#C9A87C] bg-cream shrink-0">
            <img src={images[mainImageIndex] || product.image} alt={product.name} className="w-full h-full object-cover" crossOrigin="anonymous" />
          </div>
          
          {/* Details */}
          <div className="flex-1 flex flex-col items-center justify-center w-full mt-[50px] mb-[120px]">
            <h1 className="text-7xl font-bold mb-8 text-center leading-tight" style={{ color: '#2C1810' }}>
              {decodedName}
            </h1>
            <p className="text-8xl font-bold flex items-center gap-4" style={{ color: '#C9A87C' }}>
              {product.price.toLocaleString('ar-EG')} <span>ج.م</span>
            </p>
          </div>
          
          {/* Decorative line */}
          <div className="absolute bottom-[100px] left-1/2 transform -translate-x-1/2 w-[60%] flex items-center justify-center">
            <div className="h-[1.5px] flex-1" style={{ background: 'linear-gradient(to right, transparent, #C9A87C)' }}></div>
            <span style={{ color: '#C9A87C' }} className="mx-6 text-2xl">◆</span>
            <div className="h-[1.5px] flex-1" style={{ background: 'linear-gradient(to left, transparent, #C9A87C)' }}></div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
