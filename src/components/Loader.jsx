import { motion } from 'framer-motion';

export default function Loader() {
  return (
    <div className="w-full min-h-[60vh] flex flex-col items-center justify-center bg-cream">
      <motion.div
        animate={{ opacity: [0.4, 1, 0.4], scale: [0.95, 1.05, 0.95] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="font-playfair text-4xl font-bold text-primary tracking-wider"
      >
        Ber Store
      </motion.div>
    </div>
  );
}
