import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts';
import { CreditCard, ShoppingBag, Users, ArrowUpRight } from 'lucide-react';
import { FAKE_ORDERS, FAKE_PRODUCTS } from '../../data.js';
import { Link, useNavigate } from 'react-router';

const data = [
  { name: 'Пн', sales: 4000 },
  { name: 'Вт', sales: 6000 },
  { name: 'Ср', sales: 5000 },
  { name: 'Чт', sales: 7000 },
  { name: 'Пт', sales: 4500 },
  { name: 'Сб', sales: 9000 },
  { name: 'Нд', sales: 8500 },
];

export function AdminDashboard() {
  const navigate = useNavigate();
  return (
    <div className="space-y-6">
       <div>
         <h1 className="text-3xl font-bold text-white mb-1">Панель керування</h1>
         <p className="text-gray-400">Огляд продуктивності ринку PrismMarket за сьогодні</p>
       </div>

       {/* Stats */}
       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
           <StatCard 
             title="ЗАГАЛЬНИЙ ПРОДАЖ" 
             value="₴1,248,500" 
             change="+12.5%" 
             icon={CreditCard} 
           />
           <StatCard 
             title="НОВІ ЗАМОВЛЕННЯ" 
             value="342" 
             change="+8%" 
             icon={ShoppingBag} 
           />
           <StatCard 
             title="АКТИВНІ КОРИСТУВАЧІ" 
             value="12,890" 
             change="+24%" 
             icon={Users} 
           />
       </div>

       <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
           {/* Chart */}
           <div className="bg-[var(--color-bg-panel)] p-6 rounded-xl border border-[var(--color-border-dark)] lg:col-span-2">
               <div className="flex justify-between items-center mb-6">
                   <h3 className="text-lg font-medium text-white">Аналітика продажів</h3>
                   <select className="bg-transparent border border-gray-700 text-gray-300 rounded px-2 py-1 text-sm outline-none">
                       <option>Останні 7 днів</option>
                   </select>
               </div>
               <div className="h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={data}>
                          <XAxis dataKey="name" stroke="#6b7280" fontSize={12} tickLine={false} axisLine={false} />
                          <Tooltip cursor={{fill: '#2a2a2a'}} contentStyle={{backgroundColor: '#1a1a1c', borderColor: '#2f2f32', color: '#fff'}} />
                          <Bar dataKey="sales" fill="#3f3f46" radius={[4, 4, 0, 0]} activeBar={{ fill: '#ff4d3f' }} />
                      </BarChart>
                  </ResponsiveContainer>
               </div>
           </div>

           {/* Top Products */}
           <div className="bg-[var(--color-bg-panel)] p-6 rounded-xl border border-[var(--color-border-dark)]">
               <h3 className="text-lg font-medium text-white mb-6">Топ товарів</h3>
               <div className="space-y-4">
                   {FAKE_PRODUCTS.slice(0,3).map((product, i) => (
                       <div key={i} className="flex items-center gap-4">
                           <div className="w-12 h-12 bg-black rounded p-1 border border-gray-800">
                               <img src={product.images[0]} className="w-full h-full object-contain" />
                           </div>
                           <div className="flex-1">
                               <div className="text-sm text-white font-medium line-clamp-1">{product.name}</div>
                               <div className="text-xs text-gray-400">{Math.floor(Math.random() * 100 + 50)} продажів</div>
                           </div>
                           <div className="text-sm font-bold text-white">₴{product.price * 40}</div>
                       </div>
                   ))}
               </div>
               <button 
                   onClick={() => navigate('/admin/products')}
                   className="w-full mt-6 py-2 border border-gray-700 text-gray-300 hover:text-white rounded text-sm font-medium transition-colors"
               >
                   Переглянути всі
               </button>
           </div>
       </div>

       {/* Recent Orders */}
       <div className="bg-[var(--color-bg-panel)] rounded-xl border border-[var(--color-border-dark)] overflow-hidden">
           <div className="flex justify-between items-center p-6 border-b border-[var(--color-border-dark)]">
               <h3 className="text-lg font-medium text-white">Останні замовлення</h3>
               <Link to="/admin/orders" className="text-sm text-[var(--color-brand)] hover:underline">Усі замовлення</Link>
           </div>
           <div className="overflow-x-auto">
               <table className="w-full text-left text-sm text-gray-300">
                   <thead className="bg-[#141416] text-xs uppercase text-gray-500">
                       <tr>
                           <th className="px-6 py-4 font-medium">ID замовлення</th>
                           <th className="px-6 py-4 font-medium">Клієнт</th>
                           <th className="px-6 py-4 font-medium">Товар</th>
                           <th className="px-6 py-4 font-medium">Дата</th>
                           <th className="px-6 py-4 font-medium">Ціна</th>
                           <th className="px-6 py-4 font-medium">Статус</th>
                       </tr>
                   </thead>
                   <tbody className="divide-y divide-gray-800/50">
                       {FAKE_ORDERS.map(order => (
                           <tr key={order.id} className="hover:bg-white/5 transition-colors cursor-pointer" onClick={() => navigate('/track/' + order.id)}>
                               <td className="px-6 py-4 font-medium text-white">{order.id}</td>
                               <td className="px-6 py-4">{order.customer.name}</td>
                               <td className="px-6 py-4">{order.items[0].product.name}</td>
                               <td className="px-6 py-4">{order.date}</td>
                               <td className="px-6 py-4 font-medium text-white">₴{order.total}</td>
                               <td className="px-6 py-4">
                                   <span className="bg-red-500/10 text-[var(--color-brand)] px-2 py-1 rounded text-xs font-medium uppercase border border-red-500/20">{order.status}</span>
                               </td>
                           </tr>
                       ))}
                   </tbody>
               </table>
           </div>
       </div>
    </div>
  );
}

function StatCard({ title, value, change, icon: Icon }) {
    return (
        <div className="bg-[var(--color-bg-panel)] p-6 rounded-xl border border-[var(--color-border-dark)] relative overflow-hidden group">
            <div className="flex justify-between items-start mb-4">
                <div className="w-10 h-10 rounded bg-[#202022] flex items-center justify-center">
                    <Icon className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
                </div>
                <div className="text-xs font-semibold text-[var(--color-brand)] bg-red-500/10 px-2 py-1 rounded">{change}</div>
            </div>
            <div className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-1">{title}</div>
            <div className="text-3xl font-bold text-white">{value}</div>
            <div className="absolute right-0 bottom-0 opacity-5 pointer-events-none group-hover:scale-110 transition-transform">
                <ArrowUpRight className="w-24 h-24" />
            </div>
        </div>
    );
}