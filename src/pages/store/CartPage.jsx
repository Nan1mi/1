import { ArrowRight, Trash2 } from 'lucide-react';
import { Link, useNavigate } from 'react-router';
import { useCart } from '../../context.jsx';

export function CartPage() {
    const navigate = useNavigate();
    const { items, updateQuantity, removeFromCart, subtotal, cartCount } = useCart();
    
    const tax = 0; 
    const total = subtotal + tax;

    if (cartCount === 0) {
        return (
            <div className="max-w-6xl mx-auto py-20 text-center">
                <h1 className="text-3xl font-bold text-white mb-6">Ваш кошик порожній</h1>
                <p className="text-gray-400 mb-8">Схоже, ви ще нічого не додали до кошика.</p>
                <button onClick={() => navigate('/category/all')} className="bg-[var(--color-brand)] hover:bg-[var(--color-brand-hover)] text-white px-8 py-3 rounded font-medium transition-colors">
                    Перейти до каталогу
                </button>
            </div>
        );
    }

    return (
        <div className="max-w-6xl mx-auto py-8">
            <h1 className="text-3xl font-bold text-white mb-8">Мій кошик</h1>

            <div className="flex flex-col lg:flex-row gap-12">
                {/* Cart Items */}
                <div className="lg:w-2/3">
                    <div className="bg-[var(--color-bg-panel)] rounded-xl border border-[var(--color-border-dark)] overflow-hidden">
                        <div className="p-6 border-b border-[var(--color-border-dark)] flex justify-between text-xs font-semibold text-gray-500 uppercase">
                            <span>Товар</span>
                            <span className="w-1/4 text-center">Кількість</span>
                            <span className="w-1/6 text-right">Разом</span>
                        </div>
                        
                        <div className="divide-y divide-[var(--color-border-dark)]">
                            {items.map((item, i) => (
                                <div key={i} className="p-6 flex items-center justify-between flex-wrap gap-4">
                                    <div className="flex items-center gap-4 flex-1 min-w-[250px]">
                                        <div className="w-20 h-20 bg-black rounded p-2 border border-gray-800 shrink-0">
                                            <img src={item.product.images[0]} alt={item.product.name} className="w-full h-full object-contain" />
                                        </div>
                                        <div>
                                            <div className="text-sm font-bold text-gray-400 mb-1">{item.product.brand}</div>
                                            <Link to={`/products/${item.product.id}`} className="text-white font-medium hover:text-[var(--color-brand)] transition-colors line-clamp-1">{item.product.name}</Link>
                                            <div className="text-sm text-gray-500 mt-1">${item.product.price}</div>
                                        </div>
                                    </div>

                                    <div className="w-1/4 min-w-[120px] flex justify-center items-center gap-4 lg:ml-auto">
                                        <div className="flex items-center border border-[var(--color-border-dark)] rounded">
                                            <button onClick={() => updateQuantity(item.product.id, item.quantity - 1)} className="px-3 py-1 text-gray-400 hover:text-white transition-colors">-</button>
                                            <span className="text-white text-sm font-medium w-6 text-center">{item.quantity}</span>
                                            <button onClick={() => updateQuantity(item.product.id, item.quantity + 1)} className="px-3 py-1 text-gray-400 hover:text-white transition-colors">+</button>
                                        </div>
                                        <button onClick={() => removeFromCart(item.product.id)} className="text-gray-500 hover:text-[var(--color-brand)] transition-colors">
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </div>

                                    <div className="w-1/6 min-w-[80px] text-right font-bold text-white text-lg">
                                        ${item.product.price * item.quantity}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Summary */}
                <div className="lg:w-1/3">
                    <div className="bg-[var(--color-bg-panel)] rounded-xl border border-[var(--color-border-dark)] p-6 sticky top-24">
                        <h2 className="text-xl font-bold text-white mb-6">Підсумок замовлення</h2>
                        
                        <div className="space-y-4 mb-6 text-sm">
                            <div className="flex justify-between text-gray-400">
                                <span>Разом товари</span>
                                <span className="text-white font-medium">${subtotal}</span>
                            </div>
                            <div className="flex justify-between text-gray-400">
                                <span>Доставка</span>
                                <span className="text-white font-medium">Безкоштовно</span>
                            </div>
                            <div className="flex justify-between text-gray-400">
                                <span>Податки</span>
                                <span className="text-white font-medium">${tax}</span>
                            </div>
                        </div>

                        <div className="border-t border-[var(--color-border-dark)] pt-4 mb-6">
                            <div className="flex justify-between items-center text-lg">
                                <span className="font-bold text-white">До оплати</span>
                                <span className="font-bold text-[var(--color-brand)] text-2xl">${total}</span>
                            </div>
                        </div>

                        <button onClick={() => navigate('/checkout')} className="w-full bg-[var(--color-brand)] hover:bg-[var(--color-brand-hover)] text-white font-medium py-3 rounded transition-colors flex items-center justify-center gap-2">
                             Оформити замовлення <ArrowRight className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
