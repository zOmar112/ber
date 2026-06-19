import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { isNewProduct } from '../utils/helpers';

export default function ProductCard({ product }) {
  return (
    <Link
      to={`/product/${product.id}`}
      className="group block bg-white rounded-2xl overflow-hidden border border-transparent hover:border-primary-light/60 transition-all duration-300 hover:shadow-[0_8px_40px_rgba(160,104,122,0.1)] hover:-translate-y-2"
    >
      <div className="relative aspect-[2/3] overflow-hidden bg-cream">
        <motion.img
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.3 }}
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover origin-center"
        />
        <div className="absolute top-3 right-3">
          <span className="inline-block px-2.5 py-1 bg-primary-light text-primary text-[10px] font-bold font-tajawal rounded-full shadow-sm">
            {product.category}
          </span>
        </div>
        {isNewProduct(product.created_at) && (
          <div className="absolute top-[8px] left-[8px] bg-[#C9A87C] text-[#2C1810] text-[12px] font-bold px-[10px] py-[4px] rounded-[6px] shadow-sm z-10">
            وصل جديد
          </div>
        )}
      </div>

      <div className="p-4 text-right">
        <h3 className="text-sm font-bold text-dark mb-1 group-hover:text-primary transition-colors duration-300 line-clamp-1 font-tajawal">
          {product.name}
        </h3>
        <p className="text-gold font-bold text-sm font-tajawal mt-2">
          {product.price.toLocaleString('ar-EG')} ج.م
        </p>
      </div>
    </Link>
  );
}
