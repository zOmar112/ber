import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (password === import.meta.env.VITE_ADMIN_PASSWORD) {
      localStorage.setItem('isAdmin', 'true');
      navigate('/admin');
    } else {
      setError('كلمة المرور غلط');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-cream px-4 animate-fade-in">
      <div className="max-w-md w-full bg-white p-8 rounded-3xl shadow-xl border border-gold/10 text-center relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-gold/5 rounded-bl-full -z-10"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-gold/5 rounded-tr-full -z-10"></div>
        
        <h1 className="text-3xl font-bold text-charcoal mb-8">لوحة التحكم</h1>
        
        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <input
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError('');
              }}
              placeholder="كلمة المرور"
              className="w-full px-4 py-3 rounded-xl border border-charcoal/20 focus:border-gold focus:ring-1 focus:ring-gold outline-none transition-colors dir-ltr text-center"
              dir="ltr"
            />
            {error && (
              <p className="text-red-500 text-sm mt-2">{error}</p>
            )}
          </div>
          
          <button
            type="submit"
            className="w-full bg-charcoal hover:bg-gold text-white font-bold py-3 px-4 rounded-xl transition-colors shadow-md hover:shadow-lg"
          >
            دخول
          </button>
        </form>
      </div>
    </div>
  );
}
