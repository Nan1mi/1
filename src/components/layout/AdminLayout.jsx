import { Link, useNavigate, useLocation } from 'react-router';
import { User, Bell, Package, LayoutDashboard, ShoppingBag, PlusSquare, Tags } from 'lucide-react';
import { useAuth } from '../../context.jsx';

export function AdminLayout({ children }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { logout } = useAuth();

  const navItems = [
    { name: 'Панель керування',       path: '/admin',              icon: LayoutDashboard },
    { name: 'Управління товарами',    path: '/admin/products',     icon: Package },
    { name: 'Управління категоріями', path: '/admin/categories',   icon: Tags },
    { name: 'Управління замовленнями',path: '/admin/orders',       icon: ShoppingBag },
    { name: 'Додати товар',           path: '/admin/products/new', icon: PlusSquare },
  ];

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-bg-base)]">
      {/* Header */}
      <header className="h-16 flex items-center justify-between px-6 border-b border-[var(--color-border-dark)] bg-[var(--color-bg-base)]">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/admin')}>
          <div className="w-8 h-8 rounded bg-[var(--color-brand)] flex items-center justify-center">
            <Package className="text-white w-5 h-5" />
          </div>
          <span className="text-xl font-bold text-[var(--color-brand)] tracking-tight">PrismMarket</span>
          <span className="ml-2 text-xs bg-[var(--color-brand)]/20 text-[var(--color-brand)] px-2 py-0.5 rounded font-bold uppercase">Admin</span>
        </div>

        <div className="flex items-center gap-6">
          <button onClick={handleLogout} className="text-gray-300 hover:text-white transition-colors flex items-center gap-2">
            <span className="text-sm font-medium">Вийти</span>
            <User className="w-5 h-5" />
          </button>
          <button className="text-gray-300 hover:text-white transition-colors relative">
            <Bell className="w-5 h-5" />
            <span className="absolute top-0 right-0 w-2 h-2 bg-[var(--color-brand)] rounded-full"></span>
          </button>
        </div>
      </header>

      <div className="flex flex-1 mx-auto w-full">
        {/* Sidebar */}
        <aside className="w-64 border-r border-[var(--color-border-dark)] flex flex-col py-8 px-4 h-[calc(100vh-4rem)] sticky top-16">
          <h3 className="text-xl font-bold text-white mb-6 px-4">Навігація</h3>

          <nav className="flex flex-col gap-2">
            {navItems.map(item => (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                  location.pathname === item.path
                    ? 'bg-[var(--color-bg-input)] text-white'
                    : 'text-gray-400 hover:bg-[var(--color-bg-panel)] hover:text-white'
                }`}
              >
                <item.icon className="w-5 h-5" />
                {item.name}
              </Link>
            ))}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-10 overflow-y-auto">
          <div className="max-w-6xl mx-auto">
            {children}
          </div>
        </main>
      </div>

      {/* Footer */}
      <footer className="border-t border-[var(--color-border-dark)] py-8 px-8 flex justify-between items-center text-sm text-gray-500">
        <div className="font-bold text-[var(--color-brand)]">PrismMarket</div>
        <div className="flex gap-6">
          <a href="#" className="hover:text-white transition-colors">Про нас</a>
          <a href="#" className="hover:text-white transition-colors">Підтримка</a>
        </div>
        <div>© 2026 PrismMarket Tech. Усі права захищені.</div>
      </footer>
    </div>
  );
}