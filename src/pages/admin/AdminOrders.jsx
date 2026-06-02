import { useState } from 'react';
import { Search } from 'lucide-react';
import { FAKE_ORDERS } from '../../data.js';

export function AdminOrders() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  const filtered = FAKE_ORDERS.filter(order => {
    const matchesQuery =
      order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customer.phone.includes(searchQuery);
    const matchesStatus = statusFilter === '' || order.status === statusFilter;
    return matchesQuery && matchesStatus;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white mb-1">Замовлення</h1>
        <p className="text-gray-400">Процес та статус замовлень</p>
      </div>

      <div className="bg-[var(--color-bg-panel)] rounded-xl border border-[var(--color-border-dark)] overflow-hidden">
        <div className="p-4 border-b border-[var(--color-border-dark)] flex justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <input
              type="text"
              placeholder="Пошук за номером, клієнтом..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[var(--color-bg-base)] text-white pl-10 pr-4 py-2 rounded border border-[var(--color-border-dark)] focus:border-[var(--color-brand)] outline-none text-sm transition-colors"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-[var(--color-bg-base)] text-white border border-[var(--color-border-dark)] rounded px-4 py-2 text-sm outline-none"
          >
            <option value="">Всі статуси</option>
            <option value="Нове">Нове</option>
            <option value="В обробці">В обробці</option>
            <option value="В дорозі">В дорозі</option>
            <option value="Доставлено">Доставлено</option>
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-gray-300">
            <thead className="bg-[#141416] text-xs uppercase text-gray-500">
              <tr>
                <th className="px-6 py-4 font-medium">ID</th>
                <th className="px-6 py-4 font-medium">Клієнт</th>
                <th className="px-6 py-4 font-medium">Дата</th>
                <th className="px-6 py-4 font-medium">Сума</th>
                <th className="px-6 py-4 font-medium">Статус</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--color-border-dark)]">
              {filtered.map(order => (
                <tr
                  key={order.id}
                  className="hover:bg-white/5 transition-colors"
                >
                  <td className="px-6 py-4 font-medium text-white">{order.id}</td>
                  <td className="px-6 py-4">
                    <div className="text-white">{order.customer.name}</div>
                    <div className="text-xs text-gray-500">{order.customer.phone}</div>
                  </td>
                  <td className="px-6 py-4">{order.date}</td>
                  <td className="px-6 py-4 font-medium text-white">${order.total}</td>
                  <td className="px-6 py-4">
                    <span className="bg-yellow-500/10 text-yellow-500 px-2 py-1 rounded text-xs font-medium uppercase border border-yellow-500/20">
                      {order.status}
                    </span>
                  </td>
                </tr>
              ))}

              {filtered.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-gray-400">
                    Замовлень не знайдено
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="p-4 border-t border-[var(--color-border-dark)] text-sm text-gray-400">
          Показано {filtered.length} з {FAKE_ORDERS.length} замовлень
        </div>
      </div>
    </div>
  );
}