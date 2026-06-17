import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Minus, Plus, Trash2 } from 'lucide-react';

export default function Cart() {
  const { cart, updateQuantity, removeFromCart, clearCart } = useCart();

  const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
  const totalPrice = cart.reduce((total, item) => total + (item.price * item.quantity), 0);

  if (cart.length === 0) {
    return (
      <div className="w-full min-h-[60vh] flex flex-col items-center justify-center bg-cream px-4">
        <h2 className="text-3xl font-bold text-dark mb-6 font-tajawal">السلة فارغة</h2>
        <Link 
          to="/collection" 
          className="bg-primary hover:bg-primary-dark text-white px-8 py-3 rounded-full font-bold font-tajawal transition-colors shadow-md hover:shadow-lg"
        >
          تصفحي مجموعتنا
        </Link>
      </div>
    );
  }

  const buildMessage = () => {
    let msg = "مرحباً، أريد طلب التالي:\n\n";
    cart.forEach(item => {
      msg += `🛍️ *${item.name}*\n`;
      msg += `   الألوان: ${item.color.name}\n`;
      msg += `   المقاس: ${item.size}\n`;
      msg += `   الكمية: ${item.quantity}\n`;
      msg += `   السعر: ${item.price * item.quantity} ج.م\n\n`;
    });
    msg += `------------------------\n`;
    msg += `الإجمالي: ${totalPrice} ج.م`;
    return msg;
  };

  const handleSendOrder = () => {
    const message = buildMessage();
    const whatsappUrl = `https://wa.me/201000000000?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
    clearCart();
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full min-h-screen bg-cream py-12 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-5xl mx-auto">
        <h1 className="text-4xl font-bold text-dark mb-10 font-tajawal border-b border-dark/10 pb-4">
          سلة المشتريات
        </h1>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Cart Items List */}
          <div className="w-full lg:w-2/3 space-y-4">
            <AnimatePresence>
              {cart.map((item) => (
                <motion.div 
                  key={`${item.id}-${item.color.name}-${item.size}`}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="bg-white p-4 rounded-2xl shadow-sm border border-dark/5 flex flex-col sm:flex-row gap-4 items-center"
                >
                  {/* Image */}
                  <div className="w-20 h-20 flex-shrink-0 rounded-xl overflow-hidden border border-dark/10">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>

                  {/* Details */}
                  <div className="flex-grow text-center sm:text-right font-tajawal">
                    <Link to={`/product/${item.id}`} className="text-lg font-bold text-dark hover:text-primary transition-colors">
                      {item.name}
                    </Link>
                    <div className="text-sm text-dark/70 mt-1 flex flex-col sm:flex-row items-center sm:items-start gap-2 justify-center sm:justify-start">
                      <div className="flex items-center gap-1.5">
                        <span className="font-medium">المقاس:</span>
                        <span className="bg-cream px-2 py-0.5 rounded-md border border-dark/5">{item.size}</span>
                      </div>
                      <span className="hidden sm:inline text-dark/30">|</span>
                      <div className="flex items-center gap-1.5">
                        <span className="font-medium">اللون:</span>
                        <div className="flex items-center gap-1 bg-cream px-1.5 py-0.5 rounded-md border border-dark/5">
                          <div className="w-3 h-3 rounded-full border border-dark/20" style={{ backgroundColor: item.color.hex }}></div>
                          <span className="text-xs">{item.color.name}</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-primary font-bold mt-2">
                      {item.price.toLocaleString('ar-EG')} ج.م
                    </div>
                  </div>

                  {/* Controls & Subtotal */}
                  <div className="flex flex-col items-center sm:items-end gap-3 sm:min-w-[120px]">
                    {/* Quantity Controls */}
                    <div className="flex items-center bg-cream rounded-full border border-dark/10 overflow-hidden">
                      <button 
                        onClick={() => updateQuantity(item.id, item.color.name, item.size, item.quantity - 1)}
                        className="p-3 text-dark hover:bg-dark/5 hover:text-primary transition-colors disabled:opacity-50 focus:outline-none min-h-[44px] min-w-[44px] flex items-center justify-center"
                        disabled={item.quantity <= 1}
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="w-8 text-center font-tajawal font-medium text-dark text-sm">
                        {item.quantity}
                      </span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.color.name, item.size, item.quantity + 1)}
                        className="p-3 text-dark hover:bg-dark/5 hover:text-primary transition-colors focus:outline-none min-h-[44px] min-w-[44px] flex items-center justify-center"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                    
                    {/* Subtotal */}
                    <div className="text-dark font-bold font-tajawal text-sm bg-primary-light/20 px-3 py-1 rounded-full">
                      {(item.price * item.quantity).toLocaleString('ar-EG')} ج.م
                    </div>
                  </div>

                  {/* Remove Button */}
                  <button
                    onClick={() => removeFromCart(item.id, item.color.name, item.size)}
                    className="p-3 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-full transition-all mt-4 sm:mt-0 focus:outline-none min-h-[44px] min-w-[44px] flex items-center justify-center"
                    title="إزالة من السلة"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Order Summary */}
          <div className="w-full lg:w-1/3">
            <div className="bg-white p-6 rounded-3xl shadow-md border border-primary-light/40 sticky top-24 font-tajawal">
              <h2 className="text-xl font-bold text-dark mb-6 border-b border-dark/10 pb-4">
                ملخص الطلب
              </h2>
              
              <div className="space-y-4 mb-8">
                <div className="flex justify-between items-center text-dark/80">
                  <span>عدد العناصر:</span>
                  <span className="font-bold">{totalItems}</span>
                </div>
                <div className="flex justify-between items-center text-lg">
                  <span className="font-bold text-dark">الإجمالي:</span>
                  <span className="font-bold text-primary">{totalPrice.toLocaleString('ar-EG')} ج.م</span>
                </div>
              </div>

              <motion.button
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleSendOrder}
                className="w-full bg-[#25D366] hover:bg-[#128C7E] text-white py-4 px-6 rounded-xl font-bold text-lg transition-colors shadow-md hover:shadow-lg flex items-center justify-center gap-2"
              >
                إرسال الطلب عبر واتساب
              </motion.button>
            </div>
          </div>

        </div>
      </div>
    </motion.div>
  );
}
