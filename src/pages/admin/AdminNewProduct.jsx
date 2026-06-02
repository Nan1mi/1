import { ArrowLeft, Upload, Save } from 'lucide-react';
import { useNavigate, useParams } from 'react-router';
import { useState, useEffect } from 'react';
import { FAKE_PRODUCTS } from '../../data.js';

export function AdminNewProduct() {
  const navigate = useNavigate();
  const { id } = useParams();
  
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [stock, setStock] = useState('');
  const [category, setCategory] = useState('laptops');
  const [brand, setBrand] = useState('');

  useEffect(() => {
    if (id) {
      const product = FAKE_PRODUCTS.find(p => p.id === id);
      if (product) {
        setName(product.name);
        setDescription(product.description);
        setPrice(product.price.toString());
        setStock(product.stock.toString());
        setCategory(product.category);
        setBrand(product.brand);
      }
    }
  }, [id]);

  const handleSave = () => {
    if (!name || !price || !stock) {
      alert("Заповніть обов'язкові поля: Назва, Ціна, Кількість");
      return;
    }

    const newProduct = {
      id: id || `NEW-${Date.now()}`,
      name,
      description,
      price: parseFloat(price),
      stock: parseInt(stock, 10),
      category,
      brand,
      images: ['https://images.unsplash.com/photo-1541560052-5e137f229371?w=800&q=80'],
      specs: {},
      rating: 0,
      reviewCount: 0,
      isNew: !id,
      reviews: []
    };

    if (id) {
      const idx = FAKE_PRODUCTS.findIndex(p => p.id === id);
      if (idx !== -1) {
        FAKE_PRODUCTS[idx] = { ...FAKE_PRODUCTS[idx], ...newProduct, isNew: FAKE_PRODUCTS[idx].isNew };
      }
    } else {
      FAKE_PRODUCTS.unshift(newProduct);
    }
    
    navigate('/admin/products');
  };

  return (
    <div className="space-y-6">
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors mb-2">
        <ArrowLeft className="w-4 h-4" /> Назад до товарів
      </button>

      <div>
        <h1 className="text-3xl font-bold text-white mb-1">{id ? 'Редагувати товар' : 'Новий товар'}</h1>
        <p className="text-gray-400">{id ? 'Зміна інформації про існуючий товар' : 'Додавання нового товару до каталогу'}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-[var(--color-bg-panel)] p-6 rounded-xl border border-[var(--color-border-dark)]">
            <h3 className="text-lg font-medium text-white mb-4">Основна інформація</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-gray-400 mb-1">Назва товару</label>
                <input 
                  type="text" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-[var(--color-bg-base)] border border-[var(--color-border-dark)] rounded px-4 py-2.5 text-sm text-white focus:border-[var(--color-brand)] outline-none transition-colors" 
                  placeholder="Введіть назву..." 
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-400 mb-1">Опис товару</label>
                <textarea 
                  rows={4} 
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full bg-[var(--color-bg-base)] border border-[var(--color-border-dark)] rounded px-4 py-2.5 text-sm text-white focus:border-[var(--color-brand)] outline-none resize-none transition-colors" 
                  placeholder="Детальний опис товару..."
                ></textarea>
              </div>
            </div>
          </div>

          <div className="bg-[var(--color-bg-panel)] p-6 rounded-xl border border-[var(--color-border-dark)]">
            <h3 className="text-lg font-medium text-white mb-4">Зображення</h3>
            <div className="border-2 border-dashed border-[var(--color-border-dark)] rounded-lg p-8 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-white/5 transition-colors">
              <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center mb-4">
                <Upload className="w-6 h-6 text-gray-400" />
              </div>
              <div className="text-sm font-medium text-white mb-1">Натисніть щоб завантажити</div>
              <div className="text-xs text-gray-500">SVG, PNG, JPG або GIF (макс. 800x400px)</div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-[var(--color-bg-panel)] p-6 rounded-xl border border-[var(--color-border-dark)]">
            <h3 className="text-lg font-medium text-white mb-4">Організація</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-gray-400 mb-1">Категорія</label>
                <select 
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full bg-[var(--color-bg-base)] border border-[var(--color-border-dark)] rounded px-4 py-2.5 text-sm text-white focus:border-[var(--color-brand)] outline-none transition-colors"
                >
                  <option value="laptops">Ноутбуки</option>
                  <option value="smartphones">Смартфони</option>
                  <option value="tablets">Планшети</option>
                  <option value="components">Комплектуючі</option>
                  <option value="peripherals">Периферія</option>
                  <option value="accessories">Аксесуари</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-400 mb-1">Бренд</label>
                <input 
                  type="text" 
                  value={brand}
                  onChange={(e) => setBrand(e.target.value)}
                  className="w-full bg-[var(--color-bg-base)] border border-[var(--color-border-dark)] rounded px-4 py-2.5 text-sm text-white focus:border-[var(--color-brand)] outline-none transition-colors" 
                  placeholder="Apple, Samsung..." 
                />
              </div>
            </div>
          </div>
          
          <div className="bg-[var(--color-bg-panel)] p-6 rounded-xl border border-[var(--color-border-dark)]">
            <h3 className="text-lg font-medium text-white mb-4">Ціна та залишки</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-gray-400 mb-1">Ціна ($)</label>
                <input 
                  type="number" 
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  className="w-full bg-[var(--color-bg-base)] border border-[var(--color-border-dark)] rounded px-4 py-2.5 text-sm text-white focus:border-[var(--color-brand)] outline-none transition-colors" 
                  placeholder="0.00" 
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-400 mb-1">Кількість на складі</label>
                <input 
                  type="number" 
                  value={stock}
                  onChange={(e) => setStock(e.target.value)}
                  className="w-full bg-[var(--color-bg-base)] border border-[var(--color-border-dark)] rounded px-4 py-2.5 text-sm text-white focus:border-[var(--color-brand)] outline-none transition-colors" 
                  placeholder="0" 
                />
              </div>
            </div>
          </div>

          <button 
            onClick={handleSave}
            className="w-full bg-[var(--color-brand)] hover:bg-[var(--color-brand-hover)] text-white font-medium py-3 rounded transition-colors flex items-center justify-center gap-2"
          >
            <Save className="w-5 h-5" /> Зберегти товар
          </button>
        </div>
      </div>
    </div>
  );
}