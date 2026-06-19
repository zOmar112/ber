import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../../lib/supabase';
import { Trash2, RefreshCw, CheckCircle, PackageOpen, X, Star, MessageSquare } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Loader from '../../components/Loader';

const presetColors = [
  { hex: '#000000', name: 'أسود' },
  { hex: '#FFFFFF', name: 'أبيض' },
  { hex: '#1B2A4A', name: 'كحلي' },
  { hex: '#C8A97E', name: 'بيج' },
  { hex: '#6B3F2A', name: 'بني' },
  { hex: '#C19A6B', name: 'جملي' },
  { hex: '#808080', name: 'رمادي' },
  { hex: '#6B6B2A', name: 'زيتي' },
  { hex: '#6B0F1A', name: 'عنابي' },
  { hex: '#2D5A27', name: 'أخضر غامق' },
  { hex: '#C4A0A0', name: 'وردي باهت' },
  { hex: '#B8A0C8', name: 'ليلكي' },
  { hex: '#C8A020', name: 'خردلي' },
  { hex: '#008080', name: 'تيل' },
  { hex: '#E8836A', name: 'مرجاني' },
  { hex: '#87CEEB', name: 'سماوي' },
  { hex: '#C9A84C', name: 'ذهبي' },
  { hex: '#C0C0C0', name: 'فضي' },
  { hex: '#CC0000', name: 'أحمر' },
  { hex: '#2B4FCC', name: 'أزرق ملكي' }
];

export default function Dashboard() {
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Form State
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('كويتي');
  const [sizes, setSizes] = useState([]);
  const [selectedColors, setSelectedColors] = useState([]);
  const [imageFiles, setImageFiles] = useState([]);
  const [imagePreviews, setImagePreviews] = useState([]);

  // Messages & UI State
  const [nameError, setNameError] = useState('');
  const [priceError, setPriceError] = useState('');
  const [imageError, setImageError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [uploading, setUploading] = useState(false);

  const [activeTab, setActiveTab] = useState('products');
  const [subscribers, setSubscribers] = useState([]);
  const [loadingSubscribers, setLoadingSubscribers] = useState(false);
  const [copied, setCopied] = useState(false);

  // Reviews state
  const [reviews, setReviews] = useState([]);
  const [loadingReviews, setLoadingReviews] = useState(false);
  const [reviewName, setReviewName] = useState('');
  const [reviewRating, setReviewRating] = useState(0);
  const [reviewHover, setReviewHover] = useState(0);
  const [reviewComment, setReviewComment] = useState('');
  const [reviewSuccess, setReviewSuccess] = useState('');
  const [reviewError, setReviewError] = useState('');
  const [submittingReview, setSubmittingReview] = useState(false);

  const availableSizes = ['50', '52', '54', '56', '58', '60', '62'];
  const categories = ['كويتي', 'إماراتي', 'سعودي', 'قطري'];

  const fetchProducts = async () => {
    setLoading(true);
    const { data } = await supabase
      .from('products')
      .select('*')
      .order('created_at', { ascending: false });
    setProducts(data || []);
    setLoading(false);
  };

  const fetchSubscribers = async () => {
    setLoadingSubscribers(true);
    const { data } = await supabase
      .from('subscribers')
      .select('*')
      .order('created_at', { ascending: false });
    setSubscribers(data || []);
    setLoadingSubscribers(false);
  };

  const fetchReviews = async () => {
    setLoadingReviews(true);
    const { data } = await supabase
      .from('reviews')
      .select('*')
      .order('created_at', { ascending: false });
    setReviews(data || []);
    setLoadingReviews(false);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    if (activeTab === 'subscribers') {
      fetchSubscribers();
    } else if (activeTab === 'reviews') {
      fetchReviews();
    }
  }, [activeTab]);

  const handleAddReview = async (e) => {
    e.preventDefault();
    setReviewError('');
    if (!reviewName.trim()) return setReviewError('يجب إدخال الاسم');
    if (!reviewRating) return setReviewError('يجب اختيار تقييم');
    if (!reviewComment.trim()) return setReviewError('يجب إدخال التعليق');
    setSubmittingReview(true);
    const { error } = await supabase.from('reviews').insert([{
      name: reviewName.trim(),
      rating: reviewRating,
      comment: reviewComment.trim(),
    }]);
    setSubmittingReview(false);
    if (!error) {
      setReviewSuccess('تمت إضافة الرأي بنجاح');
      setReviewName('');
      setReviewRating(0);
      setReviewComment('');
      fetchReviews();
      setTimeout(() => setReviewSuccess(''), 3000);
    } else {
      setReviewError('حدث خطأ أثناء الإضافة');
    }
  };

  const handleDeleteReview = async (id) => {
    const confirmed = window.confirm('هل أنت متأكد من حذف هذا التعليق؟');
    if (!confirmed) return;

    setReviews(prev => prev.filter(r => r.id !== id));

    const { error } = await supabase
      .from('reviews')
      .delete()
      .eq('id', id);

    if (error) {
      console.error('Delete error:', error);
      fetchReviews();
    }
  };

  const handleCopyNumbers = () => {
    const numbers = subscribers.map(sub => sub.phone).join(',');
    navigator.clipboard.writeText(numbers);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleLogout = () => {
    localStorage.removeItem('isAdmin');
    navigate('/admin/login');
  };

  const handleSizeToggle = (size) => {
    setSizes(prev =>
      prev.includes(size)
        ? prev.filter(s => s !== size)
        : [...prev, size]
    );
  };

  const uploadImage = async (file) => {
    const fileExt = file.name.split('.').pop();
    const fileName = `${Date.now()}_${Math.random().toString(36).substring(2)}.${fileExt}`;

    const { data, error } = await supabase.storage
      .from('products-images')
      .upload(fileName, file, {
        cacheControl: '3600',
        upsert: true
      });

    if (error) {
      throw new Error(error.message);
    }

    const { data: urlData } = supabase.storage
      .from('products-images')
      .getPublicUrl(fileName);

    console.log('Image URL:', urlData.publicUrl);

    return urlData.publicUrl;
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();

    // Validation
    let isValid = true;
    setNameError('');
    setPriceError('');
    setImageError('');
    setSuccessMessage('');

    if (!name.trim()) {
      setNameError('يجب إدخال اسم المنتج');
      isValid = false;
    }

    if (!price || Number(price) <= 0) {
      setPriceError('السعر يجب أن يكون أكبر من 0');
      isValid = false;
    }

    if (imageFiles.length === 0) {
      setImageError('من فضلك ارفع صورة واحدة على الأقل');
      isValid = false;
    }

    if (!isValid) return;

    setUploading(true);

    try {
      // 1. Upload Images
      const imageUrls = await Promise.all(imageFiles.map(uploadImage));
      const firstImage = imageUrls[0] || null;

      // 2. Prepare product data
      const productData = {
        name,
        description,
        price: Number(price),
        category,
        sizes,
        colors: selectedColors,
        image: firstImage,
        images: imageUrls,
        is_sold: false
      };

      console.log('Product data being saved:', productData);

      const { error: dbError } = await supabase
        .from('products')
        .insert([productData]);

      if (!dbError) {
        setSuccessMessage('تم إضافة المنتج بنجاح');

        // Reset Form
        setName('');
        setDescription('');
        setPrice('');
        setCategory('كويتي');
        setSizes([]);
        setSelectedColors([]);
        setImageFiles([]);
        setImagePreviews([]);

        // Refresh list
        fetchProducts();

        setTimeout(() => setSuccessMessage(''), 3000);
      } else {
        console.error(dbError);
        alert('حدث خطأ أثناء إضافة المنتج للقاعدة');
      }
    } catch (err) {
      console.error(err);
      alert('حدث خطأ أثناء رفع الصورة أو حفظ المنتج');
    } finally {
      setUploading(false);
    }
  };

  const handleToggleSold = async (id, currentStatus) => {
    const { error } = await supabase
      .from('products')
      .update({ is_sold: !currentStatus })
      .eq('id', id);

    if (!error) {
      fetchProducts();
    } else {
      alert('حدث خطأ أثناء تعديل حالة المنتج');
    }
  };

  const handleDeleteProduct = async (id) => {
    if (window.confirm('هل أنت متأكد من الحذف؟')) {
      const product = products.find(p => p.id === id);
      if (product) {
        try {
          const getFileNameFromUrl = (url) => {
            if (!url) return null;
            const parts = url.split('/products-images/');
            return parts[1] || null;
          };

          const filesToDelete = [];
          if (product.image) {
            const fileName = getFileNameFromUrl(product.image);
            if (fileName) filesToDelete.push(fileName);
          }
          if (product.images && product.images.length > 0) {
            product.images.forEach(img => {
              const fileName = getFileNameFromUrl(img);
              if (fileName && !filesToDelete.includes(fileName)) {
                filesToDelete.push(fileName);
              }
            });
          }

          if (filesToDelete.length > 0) {
            await supabase.storage
              .from('products-images')
              .remove(filesToDelete);
          }
        } catch (err) {
          console.error('Error deleting images from storage:', err);
        }
      }

      const { error } = await supabase
        .from('products')
        .delete()
        .eq('id', id);

      if (!error) {
        fetchProducts();
      } else {
        alert('حدث خطأ أثناء حذف المنتج');
      }
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="min-h-screen bg-cream pb-12 font-tajawal"
    >
      {/* Top Bar */}
      <div className="bg-white shadow-[0_2px_20px_rgba(44,24,16,0.04)] border-b border-primary-light/30 px-4 sm:px-6 lg:px-8 py-4 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold text-dark">لوحة التحكم</h1>
          <button
            onClick={handleLogout}
            className="px-5 py-2 bg-red-500 hover:bg-red-600 text-white rounded-full font-medium transition-all duration-300 shadow-sm"
          >
            تسجيل خروج
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        {/* Tabs */}
        <div className="flex gap-4 mb-8 border-b border-primary-light/30 pb-4 flex-wrap">
          <button
            onClick={() => setActiveTab('products')}
            className={`px-6 py-2 rounded-full font-bold transition-all ${activeTab === 'products' ? 'bg-primary text-white shadow-md' : 'bg-white text-dark/70 hover:bg-primary/10'}`}
          >
            المنتجات
          </button>
          <button
            onClick={() => setActiveTab('subscribers')}
            className={`px-6 py-2 rounded-full font-bold transition-all ${activeTab === 'subscribers' ? 'bg-primary text-white shadow-md' : 'bg-white text-dark/70 hover:bg-primary/10'}`}
          >
            المشتركين
          </button>
          <button
            onClick={() => setActiveTab('reviews')}
            className={`px-6 py-2 rounded-full font-bold transition-all ${activeTab === 'reviews' ? 'bg-primary text-white shadow-md' : 'bg-white text-dark/70 hover:bg-primary/10'}`}
          >
            آراء العملاء
          </button>
        </div>

        {activeTab === 'products' ? (
          <div className="flex flex-col lg:flex-row gap-8">

            {/* Right Side: Add Product Form */}
            <div className="w-full lg:w-1/3 order-1 lg:order-2">
              <div className="bg-white rounded-2xl p-6 shadow-[0_4px_40px_rgba(160,104,122,0.06)] border border-primary-light/30 sticky top-24">
                <h2 className="text-xl font-bold text-dark mb-6 border-b border-primary-light/30 pb-4">إضافة منتج جديد</h2>

                {successMessage && (
                  <div className="mb-6 p-4 bg-green-50 text-green-700 border border-green-200 rounded-xl flex items-center gap-2">
                    <CheckCircle className="w-5 h-5" />
                    {successMessage}
                  </div>
                )}

                <form onSubmit={handleAddProduct} className="space-y-5">
                  <div>
                    <label className="block text-sm font-medium text-dark mb-1">اسم المنتج</label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        setNameError('');
                      }}
                      className={`w-full px-4 py-2 rounded-xl border focus:ring-1 outline-none transition-colors duration-300 ${nameError ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : 'border-dark/15 focus:border-primary focus:ring-primary'}`}
                    />
                    {nameError && <p className="text-red-500 text-xs mt-1">{nameError}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-dark mb-1">الوصف</label>
                    <textarea
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      rows="3"
                      className="w-full px-4 py-2 rounded-xl border border-dark/15 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors duration-300 resize-none"
                    ></textarea>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-dark mb-1">السعر</label>
                      <input
                        type="number"
                        value={price}
                        onChange={(e) => {
                          setPrice(e.target.value);
                          setPriceError('');
                        }}
                        placeholder="بالجنيه المصري"
                        className={`w-full px-4 py-2 rounded-xl border focus:ring-1 outline-none transition-colors duration-300 ${priceError ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : 'border-dark/15 focus:border-primary focus:ring-primary'}`}
                      />
                      {priceError && <p className="text-red-500 text-xs mt-1">{priceError}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-dark mb-1">القسم</label>
                      <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className="w-full px-4 py-2 rounded-xl border border-dark/15 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors duration-300 bg-white"
                      >
                        {categories.map(cat => (
                          <option key={cat} value={cat}>{cat}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-dark mb-2">المقاسات</label>
                    <div className="flex flex-wrap gap-3">
                      {availableSizes.map(size => (
                        <label key={size} className="flex items-center gap-1 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={sizes.includes(size)}
                            onChange={() => handleSizeToggle(size)}
                            className="w-4 h-4 text-primary rounded border-dark/20 focus:ring-primary accent-primary"
                          />
                          <span className="text-sm font-medium text-dark/70 dir-ltr inline-block">{size}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Color Picker */}
                  <div>
                    <label className="block text-sm font-medium text-dark mb-2">الألوان</label>
                    <div className="flex flex-wrap gap-2 mb-3">
                      {presetColors.map((color, idx) => {
                        const isSelected = selectedColors.some(c => c.hex === color.hex);
                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => {
                              if (isSelected) {
                                setSelectedColors(prev => prev.filter(c => c.hex !== color.hex));
                              } else {
                                setSelectedColors(prev => [...prev, color]);
                              }
                            }}
                            className={`w-8 h-8 rounded-full border shadow-sm transition-all duration-300 focus:outline-none ${isSelected ? 'ring-2 ring-primary ring-offset-2 border-primary scale-110' : 'border-dark/15 hover:scale-105'}`}
                            style={{ backgroundColor: color.hex }}
                            title={color.name}
                          />
                        );
                      })}
                    </div>
                    {/* Selected Colors Tags */}
                    {selectedColors.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-2">
                        {selectedColors.map((color, idx) => (
                          <div key={idx} className="flex items-center gap-2 bg-primary-light/30 px-3 py-1.5 rounded-full border border-primary/20 text-xs text-dark shadow-sm">
                            <span className="w-3 h-3 rounded-sm border border-dark/10" style={{ backgroundColor: color.hex }}></span>
                            <span className="font-medium">{color.name}</span>
                            <button
                              type="button"
                              onClick={() => setSelectedColors(prev => prev.filter(c => c.hex !== color.hex))}
                              className="text-red-500 hover:text-red-700 focus:outline-none"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Image Upload */}
                  <div>
                    <label className="block text-sm font-medium text-dark mb-2">صور المنتج (الحد الأقصى 5 صور)</label>
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={(e) => {
                        if (e.target.files) {
                          const files = Array.from(e.target.files);

                          if (imageFiles.length + files.length > 5) {
                            setImageError('يمكنك رفع 5 صور كحد أقصى');
                            return;
                          }

                          setImageError('');
                          setImageFiles(prev => [...prev, ...files]);

                          const newPreviews = files.map(file => URL.createObjectURL(file));
                          setImagePreviews(prev => [...prev, ...newPreviews]);
                        }
                      }}
                      className="block w-full text-sm text-dark/70 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-semibold file:bg-primary-light/50 file:text-primary hover:file:bg-primary-light cursor-pointer border border-dark/15 p-2 rounded-xl bg-white transition-colors duration-300"
                    />
                    {imagePreviews.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-3">
                        {imagePreviews.map((preview, idx) => (
                          <div key={idx} className="relative">
                            <img src={preview} alt={`Preview ${idx + 1}`} className="w-20 h-28 object-cover rounded-lg border border-primary-light shadow-sm" />
                            <button
                              type="button"
                              onClick={() => {
                                setImageFiles(prev => prev.filter((_, i) => i !== idx));
                                setImagePreviews(prev => prev.filter((_, i) => i !== idx));
                              }}
                              className="absolute -top-2 -right-2 bg-white text-red-500 rounded-full shadow-md hover:bg-red-50 p-1 border border-red-200 transition-colors duration-300"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                    {imageError && <p className="text-red-500 text-xs mt-1">{imageError}</p>}
                  </div>

                  <motion.button
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    disabled={uploading}
                    className={`shine-effect w-full mt-2 text-white font-bold py-3 px-4 rounded-full transition-all duration-300 shadow-md flex justify-center items-center gap-2 ${uploading ? 'bg-primary/50 cursor-not-allowed' : 'bg-primary hover:bg-primary-dark hover:shadow-lg'}`}
                  >
                    {uploading ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        جاري الإضافة...
                      </>
                    ) : (
                      'إضافة منتج'
                    )}
                  </motion.button>
                </form>
              </div>
            </div>

            {/* Left Side: Products List */}
            <div className="w-full lg:w-2/3 order-2 lg:order-1">
              <div className="bg-white rounded-2xl p-6 shadow-[0_4px_40px_rgba(160,104,122,0.06)] border border-primary-light/30 min-h-[500px]">
                <div className="flex justify-between items-center mb-6 border-b border-primary-light/30 pb-4">
                  <h2 className="text-xl font-bold text-dark flex items-center gap-2">
                    <PackageOpen className="w-6 h-6 text-primary" />
                    المنتجات الحالية ({products.length})
                  </h2>
                  <button
                    onClick={fetchProducts}
                    className="p-2 text-dark/50 hover:text-primary transition-colors duration-300 focus:outline-none"
                    title="تحديث القائمة"
                  >
                    <RefreshCw className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} />
                  </button>
                </div>

                {loading && products.length === 0 ? (
                  <div className="flex justify-center items-center h-40">
                    <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
                  </div>
                ) : products.length === 0 ? (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center py-16 text-dark/40"
                  >
                    لا توجد منتجات حالياً. أضف منتجك الأول!
                  </motion.div>
                ) : (
                  <motion.div layout className="space-y-4">
                    <AnimatePresence>
                      {products.map((product, index) => (
                        <motion.div
                          layout
                          key={product.id}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: 20 }}
                          transition={{ duration: 0.3, delay: index * 0.05 }}
                          className="flex flex-col sm:flex-row items-center gap-4 p-4 border border-dark/8 rounded-xl hover:bg-cream/50 transition-all duration-300"
                        >
                          <div className="w-16 h-20 flex-shrink-0 bg-cream rounded-md overflow-hidden border border-primary-light/40">
                            {product.image ? (
                              <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-xs text-dark/30">لا صورة</div>
                            )}
                          </div>

                          <div className="flex-grow text-center sm:text-right">
                            <h3 className="font-bold text-dark">{product.name}</h3>
                            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mt-1">
                              <span className="text-xs px-2 py-0.5 bg-primary-light text-primary rounded-full font-bold">
                                {product.category}
                              </span>
                              <span className="text-sm font-medium text-gold dir-ltr">
                                {product.price.toLocaleString('ar-EG')} ج.م
                              </span>
                            </div>
                          </div>

                          <div className="flex flex-wrap items-center justify-center gap-3 mt-4 sm:mt-0">
                            <div className="min-w-[80px] text-center">
                              {product.is_sold ? (
                                <span className="inline-block px-3 py-1 bg-red-100 text-red-700 text-xs font-bold rounded-full">تم البيع</span>
                              ) : (
                                <span className="inline-block px-3 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full">متاح</span>
                              )}
                            </div>

                            <button
                              onClick={() => handleToggleSold(product.id, product.is_sold)}
                              className={`px-3 py-1.5 text-sm font-medium rounded-full transition-all duration-300 border focus:outline-none ${product.is_sold
                                ? 'bg-white border-orange-500 text-orange-500 hover:bg-orange-50'
                                : 'bg-orange-500 border-orange-500 text-white hover:bg-orange-600'
                                }`}
                            >
                              {product.is_sold ? 'إعادة عرض' : 'تم البيع'}
                            </button>

                            <button
                              onClick={() => handleDeleteProduct(product.id)}
                              className="p-1.5 text-red-500 hover:bg-red-50 rounded-full transition-all duration-300 border border-transparent hover:border-red-200 focus:outline-none"
                              title="حذف المنتج"
                            >
                              <Trash2 className="w-5 h-5" />
                            </button>
                          </div>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </motion.div>
                )}
              </div>
            </div>

          </div>
        ) : activeTab === 'subscribers' ? (
          <div className="bg-white rounded-2xl p-6 shadow-[0_4px_40px_rgba(160,104,122,0.06)] border border-primary-light/30">
            <div className="flex justify-between items-center mb-6 border-b border-primary-light/30 pb-4">
              <h2 className="text-xl font-bold text-dark">المشتركين ({subscribers.length})</h2>
              <button
                onClick={handleCopyNumbers}
                className="px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg font-medium transition-all duration-300 shadow-sm flex items-center gap-2"
              >
                {copied ? 'تم النسخ' : 'نسخ كل الأرقام'}
              </button>
            </div>
            {loadingSubscribers ? (
              <div className="flex justify-center items-center h-40">
                <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
              </div>
            ) : subscribers.length === 0 ? (
              <div className="text-center py-16 text-dark/40">لا يوجد مشتركين حالياً.</div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {subscribers.map((sub, idx) => (
                  <div key={sub.id || idx} className="p-4 border border-dark/10 rounded-xl bg-cream/30 text-center font-medium text-dark dir-ltr">
                    {sub.phone}
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          /* ===== REVIEWS TAB ===== */
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Add Review Form */}
            <div className="w-full lg:w-1/3">
              <div className="bg-white rounded-2xl p-6 shadow-[0_4px_40px_rgba(160,104,122,0.06)] border border-primary-light/30 sticky top-24">
                <h2 className="text-xl font-bold text-dark mb-6 border-b border-primary-light/30 pb-4 flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-primary" />
                  إضافة رأي جديد
                </h2>

                {reviewSuccess && (
                  <div className="mb-4 p-4 bg-green-50 text-green-700 border border-green-200 rounded-xl flex items-center gap-2">
                    <CheckCircle className="w-5 h-5" />
                    {reviewSuccess}
                  </div>
                )}

                <form onSubmit={handleAddReview} className="space-y-5">
                  <div>
                    <label className="block text-sm font-medium text-dark mb-1">الاسم</label>
                    <input
                      type="text"
                      value={reviewName}
                      onChange={(e) => setReviewName(e.target.value)}
                      className="w-full px-4 py-2 rounded-xl border border-dark/15 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors duration-300"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-dark mb-2">التقييم</label>
                    <div className="flex gap-2 flex-row-reverse justify-end">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setReviewRating(star)}
                          onMouseEnter={() => setReviewHover(star)}
                          onMouseLeave={() => setReviewHover(0)}
                          className="focus:outline-none transition-transform duration-150 hover:scale-110"
                        >
                          <Star
                            className={`w-8 h-8 transition-colors duration-150 ${star <= (reviewHover || reviewRating)
                              ? 'text-gold fill-gold'
                              : 'text-dark/20'
                              }`}
                            fill={star <= (reviewHover || reviewRating) ? 'currentColor' : 'none'}
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-dark mb-1">التعليق</label>
                    <textarea
                      value={reviewComment}
                      onChange={(e) => setReviewComment(e.target.value)}
                      rows="4"
                      className="w-full px-4 py-2 rounded-xl border border-dark/15 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors duration-300 resize-none"
                    />
                  </div>

                  {reviewError && <p className="text-red-500 text-sm">{reviewError}</p>}

                  <motion.button
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    disabled={submittingReview}
                    className={`shine-effect w-full text-white font-bold py-3 px-4 rounded-full transition-all duration-300 shadow-md flex justify-center items-center gap-2 ${submittingReview ? 'bg-primary/50 cursor-not-allowed' : 'bg-primary hover:bg-primary-dark hover:shadow-lg'
                      }`}
                  >
                    {submittingReview ? (
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : 'إضافة رأي'}
                  </motion.button>
                </form>
              </div>
            </div>

            {/* Reviews List */}
            <div className="w-full lg:w-2/3">
              <div className="bg-white rounded-2xl p-6 shadow-[0_4px_40px_rgba(160,104,122,0.06)] border border-primary-light/30 min-h-[300px]">
                <div className="flex justify-between items-center mb-6 border-b border-primary-light/30 pb-4">
                  <h2 className="text-xl font-bold text-dark">الآراء الحالية ({reviews.length})</h2>
                  <button onClick={fetchReviews} className="p-2 text-dark/50 hover:text-primary transition-colors duration-300">
                    <RefreshCw className={`w-5 h-5 ${loadingReviews ? 'animate-spin' : ''}`} />
                  </button>
                </div>

                {loadingReviews && reviews.length === 0 ? (
                  <div className="flex justify-center items-center h-40">
                    <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin" />
                  </div>
                ) : reviews.length === 0 ? (
                  <div className="text-center py-16 text-dark/40">لا توجد آراء حالياً.</div>
                ) : (
                  <div className="space-y-4">
                    <AnimatePresence mode="popLayout">
                      {reviews.map((review, index) => (
                        <motion.div
                          key={review.id}
                          layout
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3, delay: index * 0.04 }}
                          className="flex items-start gap-4 p-4 border border-dark/8 rounded-xl hover:bg-cream/50 transition-all duration-300 overflow-hidden"
                        >
                          <div className="flex-grow text-right">
                            <div className="flex items-center justify-end gap-2 mb-1">
                              <span className="font-bold text-dark">{review.name}</span>
                              <div className="flex gap-0.5">
                                {[1, 2, 3, 4, 5].map(s => (
                                  <Star key={s} className={`w-4 h-4 ${s <= review.rating ? 'text-gold fill-gold' : 'text-dark/20'}`} fill={s <= review.rating ? 'currentColor' : 'none'} />
                                ))}
                              </div>
                            </div>
                            <p className="text-dark/65 text-sm leading-relaxed">{review.comment}</p>
                          </div>
                          <button
                            onClick={() => handleDeleteReview(review.id)}
                            className="p-1.5 text-red-500 hover:bg-red-50 rounded-full border border-transparent hover:border-red-200 transition-all duration-300 flex-shrink-0"
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}
