import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router';
import { Search, ShoppingCart, User, Package, Monitor, Table, Smartphone, Cpu, Mouse, Headphones, MapPin, LogOut } from 'lucide-react';
import { useCart, useAuth } from '../../context.jsx';
import { motion, AnimatePresence } from 'motion/react';

export function StoreLayout({ children }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { cartCount } = useCart();
  const { currentUser, logout } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/category/all?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const categories = [
    { name: 'Ноутбуки',     path: '/category/laptops',     icon: Monitor },
    { name: 'Планшети',     path: '/category/tablets',     icon: Table },
    { name: 'Смартфони',    path: '/category/smartphones', icon: Smartphone },
    { name: 'Комплектуючі', path: '/category/components',  icon: Cpu },
    { name: 'Периферія',    path: '/category/peripherals', icon: Mouse },
    { name: 'Аксесуари',    path: '/category/accessories', icon: Headphones },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-bg-base)]">
      {/* Header */}
      <header className="h-16 flex items-center justify-between px-6 border-b border-[var(--color-border-dark)] bg-opacity-90 sticky top-0 z-50 bg-[var(--color-bg-base)] backdrop-blur">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
          <div className="w-8 h-8 rounded bg-[var(--color-brand)] flex items-center justify-center">
            <Package className="text-white w-5 h-5" />
          </div>
          <span className="text-xl font-bold text-[var(--color-brand)] tracking-tight">PrismMarket</span>
        </div>

        <form onSubmit={handleSearch} className="flex-1 max-w-xl mx-8">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Пошук за каталогом..."
              className="w-full bg-[var(--color-bg-input)] text-white pl-10 pr-4 py-2 rounded-full border border-transparent focus:border-[var(--color-brand)] outline-none text-sm transition-colors"
            />
          </div>
        </form>

        <div className="flex items-center gap-6">
          <button
            onClick={() => {
              const trackId = prompt('Введіть номер замовлення (наприклад, #O-2904-2026):');
              if (trackId) navigate('/track/' + encodeURIComponent(trackId));
            }}
            className="text-gray-300 hover:text-[var(--color-brand)] transition-colors flex items-center gap-2 text-sm font-medium"
          >
            <MapPin className="w-5 h-5" />
            <span className="hidden md:inline">Відстежити</span>
          </button>

          <button onClick={() => navigate('/cart')} className="text-gray-300 hover:text-white transition-colors relative">
            <ShoppingCart className="w-5 h-5" />
            <AnimatePresence>
              {cartCount > 0 && (
                <motion.span
                  key={cartCount}
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 15 }}
                  className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-[var(--color-brand)] text-white text-[10px] font-bold flex items-center justify-center rounded-full"
                >
                  {cartCount}
                </motion.span>
              )}
            </AnimatePresence>
          </button>

          {currentUser ? (
            <div className="flex items-center gap-3">
              <button onClick={() => navigate('/profile')} className="text-gray-300 hover:text-white transition-colors flex items-center gap-2" title={currentUser.email}>
                <User className="w-5 h-5" />
                <span className="hidden md:inline text-sm">{currentUser.displayName || currentUser.email?.split('@')[0]}</span>
              </button>
              <button onClick={handleLogout} className="text-gray-400 hover:text-red-400 transition-colors" title="Вийти">
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button onClick={() => navigate('/login')} className="text-gray-300 hover:text-white transition-colors flex items-center gap-2">
              <User className="w-5 h-5" />
              <span className="hidden md:inline text-sm">Увійти</span>
            </button>
          )}
        </div>
      </header>

      <div className="flex flex-1 max-w-[1600px] w-full mx-auto">
        {/* Sidebar */}
        <aside className="w-64 border-r border-[var(--color-border-dark)] flex flex-col py-8 px-4 h-[calc(100vh-4rem)] sticky top-16">
          <h3 className="text-xl font-bold text-white mb-2 px-4">Категорії</h3>
          <p className="text-sm text-gray-500 px-4 mb-6">Каталог товарів</p>

          <nav className="flex flex-col gap-1">
            {categories.map(cat => (
              <Link
                key={cat.path}
                to={cat.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                  location.pathname.includes(cat.path)
                    ? 'bg-[var(--color-brand)] text-white'
                    : 'text-gray-400 hover:bg-[var(--color-bg-panel)] hover:text-white'
                }`}
              >
                <cat.icon className="w-5 h-5" />
                {cat.name}
              </Link>
            ))}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8 overflow-y-auto">
          {children}
        </main>
      </div>

      {/* Footer */}
      <footer className="border-t border-[var(--color-border-dark)] py-8 px-8 flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-gray-500">
        <div className="font-bold text-[var(--color-brand)]">PrismMarket</div>
        <div className="flex gap-6">
          <Link to="/support" className="hover:text-white transition-colors">Підтримка</Link>
          <a href="#" className="hover:text-white transition-colors">Умови використання</a>
          <a href="#" className="hover:text-white transition-colors">Конфіденційність</a>
        </div>
        <div>© 2026 PrismMarket Tech. Усі права захищені.</div>
      </footer>
    </div>
  );
}