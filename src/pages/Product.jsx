import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';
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
  const [loading, setLoading] = useState(true);
  const [mainImageIndex, setMainImageIndex] = useState(0);

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('id', id)
        .maybeSingle();

      console.log('Raw colors data:', data?.colors)
      console.log('Colors type:', typeof data?.colors)
      console.log('Is array:', Array.isArray(data?.colors))
      if (data?.colors && data?.colors[0]) {
        console.log('First color:', data.colors[0])
        console.log('First color type:', typeof data.colors[0])
      }

      setProduct(data);
      setLoading(false);
    };
    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="w-full min-h-[60vh] flex items-center justify-center bg-cream">
        <div className="w-12 h-12 border-4 border-gold border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="w-full min-h-[60vh] flex flex-col items-center justify-center bg-cream">
        <h2 className="text-3xl font-bold text-charcoal mb-4">المنتج غير موجود</h2>
        <Link to="/collection" className="text-gold hover:underline">العودة للمجموعة</Link>
      </div>
    );
  }

  const decodedName = safeDecode(product.name);
  const colorsList = parseColors(product.colors);
  const whatsappMessage = encodeURIComponent(`مرحباً، أود الاستفسار عن ${decodedName} (كود: ${product.id})`);
  const whatsappUrl = `https://wa.me/201000000000?text=${whatsappMessage}`;
  
  const images = (product.images && product.images.length > 0) 
    ? product.images 
    : [product.image].filter(Boolean);

  return (
    <div className="w-full min-h-screen bg-cream py-12 px-4 sm:px-6 lg:px-8 animate-fade-in">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row gap-10 md:gap-16">

          {/* Product Image (Right side on desktop due to RTL) */}
          <div className="w-full md:w-1/2">
            <div className="rounded-3xl overflow-hidden shadow-lg border border-gold/20 aspect-[2/3] mb-4">
              <img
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
                    className={`flex-shrink-0 w-20 h-28 rounded-xl overflow-hidden border-2 transition-all focus:outline-none ${
                      mainImageIndex === idx ? 'border-gold scale-105 shadow-md' : 'border-transparent hover:border-gold/50 opacity-80 hover:opacity-100'
                    }`}
                  >
                    <img src={imgUrl} alt={`${product.name} ${idx + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Details (Left side on desktop due to RTL) */}
          <div className="w-full md:w-1/2 flex flex-col justify-center">
            {/* Category Badge */}
            <div className="mb-4">
              <span className="inline-block px-4 py-1 bg-gold/10 text-gold text-sm font-semibold rounded-full border border-gold/30">
                {safeDecode(product.category)}
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold text-charcoal mb-6 leading-tight">
              {decodedName}
            </h1>

            <p className="text-3xl text-gold font-bold mb-8">
              {product.price.toLocaleString('ar-EG')} ج.م
            </p>

            <p className="text-lg text-charcoal/80 leading-relaxed mb-10 font-light">
              {safeDecode(product.description)}
            </p>

            {/* Sizes */}
            <div className="mb-8">
              <h3 className="text-sm font-bold text-charcoal mb-4 uppercase tracking-wider">المقاسات المتوفرة</h3>
              <div className="flex flex-wrap gap-3">
                {!product.sizes || product.sizes.length === 0 ? (
                  <span className="text-charcoal/60 font-medium">غير محدد</span>
                ) : (
                  product.sizes.map((size) => (
                    <button
                      key={size}
                      className="w-12 h-12 rounded-full border-2 border-charcoal/20 flex items-center justify-center text-charcoal font-medium hover:border-gold hover:text-gold transition-colors focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold"
                    >
                      {size}
                    </button>
                  ))
                )}
              </div>
            </div>

            {/* Colors */}
            <div className="mb-10">
              <h3 className="text-sm font-bold text-charcoal mb-4 uppercase tracking-wider">الألوان</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '8px' }}>
                {colorsList.map((color, index) => (
                  <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <div style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '50%',
                      backgroundColor: color.hex,
                      border: '2px solid #e0e0e0',
                      flexShrink: 0
                    }} />
                    <span style={{ fontSize: '13px', color: '#666' }}>{color.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* WhatsApp Button */}
            <div className="mt-auto pt-8 border-t border-charcoal/10">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#128C7E] text-white py-4 px-8 rounded-xl font-bold text-lg transition-colors shadow-lg hover:shadow-xl"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
                </svg>
                استفسر عبر واتساب
              </a>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
