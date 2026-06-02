import { useState, useMemo } from 'react';
import { useParams, useSearchParams, useNavigate } from 'react-router';
import { PlayCircle, ShoppingCart } from 'lucide-react';
import { FAKE_PRODUCTS } from '../../data.js';

import { useCart } from '../../context.jsx';

export function CategoryPage() {
  const { categoryId } = useParams();
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [sortBy, setSortBy] = useState('featured');

  const categoryNames = {
    'laptops': 'Ноутбуки',
    'smartphones': 'Смартфони',
    'components': 'Комплектуючі',
    'tablets': 'Планшети',
    'peripherals': 'Периферія',
    'accessories': 'Аксесуари',
    'all': 'Всі товари'
  };

  const name = query ? `Пошук: ${query}` : categoryNames[categoryId || ''] || 'Каталог';
  
  const allBrands = useMemo(() => {
    const baseProducts = categoryId && categoryId !== 'all' 
        ? FAKE_PRODUCTS.filter(p => p.category.toLowerCase() === categoryId)
        : FAKE_PRODUCTS;
    return Array.from(new Set(baseProducts.map(p => p.brand)));
  }, [categoryId]);

  const toggleBrand = (brand) => {
      setSelectedBrands(prev => 
          prev.includes(brand) ? prev.filter(b => b !== brand) : [...prev, brand]
      );
  };

  const products = useMemo(() => {
      let result = [...FAKE_PRODUCTS];
      
      if (categoryId && categoryId !== 'all') {
          result = result.filter(p => p.category.toLowerCase() === categoryId);
      }
      
      if (query) {
          const q = query.toLowerCase();
          result = result.filter(p => p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q) || p.description.toLowerCase().includes(q));
      }

      const min = parseFloat(minPrice);
      if (!isNaN(min)) {
          result = result.filter(p => p.price >= min);
      }

      const max = parseFloat(maxPrice);
      if (!isNaN(max)) {
          result = result.filter(p => p.price <= max);
      }

      if (selectedBrands.length > 0) {
          result = result.filter(p => selectedBrands.includes(p.brand));
      }

      if (sortBy === 'price-asc') {
          result.sort((a, b) => a.price - b.price);
      } else if (sortBy === 'price-desc') {
          result.sort((a, b) => b.price - a.price);
      } else if (sortBy === 'featured') {
          // Sort by rating as a fallback for 'featured'
          result.sort((a, b) => b.rating - a.rating);
      }

      return result;
  }, [categoryId, query, minPrice, maxPrice, selectedBrands, sortBy]);

  return (
    <div className="max-w-[1200px] mx-auto">
       <div className="mb-6 flex justify-between rounded-lg items-end">
         <div>
            <div className="text-xs text-gray-500 mb-2">Головна &gt; <span className="text-[var(--color-brand)]">{name}</span></div>
            <h1 className="text-4xl font-bold text-white mb-2">{name}</h1>
            <p className="text-gray-400">Показано {products.length} високопродуктивні пристрої</p>
         </div>
         <div className="flex items-center gap-3">
             <span className="text-sm text-gray-400">Сортувати за:</span>
             <select 
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-[var(--color-bg-base)] text-white border border-[var(--color-border-dark)] rounded px-3 py-1.5 text-sm outline-none w-56"
             >
                 <option value="featured">За популярністю (рейтинг)</option>
                 <option value="price-asc">Ціна: від найменшої</option>
                 <option value="price-desc">Ціна: від найбільшої</option>
             </select>
         </div>
       </div>

       <div className="flex gap-8">
          {/* Filters Sidebar */}
          <div className="w-64 shrink-0 space-y-8">
             <div>
                 <h3 className="text-lg text-white mb-4">Ціновий діапазон</h3>
                 <div className="flex items-center gap-2">
                     <input type="number" min="0" value={minPrice} onChange={e => setMinPrice(e.target.value)} placeholder="Min" className="w-full bg-[var(--color-bg-base)] border border-[var(--color-border-dark)] rounded px-3 py-2 text-sm text-white focus:border-[var(--color-brand)] outline-none" />
                     <span className="text-gray-500">-</span>
                     <input type="number" min="0" value={maxPrice} onChange={e => setMaxPrice(e.target.value)} placeholder="Max" className="w-full bg-[var(--color-bg-base)] border border-[var(--color-border-dark)] rounded px-3 py-2 text-sm text-white focus:border-[var(--color-brand)] outline-none" />
                 </div>
             </div>

             <div>
                 <h3 className="text-lg text-white mb-4 border-t border-[var(--color-border-dark)] pt-6">Бренд</h3>
                 <div className="space-y-3">
                     {allBrands.map(brand => (
                         <label key={brand} className="flex items-center gap-3 text-sm text-gray-300 cursor-pointer hover:text-white">
                             <input 
                                type="checkbox" 
                                checked={selectedBrands.includes(brand)}
                                onChange={() => toggleBrand(brand)}
                                className="accent-[var(--color-brand)] w-4 h-4 rounded-sm bg-[var(--color-bg-base)] border-[var(--color-border-dark)]" 
                             />
                             {brand}
                         </label>
                     ))}
                 </div>
             </div>

             <div>
                 <h3 className="text-lg text-white mb-4 border-t border-[var(--color-border-dark)] pt-6">Об'єм</h3>
                 <div className="flex flex-wrap gap-2">
                     {['Standard', 'Max'].map(ram => (
                         <button key={ram} className="px-3 py-1.5 bg-[var(--color-bg-base)] border border-[var(--color-border-dark)] rounded text-xs text-gray-300 hover:border-[var(--color-brand)] transition-colors">
                             {ram}
                         </button>
                     ))}
                 </div>
             </div>
          </div>

          {/* Product Grid */}
          <div className="flex-1">
              {products.length === 0 ? (
                  <div className="text-center py-20 text-gray-500">
                      Товарів не знайдено за вашим запитом.
                  </div>
              ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {products.map(product => (
                          <ProductCard key={product.id} product={product} />
                      ))}
                  </div>
              )}

              {products.length > 0 && (
                  <div className="mt-12 text-center">
                      <button className="px-6 py-2.5 border border-[var(--color-brand)] text-[var(--color-brand)] rounded-full text-sm font-medium hover:bg-black/20 inline-flex items-center gap-2">
                          <span className="w-4 h-4 rounded-full border-2 border-current border-t-transparent animate-spin"></span>
                          Завантажити ще
                      </button>
                  </div>
              )}
          </div>
       </div>
    </div>
  );
}

function ProductCard({ product }) {
    const { addToCart } = useCart();
    const navigate = useNavigate();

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
