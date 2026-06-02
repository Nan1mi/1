import { useState } from 'react';
import { useNavigate } from 'react-router';
import { FAKE_PRODUCTS } from '../../data.js';
import { PlayCircle, ShoppingCart } from 'lucide-react';
import { useCart } from '../../context.jsx';


export function HomePage() {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [trackId, setTrackId] = useState('');
  
  // Hero section and Featured Products
  const featured = FAKE_PRODUCTS[1]; // MacBook
  const popularProducts = FAKE_PRODUCTS.slice(0, 4);

  return (
    <div className="space-y-16 pb-20">
        {/* Hero Section */}
        <div className="relative rounded-2xl overflow-hidden bg-[#0A0A0B] border border-[#202022] min-h-[500px] flex items-center p-8 lg:p-12">
            <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-blue-900/10 to-transparent pointer-events-none"></div>
            
            <div className="relative z-10 w-full lg:w-1/2">
                <div className="inline-block px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs font-bold text-gray-300 mb-6 uppercase tracking-wider backdrop-blur">Новинка 2026</div>
                <h1 className="text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                    Переосмислення <br />
                    <span className="text-[var(--color-brand)]">Продуктивності</span>
                </h1>
                <p className="text-lg text-gray-400 mb-8 max-w-md">
                    Відкрийте для себе нову еру технологічного дизайну та потужності з новітніми девайсами.
                </p>
                <div className="flex gap-4">
                    <button onClick={() => navigate('/products/' + featured.id)} className="bg-[var(--color-brand)] hover:bg-[var(--color-brand-hover)] text-white px-8 py-3 rounded font-medium transition-colors">Купити зараз</button>
                    <button onClick={() => navigate('/category/all')} className="bg-transparent border border-gray-600 hover:border-white text-white px-8 py-3 rounded font-medium transition-colors">Каталог</button>
                </div>
            </div>

            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1/2 h-full p-12 hidden lg:flex items-center justify-center">
                 <div className="w-full h-full relative">
                     <div className="absolute inset-0 bg-blue-500/20 blur-[100px] rounded-full delay-700 animate-pulse"></div>
                     <img src={featured.images[0]} alt={featured.name} className="w-[120%] max-w-none h-auto object-contain relative z-10 scale-125 translate-x-12 hover:scale-150 transition-transform duration-1000" />
                 </div>
            </div>
        </div>

        {/* Track Order Section */}
        <div className="bg-[#141416] border border-[#202022] rounded-xl p-8 lg:p-10 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="w-full md:w-1/2">
                <h2 className="text-2xl font-bold text-white mb-2">Відстежити посилку</h2>
                <p className="text-gray-400">Введіть номер вашого замовлення, щоб побачити його статус доставки в реальному часі.</p>
            </div>
            <div className="w-full md:w-1/2 flex items-center gap-3">
                <input 
                    type="text" 
                    id="trackInput"
                    value={trackId}
                    onChange={(e) => setTrackId(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter' && trackId.trim()) navigate('/track/' + encodeURIComponent(trackId.trim()));
                    }}
                    placeholder="Номер замовлення (напр. O-2904-2026)" 
                    className="w-full bg-[var(--color-bg-base)] border border-[var(--color-border-dark)] rounded font-mono px-4 py-3 text-white focus:border-[var(--color-brand)] outline-none transition-colors"
                />
                <button 
                    onClick={() => {
                        if(trackId.trim()) navigate('/track/' + encodeURIComponent(trackId.trim()));
                    }} 
                    className="bg-white/10 hover:bg-white/20 text-white px-8 py-3 rounded font-medium transition-colors whitespace-nowrap"
                >
                    Знайти
                </button>
            </div>
        </div>

        {/* Featured Categories */}
        <div>
            <div className="flex justify-between items-end mb-8">
                <div>
                   <h2 className="text-2xl font-bold text-white mb-2">Популярні категорії</h2>
                   <p className="text-gray-400">Швидкий доступ до того, що ви шукаєте</p>
                </div>
                <button onClick={() => navigate('/category/all')} className="text-sm font-medium text-[var(--color-brand)] hover:underline">
                    Всі категорії &rarr;
                </button>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {[
                    { name: 'Ноутбуки', path: 'laptops', items: '24 моделі' },
                    { name: 'Смартфони', path: 'smartphones', items: '48 моделей' },
                    { name: 'Комплектуючі', path: 'components', items: '16 моделей' },
                    { name: 'Аксесуари', path: 'accessories', items: '124 товари' }
                ].map((cat, i) => (
                    <div key={i} onClick={() => navigate('/category/' + cat.path)} className="bg-[#141416] border border-[#202022] rounded-xl p-6 cursor-pointer hover:border-[var(--color-brand)] transition-colors group">
                        <div className="text-lg font-bold text-white mb-1 group-hover:text-[var(--color-brand)] transition-colors">{cat.name}</div>
                        <div className="text-sm text-gray-500">{cat.items}</div>
                    </div>
                ))}
            </div>
        </div>

        {/* Popular Products */}
        <div>
            <div className="flex justify-between items-end mb-8">
                <div>
                   <h2 className="text-2xl font-bold text-white mb-2">Гарячі новинки</h2>
                   <p className="text-gray-400">Найбільш популярні товари цього місяця</p>
                </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {popularProducts.map(product => (
                    <ProductCard key={product.id} product={product} navigate={navigate} addToCart={addToCart} />
                ))}
            </div>
        </div>
    </div>
  );
}

function ProductCard({ product, navigate, addToCart }) {
    return (
        <div className="bg-[#141416] border border-[#202022] rounded-xl overflow-hidden group hover:border-[#303033] transition-colors relative flex flex-col">
            {product.isNew && (
                <div className="absolute top-4 left-4 bg-white/10 backdrop-blur text-white text-[10px] font-bold px-2 py-1 uppercase rounded z-10">
                    Новинка
                </div>
            )}
            <div 
                className="aspect-square bg-black overflow-hidden p-6 flex items-center justify-center cursor-pointer"
                onClick={() => navigate(`/products/${product.id}`)}
            >
                <img src={product.images[0]} alt={product.name} className="max-w-full max-h-full object-contain group-hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="p-5 flex flex-col flex-1">
                <div className="flex justify-between items-start mb-2">
                    <span className="text-xs text-gray-400 font-bold">{product.brand}</span>
                    <div className="flex items-center gap-1 bg-white/5 px-2 py-0.5 rounded text-xs text-gray-300">
                        <span className="text-white">★</span> {product.rating}
                    </div>
                </div>
                <h3 
                    className="text-base text-white font-medium mb-3 line-clamp-2 cursor-pointer hover:text-[var(--color-brand)] transition-colors flex-1"
                    onClick={() => navigate(`/products/${product.id}`)}
                >
                    {product.name}
                </h3>
                
                <div className="flex items-center justify-between mt-auto">
                    <span className="text-xl font-bold text-white">${product.price}</span>
                    <div className="flex gap-2">
                        <button 
                            onClick={(e) => { e.stopPropagation(); addToCart(product); }}
                            className="bg-transparent border border-[var(--color-border-dark)] hover:border-[var(--color-brand)] text-gray-300 hover:text-[var(--color-brand)] w-10 h-10 rounded-full flex items-center justify-center transition-colors"
                        >
                            <ShoppingCart className="w-4 h-4" />
                        </button>
                        <button 
                            onClick={(e) => { e.stopPropagation(); addToCart(product); navigate('/checkout'); }}
                            className="bg-[var(--color-brand)] hover:bg-[var(--color-brand-hover)] text-white w-10 h-10 rounded-full flex items-center justify-center transition-colors"
                        >
                             <PlayCircle className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
