import { Plus, Search, Edit, Trash2 } from 'lucide-react';
import { FAKE_PRODUCTS } from '../../data.js';
import { Link, useNavigate } from 'react-router';
import { useState } from 'react';

export function AdminProducts() {
  const navigate = useNavigate();
  const [products, setProducts] = useState([...FAKE_PRODUCTS]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  const filteredProducts = products.filter(p => {
    const matchesQuery = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         p.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         p.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === '' || p.category.toLowerCase() === selectedCategory.toLowerCase();
    return matchesQuery && matchesCategory;
  });

  const handleDelete = (id) => {
    if (confirm('Ви впевнені, що хочете видалити цей товар?')) {
      const idx = FAKE_PRODUCTS.findIndex(p => p.id === id);
      if (idx !== -1) FAKE_PRODUCTS.splice(idx, 1);
      setProducts([...FAKE_PRODUCTS]);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-white mb-1">Товари</h1>
          <p className="text-gray-400">Керування асортиментом магазину</p>
        </div>
        <Link 
          to="/admin/products/new" 
          className="bg-[var(--color-brand)] hover:bg-[var(--color-brand-hover)] text-white px-4 py-2 rounded font-medium transition-colors flex items-center gap-2"
        >
          <Plus className="w-5 h-5" /> Додати товар
        </Link>
      </div>

      <div className="bg-[var(--color-bg-panel)] rounded-xl border border-[var(--color-border-dark)] overflow-hidden">
        <div className="p-4 border-b border-[var(--color-border-dark)] flex justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <input 
              type="text" 
              placeholder="Шукати за назвою, артикулом або брендом..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[var(--color-bg-base)] text-white pl-10 pr-4 py-2 rounded border border-[var(--color-border-dark)] focus:border-[var(--color-brand)] outline-none text-sm transition-colors"
            />
          </div>
          <select 
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="bg-[var(--color-bg-base)] text-white border border-[var(--color-border-dark)] rounded px-4 py-2 text-sm outline-none"
          >
            <option value="">Всі категорії</option>
            <option value="laptops">Ноутбуки</option>
            <option value="smartphones">Смартфони</option>
            <option value="components">Комплектуючі</option>
            <option value="accessories">Аксесуари</option>
            <option value="peripherals">Периферія</option>
            <option value="tablets">Планшети</option>
          </select>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-gray-300">
            <thead className="bg-[#141416] text-xs uppercase text-gray-500">
              <tr>
                <th className="px-6 py-4 font-medium">Товар</th>
                <th className="px-6 py-4 font-medium">Категорія</th>
                <th className="px-6 py-4 font-medium">Ціна</th>
                <th className="px-6 py-4 font-medium">Залишок</th>
                <th className="px-6 py-4 font-medium text-right">Дії</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--color-border-dark)]">
              {filteredProducts.map(product => (
                <tr key={product.id} className="hover:bg-white/5 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-black rounded p-1 border border-gray-800 shrink-0">
                        <img src={product.images[0]} alt={product.name} className="w-full h-full object-contain" />
                      </div>
                      <div>
                        <div className="text-white font-medium line-clamp-1">{product.name}</div>
                        <div className="text-xs text-gray-500">{product.brand}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-400 capitalize">{product.category}</td>
                  <td className="px-6 py-4 font-medium text-white">${product.price}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${product.stock > 10 ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'}`}>
                      {product.stock} шт
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button 
                      onClick={() => navigate(`/admin/products/${product.id}`)}
                      className="text-gray-400 hover:text-white p-2 transition-colors"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button 
                      onClick={() => handleDelete(product.id)}
                      className="text-gray-400 hover:text-red-500 p-2 transition-colors ml-2"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
              {filteredProducts.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-gray-400">Товарів не знайдено</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="p-4 border-t border-[var(--color-border-dark)] flex items-center justify-between text-sm text-gray-400">
           Показано {filteredProducts.length} з {products.length} товарів
        </div>
      </div>
    </div>
  );
}
