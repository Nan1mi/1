import { User, Package, Settings, LogOut, MapPin, Edit2, Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router';
import { FAKE_ORDERS } from '../../data.js';
import { useAuth } from '../../context.jsx';

export function ProfilePage() {
    const navigate = useNavigate();
    const { currentUser, logout } = useAuth();
    const [activeTab, setActiveTab] = useState('profile');

    const [isEditingProfile, setIsEditingProfile] = useState(false);
    const [profile, setProfile] = useState({
        firstName: currentUser?.displayName?.split(' ')[0] || currentUser?.email?.split('@')[0] || 'Користувач',
        lastName: currentUser?.displayName?.split(' ').slice(1).join(' ') || '',
        email: currentUser?.email || '',
        phone: currentUser?.phone || ''
    });

    const [addresses, setAddresses] = useState([]);
    const [isAddingAddress, setIsAddingAddress] = useState(false);
    const [newAddress, setNewAddress] = useState({ title: '', city: '', address: '' });

    // Show orders only for the demo account
    const isDemoUser = currentUser?.email === 'andriy@mail.com';
    const userOrders = isDemoUser ? FAKE_ORDERS : [];

    const handleLogout = async () => {
        await logout();
        navigate('/login');
    };

    const handleSaveProfile = (e) => {
        e.preventDefault();
        setIsEditingProfile(false);
    };

    const handleSaveAddress = (e) => {
        e.preventDefault();
        setAddresses(prev => [...prev, { id: Date.now(), ...newAddress }]);
        setIsAddingAddress(false);
        setNewAddress({ title: '', city: '', address: '' });
    };

    const handleDeleteAddress = (id) => {
        setAddresses(prev => prev.filter(a => a.id !== id));
    };

    const initials = `${profile.firstName?.[0] || ''}${profile.lastName?.[0] || ''}`.toUpperCase() || '?';
    const fullName = [profile.firstName, profile.lastName].filter(Boolean).join(' ') || 'Користувач';

    return (
        <div className="max-w-6xl mx-auto py-12 px-4 md:px-0">
            <h1 className="text-3xl font-bold text-white mb-8">Особистий кабінет</h1>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                {/* Sidebar */}
                <div className="lg:col-span-1 space-y-2">
                    {[
                        { tab: 'profile',   icon: User,     label: 'Профіль' },
                        { tab: 'addresses', icon: MapPin,   label: 'Адреси доставки' },
                        { tab: 'orders',    icon: Package,  label: 'Історія замовлень' },
                        { tab: 'settings',  icon: Settings, label: 'Налаштування' },
                    ].map(({ tab, icon: Icon, label }) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-colors ${activeTab === tab ? 'bg-white/10 text-white' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
                        >
                            <Icon className="w-5 h-5" /> {label}
                        </button>
                    ))}
                    <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 text-red-500 hover:bg-red-500/10 px-4 py-3 rounded-lg font-medium transition-colors mt-8"
                    >
                        <LogOut className="w-5 h-5" /> Вийти
                    </button>
                </div>

                {/* Content */}
                <div className="lg:col-span-3 space-y-8">
                    {/* PROFILE TAB */}
                    {activeTab === 'profile' && (
                        <div className="bg-[#141416] border border-[#202022] rounded-xl p-8">
                            <div className="flex items-start justify-between mb-8">
                                <div className="flex items-center gap-6">
                                    <div className="w-24 h-24 bg-gradient-to-br from-[var(--color-brand)] to-blue-600 rounded-full flex items-center justify-center text-3xl font-bold text-white shrink-0">
                                        {initials}
                                    </div>
                                    {!isEditingProfile && (
                                        <div>
                                            <h2 className="text-2xl font-bold text-white mb-1">{fullName}</h2>
                                            <p className="text-gray-400">{profile.email}</p>
                                            {profile.phone && <p className="text-gray-400">{profile.phone}</p>}
                                        </div>
                                    )}
                                </div>
                                {!isEditingProfile && (
                                    <button
                                        onClick={() => setIsEditingProfile(true)}
                                        className="text-sm border border-[var(--color-border-dark)] hover:border-gray-500 flex items-center gap-2 text-white px-4 py-2 rounded transition-colors"
                                    >
                                        <Edit2 className="w-4 h-4" /> Редагувати
                                    </button>
                                )}
                            </div>

                            {isEditingProfile && (
                                <form onSubmit={handleSaveProfile} className="space-y-4">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm text-gray-400 mb-1">Ім'я</label>
                                            <input
                                                type="text"
                                                value={profile.firstName}
                                                onChange={e => setProfile({ ...profile, firstName: e.target.value })}
                                                className="w-full bg-[var(--color-bg-input)] border border-[var(--color-border-dark)] text-white px-4 py-2 rounded focus:outline-none focus:border-[var(--color-brand)]"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm text-gray-400 mb-1">Прізвище</label>
                                            <input
                                                type="text"
                                                value={profile.lastName}
                                                onChange={e => setProfile({ ...profile, lastName: e.target.value })}
                                                className="w-full bg-[var(--color-bg-input)] border border-[var(--color-border-dark)] text-white px-4 py-2 rounded focus:outline-none focus:border-[var(--color-brand)]"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm text-gray-400 mb-1">Email</label>
                                            <input
                                                type="email"
                                                value={profile.email}
                                                onChange={e => setProfile({ ...profile, email: e.target.value })}
                                                className="w-full bg-[var(--color-bg-input)] border border-[var(--color-border-dark)] text-white px-4 py-2 rounded focus:outline-none focus:border-[var(--color-brand)]"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm text-gray-400 mb-1">Телефон</label>
                                            <input
                                                type="tel"
                                                value={profile.phone}
                                                onChange={e => setProfile({ ...profile, phone: e.target.value })}
                                                placeholder="+380 XX XXX XX XX"
                                                className="w-full bg-[var(--color-bg-input)] border border-[var(--color-border-dark)] text-white px-4 py-2 rounded focus:outline-none focus:border-[var(--color-brand)]"
                                            />
                                        </div>
                                    </div>
                                    <div className="flex justify-end gap-3 mt-6">
                                        <button
                                            type="button"
                                            onClick={() => setIsEditingProfile(false)}
                                            className="px-6 py-2 rounded text-gray-300 hover:text-white transition-colors border border-[var(--color-border-dark)]"
                                        >
                                            Скасувати
                                        </button>
                                        <button
                                            type="submit"
                                            className="bg-[var(--color-brand)] hover:bg-[var(--color-brand-hover)] text-white px-6 py-2 rounded transition-colors font-medium"
                                        >
                                            Зберегти зміни
                                        </button>
                                    </div>
                                </form>
                            )}
                        </div>
                    )}

                    {/* ADDRESSES TAB */}
                    {activeTab === 'addresses' && (
                        <div className="space-y-6">
                            <div className="flex items-center justify-between">
                                <h3 className="text-xl font-bold text-white">Адреси доставки</h3>
                                {!isAddingAddress && (
                                    <button
                                        onClick={() => setIsAddingAddress(true)}
                                        className="flex items-center gap-2 bg-[var(--color-bg-panel)] hover:bg-white/10 text-white px-4 py-2 rounded transition-colors border border-[var(--color-border-dark)] text-sm"
                                    >
                                        <Plus className="w-4 h-4" /> Додати адресу
                                    </button>
                                )}
                            </div>

                            {isAddingAddress && (
                                <form onSubmit={handleSaveAddress} className="bg-[#141416] border border-[#202022] rounded-xl p-6 space-y-4">
                                    <h4 className="text-white font-medium mb-2">Нова адреса</h4>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div className="md:col-span-2">
                                            <label className="block text-sm text-gray-400 mb-1">Назва (напр. Дім, Робота)</label>
                                            <input type="text" value={newAddress.title} onChange={e => setNewAddress({ ...newAddress, title: e.target.value })} className="w-full bg-[var(--color-bg-input)] border border-[var(--color-border-dark)] text-white px-4 py-2 rounded focus:outline-none focus:border-[var(--color-brand)]" required />
                                        </div>
                                        <div>
                                            <label className="block text-sm text-gray-400 mb-1">Місто</label>
                                            <input type="text" value={newAddress.city} onChange={e => setNewAddress({ ...newAddress, city: e.target.value })} className="w-full bg-[var(--color-bg-input)] border border-[var(--color-border-dark)] text-white px-4 py-2 rounded focus:outline-none focus:border-[var(--color-brand)]" required />
                                        </div>
                                        <div>
                                            <label className="block text-sm text-gray-400 mb-1">Вулиця, будинок, квартира</label>
                                            <input type="text" value={newAddress.address} onChange={e => setNewAddress({ ...newAddress, address: e.target.value })} className="w-full bg-[var(--color-bg-input)] border border-[var(--color-border-dark)] text-white px-4 py-2 rounded focus:outline-none focus:border-[var(--color-brand)]" required />
                                        </div>
                                    </div>
                                    <div className="flex justify-end gap-3 mt-4">
                                        <button type="button" onClick={() => setIsAddingAddress(false)} className="px-4 py-2 rounded text-sm text-gray-300 hover:text-white transition-colors">Скасувати</button>
                                        <button type="submit" className="bg-[var(--color-brand)] hover:bg-[var(--color-brand-hover)] text-white text-sm px-6 py-2 rounded transition-colors font-medium">Зберегти</button>
                                    </div>
                                </form>
                            )}

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {addresses.map(addr => (
                                    <div key={addr.id} className="bg-[#141416] border border-[#202022] rounded-xl p-6 relative group">
                                        <div className="flex items-start gap-3">
                                            <MapPin className="w-5 h-5 text-[var(--color-brand)] shrink-0 mt-0.5" />
                                            <div>
                                                <h4 className="text-white font-medium text-lg mb-1">{addr.title}</h4>
                                                <p className="text-gray-400 text-sm">{addr.city}</p>
                                                <p className="text-gray-400 text-sm">{addr.address}</p>
                                            </div>
                                        </div>
                                        <button
                                            onClick={() => handleDeleteAddress(addr.id)}
                                            className="absolute top-4 right-4 p-2 text-gray-500 hover:text-red-500 hover:bg-red-500/10 rounded transition-colors opacity-0 group-hover:opacity-100"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </div>
                                ))}
                                {addresses.length === 0 && !isAddingAddress && (
                                    <div className="col-span-full py-12 text-center text-gray-400 border border-dashed border-[#202022] rounded-xl">
                                        <MapPin className="w-8 h-8 mx-auto mb-3 opacity-30" />
                                        <p>У вас ще немає збережених адрес</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}

                    {/* ORDERS TAB */}
                    {(activeTab === 'profile' || activeTab === 'orders') && (
                        <div>
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="text-xl font-bold text-white">
                                    {activeTab === 'orders' ? 'Історія замовлень' : 'Останні замовлення'}
                                </h3>
                                {activeTab === 'profile' && userOrders.length > 0 && (
                                    <button onClick={() => setActiveTab('orders')} className="text-[var(--color-brand)] hover:underline text-sm font-medium">
                                        Всі замовлення
                                    </button>
                                )}
                            </div>

                            {userOrders.length === 0 ? (
                                <div className="bg-[#141416] border border-[#202022] rounded-xl p-12 text-center">
                                    <Package className="w-12 h-12 mx-auto mb-4 text-gray-600" />
                                    <p className="text-white font-medium mb-2">Замовлень поки немає</p>
                                    <p className="text-gray-400 text-sm mb-6">Перейдіть до каталогу, щоб зробити першу покупку</p>
                                    <button
                                        onClick={() => navigate('/category/laptops')}
                                        className="bg-[var(--color-brand)] hover:bg-[var(--color-brand-hover)] text-white px-6 py-2 rounded font-medium transition-colors"
                                    >
                                        До каталогу
                                    </button>
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    {userOrders.slice(0, activeTab === 'profile' ? 2 : userOrders.length).map(order => (
                                        <div key={order.id} className="bg-[#141416] border border-[#202022] rounded-xl p-6">
                                            <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-[#202022]">
                                                <div>
                                                    <div className="text-sm text-gray-400 mb-1">Замовлення {order.id}</div>
                                                    <div className="text-white font-medium">{order.date}</div>
                                                </div>
                                                <div>
                                                    <div className="text-sm text-gray-400 mb-1">Статус</div>
                                                    <div className="text-[var(--color-brand)] font-medium bg-[var(--color-brand)]/10 px-3 py-1 rounded inline-block">
                                                        {order.status}
                                                    </div>
                                                </div>
                                                <div>
                                                    <div className="text-sm text-gray-400 mb-1">Сума</div>
                                                    <div className="text-white font-medium">${order.total}</div>
                                                </div>
                                                <button
                                                    onClick={() => navigate('/track/' + encodeURIComponent(order.id.replace('#', '')))}
                                                    className="flex items-center gap-2 text-[var(--color-brand)] hover:underline font-medium text-sm"
                                                >
                                                    <MapPin className="w-4 h-4" /> Відстежити
                                                </button>
                                            </div>
                                            <div className="flex items-center gap-4">
                                                <div className="w-16 h-16 bg-black rounded p-2 border border-gray-800 shrink-0">
                                                    <img src={order.items[0].product.images[0]} alt="" className="w-full h-full object-contain" />
                                                </div>
                                                <div>
                                                    <div className="text-white font-medium line-clamp-1">{order.items[0].product.name}</div>
                                                    <div className="text-sm text-gray-400">{order.items[0].quantity} шт.</div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}

                    {/* SETTINGS TAB */}
                    {activeTab === 'settings' && (
                        <div className="bg-[#141416] border border-[#202022] rounded-xl p-8">
                            <h3 className="text-xl font-bold text-white mb-6">Налаштування</h3>
                            <div className="space-y-6">
                                <div>
                                    <h4 className="text-white font-medium mb-3">Сповіщення</h4>
                                    <label className="flex items-center gap-3 cursor-pointer">
                                        <input type="checkbox" defaultChecked className="w-4 h-4 accent-[var(--color-brand)]" />
                                        <span className="text-gray-300">Отримувати Email сповіщення про статуси замовлень</span>
                                    </label>
                                    <label className="flex items-center gap-3 cursor-pointer mt-3">
                                        <input type="checkbox" className="w-4 h-4 accent-[var(--color-brand)]" />
                                        <span className="text-gray-300">Отримувати SMS або Viber розсилки акцій</span>
                                    </label>
                                </div>
                                <hr className="border-[#202022]" />
                                <div>
                                    <h4 className="text-white font-medium mb-3 text-red-500">Небезпечна зона</h4>
                                    <button className="border border-red-500/50 text-red-500 hover:bg-red-500/10 px-4 py-2 rounded transition-colors text-sm">
                                        Видалити акаунт
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}