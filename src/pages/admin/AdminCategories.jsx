import { useState } from 'react';
import { Plus, Edit2, Trash2, Search } from 'lucide-react';

const INITIAL_CATEGORIES = [
  { id: 'smartphones', name: 'Смартфони', count: 24 },
  { id: 'laptops',     name: 'Ноутбуки',  count: 18 },
  { id: 'tablets',     name: 'Планшети',  count: 12 },
  { id: 'accessories', name: 'Аксесуари', count: 85 },
  { id: 'peripherals', name: 'Периферія', count: 42 },
  { id: 'components',  name: 'Комплектуючі', count: 115 },
];

export function AdminCategories() {
  const [categories, setCategories] = useState(INITIAL_CATEGORIES);
  const [searchQuery, setSearchQuery] = useState('');
  const [isEditing, setIsEditing] = useState(null);
  const [editName, setEditName] = useState('');

  const filteredCategories = categories.filter(c => 
    c.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleDelete = (id) => {
    if (confirm('Ви впевнені, що хочете видалити цю категорію?')) {
      setCategories(categories.filter(c => c.id !== id));
    }
  };

  const handleEdit = (category) => {
    setIsEditing(category.id);
    setEditName(category.name);
  };

  const handleSaveEdit = () => {
    if (isEditing) {
      setCategories(categories.map(c => 
        c.id === isEditing ? { ...c, name: editName } : c
      ));
      setIsEditing(null);
    }
  };

  const handleAddCategory = () => {
    const newId = `cat_${Date.now()}`;
    setCategories(prev => [...prev, { id: newId, name: 'Нова категорія', count: 0 }]);
    setIsEditing(newId);
    setEditName('Нова категорія');
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold text-white">Управління категоріями</h1>
        <button 
            onClick={handleAddCategory}
            className="flex items-center gap-2 bg-[var(--color-brand)] hover:bg-[var(--color-brand-hover)] text-white px-4 py-2 rounded transition-colors"
        >
          <Plus className="w-5 h-5" /> Додати категорію
        </button>
      </div>

      <div className="bg-[#141416] border border-[#202022] rounded-xl overflow-hidden">
        {/* Search */}
        <div className="p-4 border-b border-[#202022] flex gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Пошук категорій..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[var(--color-bg-input)] border border-[var(--color-border-dark)] text-white pl-10 pr-4 py-2 rounded focus:outline-none focus:border-[var(--color-brand)] transition-colors"
            />
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-[#1A1A1D] border-b border-[#202022] text-gray-400 text-sm">
              <tr>
                <th className="px-6 py-4 font-medium">ID</th>
                <th className="px-6 py-4 font-medium">Назва</th>
                <th className="px-6 py-4 font-medium">Кількість товарів</th>
                <th className="px-6 py-4 font-medium text-right">Дії</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#202022]">
              {filteredCategories.map((category) => (
                <tr key={category.id} className="hover:bg-white/5 transition-colors group">
                  <td className="px-6 py-4 text-gray-400 font-mono text-sm">{category.id}</td>
                  <td className="px-6 py-4">
                    {isEditing === category.id ? (
                      <div className="flex items-center gap-2">
                        <input 
                          type="text"
                          value={editName}
                          onChange={(e) => setEditName(e.target.value)}
                          className="bg-[var(--color-bg-input)] border border-[var(--color-brand)] text-white px-2 py-1 rounded w-full max-w-[200px]"
                          autoFocus
                          onKeyDown={(e) => e.key === 'Enter' && handleSaveEdit()}
                        />
                        <button onClick={handleSaveEdit} className="text-[var(--color-brand)] hover:text-white text-sm">Зберегти</button>
                        <button onClick={() => setIsEditing(null)} className="text-gray-400 hover:text-white text-sm">Скасувати</button>
                      </div>
                    ) : (
                      <span className="text-white font-medium">{category.name}</span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-gray-400">{category.count} шт.</td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={() => handleEdit(category)} className="p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded transition-colors">
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button onClick={() => handleDelete(category.id)} className="p-2 text-red-500 hover:text-red-400 hover:bg-red-500/10 rounded transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              
              {filteredCategories.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-6 py-12 text-center text-gray-400">
                    Категорій не знайдено
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}