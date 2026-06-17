import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Moon, Sun, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import logoDark from '../../assets/logo-dark.jpeg';
import logoLight from '../../assets/logo-light.jpeg';
import { useCart } from '../../context/CartContext';

export default function Navbar() {
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(() => {
    return localStorage.getItem('theme') === 'dark';
  });
  
  const { cart } = useCart();
  const cartItemCount = cart.reduce((total, item) => total + item.quantity, 0);

  const toggleTheme = () => {
    setIsDark(!isDark);
  };

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  const navLinks = [
    { name: 'الرئيسية', path: '/' },
    { name: 'المجموعات', path: '/collection' },
    { name: 'تواصلي معنا', path: '/contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  return (
    <nav 
      className={`fixed w-full top-0 z-50 transition-all duration-500 ${
        isScrolled 
          ? 'bg-white/98 shadow-[0_2px_20px_rgba(44,24,16,0.06)] py-1' 
          : 'bg-white/70 backdrop-blur-md py-2'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo on the right side in RTL */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="flex-shrink-0 flex items-center"
          >
            <Link to="/" className="flex items-center gap-3 group">
              <img 
                src={isDark ? logoDark : logoLight}
                alt="Ber Store"
                className="logo-image rounded-full border border-primary-light shadow-sm transition-transform duration-300 group-hover:scale-105" 
                style={{ height: '50px', width: '50px', objectFit: 'cover' }}
              />
              <span className="font-playfair text-2xl font-bold text-primary tracking-tight transition-colors duration-300 group-hover:text-primary-dark">
                Ber Store
              </span>
            </Link>
          </motion.div>

          {/* Navigation links on the left side in RTL (Desktop) */}
          <div className="hidden sm:flex sm:gap-8">
            {navLinks.map((link, index) => {
              const isActive = location.pathname === link.path;
              return (
                <motion.div
                  key={link.path}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.1 * index, ease: "easeOut" }}
                >
                  <Link
                    to={link.path}
                    className={`inline-flex items-center px-1 pt-1 text-sm font-medium font-tajawal transition-all duration-300 border-b-2 ${
                      isActive
                        ? 'text-primary border-primary'
                        : 'text-dark/70 border-transparent hover:text-primary hover:border-primary/40'
                    }`}
                  >
                    {link.name}
                  </Link>
                </motion.div>
              );
            })}
          </div>

          {/* Theme Toggle and Mobile menu button */}
          <div className="flex items-center gap-2 sm:gap-4">
            <Link to="/cart" className="relative p-2 text-dark hover:text-primary transition-colors duration-300 min-h-[44px] min-w-[44px] flex items-center justify-center">
              <ShoppingBag className="h-5 w-5" />
              {cartItemCount > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-1.5 py-0.5 text-xs font-bold leading-none text-white bg-primary rounded-full transform translate-x-1/4 -translate-y-1/4">
                  {cartItemCount}
                </span>
              )}
            </Link>

            <button
              onClick={toggleTheme}
              className="p-2 rounded-full border border-dark/15 text-dark hover:text-primary transition-all duration-300 focus:outline-none min-h-[44px] min-w-[44px] flex items-center justify-center"
              aria-label="Toggle Dark Mode"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={isDark ? "dark" : "light"}
                  initial={{ opacity: 0, rotate: -90, scale: 0.5 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 90, scale: 0.5 }}
                  transition={{ duration: 0.2 }}
                >
                  {isDark ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
                </motion.div>
              </AnimatePresence>
            </button>

            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="sm:hidden text-dark hover:text-primary focus:outline-none p-2 transition-colors duration-300 min-h-[44px] min-w-[44px] flex items-center justify-center"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="sm:hidden absolute top-full left-0 w-full bg-white shadow-lg border-t border-primary-light/50 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-2">
              {navLinks.map((link, index) => {
                const isActive = location.pathname === link.path;
                return (
                  <motion.div
                    key={link.path}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 * index }}
                  >
                    <Link
                      to={link.path}
                      className={`block px-4 py-3 rounded-xl text-base font-medium font-tajawal transition-all duration-300 min-h-[44px] flex items-center ${
                        isActive
                          ? 'bg-primary-light/50 text-primary'
                          : 'text-dark hover:bg-cream hover:text-primary'
                      }`}
                    >
                      {link.name}
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
