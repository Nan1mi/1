import { useState } from 'react';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router';
import { useCart } from '../../context.jsx';

export function CheckoutPage() {
    const navigate = useNavigate();
    const { items, subtotal, clearCart } = useCart();
    const [step, setStep] = useState(1);
    const [success, setSuccess] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        clearCart();
        setSuccess(true);
    };

    if (items.length === 0 && !success) {
        return (
            <div className="max-w-6xl mx-auto py-20 text-center">
                 <h1 className="text-2xl font-bold text-white mb-6">Кошик порожній</h1>
                 <button onClick={() => navigate('/category/all')} className="bg-[var(--color-brand)] hover:bg-[var(--color-brand-hover)] text-white px-8 py-3 rounded font-medium transition-colors">
                    Перейти до каталогу
                </button>
            </div>
        );
    }

    if (success) {
        return (
            <div className="max-w-2xl mx-auto py-20 text-center">
                <div className="w-20 h-20 bg-[var(--color-brand)]/20 text-[var(--color-brand)] rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 className="w-10 h-10" />
                </div>
                <h1 className="text-4xl font-bold text-white mb-4">Замовлення підтверджено!</h1>
                <p className="text-gray-400 mb-8 text-lg">Ваш номер замовлення: <span className="text-white font-mono break-all">#2904-XYZ</span>. Ми надіслали деталі на вашу пошту.</p>
                <div className="space-x-4">
                    <button onClick={() => navigate('/category/laptops')} className="bg-[var(--color-brand)] hover:bg-[var(--color-brand-hover)] text-white px-8 py-3 rounded font-medium transition-colors mb-4 md:mb-0">
                        Продовжити покупки
                    </button>
                    <button onClick={() => navigate('/track/O-2904-2026')} className="bg-white/10 hover:bg-white/20 text-white px-8 py-3 rounded font-medium transition-colors">
                        Відстежити посилку
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-6xl mx-auto py-8">
            <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-sm text-gray-400 hover:text-white mb-8">
                <ArrowLeft className="w-4 h-4" /> Назад до кошика
            </button>

            <div className="flex flex-col lg:flex-row gap-12">
                <div className="lg:w-2/3">
                    <div className="bg-[var(--color-bg-panel)] rounded-xl border border-[var(--color-border-dark)] overflow-hidden">
                        <div className="p-8">
                            <h2 className="text-2xl font-bold text-white mb-6 border-b border-[var(--color-border-dark)] pb-4">Оформлення замовлення</h2>
                            
                            <form id="checkoutAuth" onSubmit={handleSubmit} className="space-y-8">
                                {/* Контакти */}
                                <div>
                                    <h3 className="text-lg font-medium text-white mb-4 flex items-center gap-2">
                                        <span className="w-6 h-6 rounded-full bg-[var(--color-brand)] text-white text-xs flex items-center justify-center">1</span> 
                                        Контактні дані
                                    </h3>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-xs font-medium text-gray-400 mb-1">Ім'я</label>
                                            <input required type="text" className="w-full bg-[var(--color-bg-base)] border border-[var(--color-border-dark)] rounded px-4 py-2.5 text-sm text-white focus:border-[var(--color-brand)] outline-none" placeholder="Олександр Максимов" />
                                        </div>
                                        <div>
                                            <label className="block text-xs font-medium text-gray-400 mb-1">Телефон</label>
                                            <input required type="tel" className="w-full bg-[var(--color-bg-base)] border border-[var(--color-border-dark)] rounded px-4 py-2.5 text-sm text-white focus:border-[var(--color-brand)] outline-none" placeholder="+380 99 123 45 67" />
                                        </div>
                                        <div className="col-span-2">
                                            <label className="block text-xs font-medium text-gray-400 mb-1">Електронна пошта</label>
                                            <input required type="email" className="w-full bg-[var(--color-bg-base)] border border-[var(--color-border-dark)] rounded px-4 py-2.5 text-sm text-white focus:border-[var(--color-brand)] outline-none" placeholder="example@mail.com" />
                                        </div>
                                    </div>
                                </div>

                                {/* Доставка */}
                                <div>
                                    <h3 className="text-lg font-medium text-white mb-4 flex items-center gap-2">
                                        <span className="w-6 h-6 rounded-full bg-[var(--color-brand)] text-white text-xs flex items-center justify-center">2</span> 
                                        Доставка
                                    </h3>
                                    <div className="grid grid-cols-2 gap-4 mb-4">
                                        <label className="flex items-center gap-3 p-4 border border-[var(--color-brand)] bg-[var(--color-brand)]/5 rounded cursor-pointer">
                                            <input type="radio" required name="delivery" defaultChecked className="accent-[var(--color-brand)]" />
                                            <div>
                                                <div className="text-sm font-medium text-white">Нова Пошта</div>
                                                <div className="text-xs text-[var(--color-brand)]">За тарифами перевізника</div>
                                            </div>
                                        </label>
                                        <label className="flex items-center gap-3 p-4 border border-[var(--color-border-dark)] rounded cursor-pointer opacity-50">
                                            <input type="radio" disabled name="delivery" className="accent-[var(--color-brand)]" />
                                            <div>
                                                <div className="text-sm font-medium text-white">Самовивіз</div>
                                                <div className="text-xs text-gray-500">Тимчасово недоступно</div>
                                            </div>
                                        </label>
                                    </div>
                                    <div className="space-y-4">
                                         <div>
                                            <label className="block text-xs font-medium text-gray-400 mb-1">Місто</label>
                                            <input required type="text" className="w-full bg-[var(--color-bg-base)] border border-[var(--color-border-dark)] rounded px-4 py-2.5 text-sm text-white focus:border-[var(--color-brand)] outline-none" placeholder="Київ" />
                                        </div>
                                        <div>
                                            <label className="block text-xs font-medium text-gray-400 mb-1">Відділення</label>
                                            <input required type="text" className="w-full bg-[var(--color-bg-base)] border border-[var(--color-border-dark)] rounded px-4 py-2.5 text-sm text-white focus:border-[var(--color-brand)] outline-none" placeholder="Відділення №1" />
                                        </div>
                                    </div>
                                </div>
                                
                                {/* Оплата */}
                                <div>
                                    <h3 className="text-lg font-medium text-white mb-4 flex items-center gap-2">
                                        <span className="w-6 h-6 rounded-full bg-[var(--color-brand)] text-white text-xs flex items-center justify-center">3</span> 
                                        Оплата
                                    </h3>
                                    <div className="space-y-3">
                                        <label className="flex items-center gap-3 text-sm text-white p-3 border border-[var(--color-border-dark)] rounded">
                                            <input type="radio" required name="payment" defaultChecked className="accent-[var(--color-brand)]" />
                                            Оплата під час отримання
                                        </label>
                                        <label className="flex items-center gap-3 text-sm text-white p-3 border border-[var(--color-border-dark)] rounded cursor-pointer">
                                            <input type="radio" name="payment" className="accent-[var(--color-brand)]" />
                                            Карткою онлайн (Apple Pay / Google Pay)
                                        </label>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>

                <div className="lg:w-1/3">
                    <div className="bg-[var(--color-bg-panel)] rounded-xl border border-[var(--color-border-dark)] p-6 sticky top-24">
                        <h2 className="text-xl font-bold text-white mb-6">Ваше замовлення</h2>
                        
                        <div className="space-y-4 mb-6 max-h-64 overflow-y-auto pr-2">
                            {items.map((item, i) => (
                                <div key={i} className="flex gap-4 items-center">
                                    <div className="w-16 h-16 bg-black rounded p-1 border border-[var(--color-border-dark)] shrink-0">
                                        <img src={item.product.images[0]} className="w-full h-full object-contain" />
                                    </div>
                                    <div className="flex-1">
                                        <div className="text-sm font-medium text-white line-clamp-1">{item.product.name}</div>
                                        <div className="text-xs text-gray-400">{item.quantity} шт.</div>
                                    </div>
                                    <div className="text-sm font-bold text-white">${item.product.price * item.quantity}</div>
                                </div>
                            ))}
                        </div>

                        <div className="border-t border-[var(--color-border-dark)] pt-4 mb-6 space-y-2">
                             <div className="flex justify-between text-sm text-gray-400">
                                <span>Разом товари</span>
                                <span className="text-white">${subtotal}</span>
                            </div>
                            <div className="flex justify-between text-sm text-gray-400">
                                <span>Доставка</span>
                                <span className="text-white">За тарифами перевізника</span>
                            </div>
                        </div>

                        <div className="border-t border-[var(--color-border-dark)] pt-4 mb-6">
                            <div className="flex justify-between items-center text-lg">
                                <span className="font-bold text-white">До оплати</span>
                                <span className="font-bold text-[var(--color-brand)] text-2xl">${subtotal}</span>
                            </div>
                        </div>

                        <button form="checkoutAuth" type="submit" className="w-full bg-[var(--color-brand)] hover:bg-[var(--color-brand-hover)] text-white font-medium py-3 rounded transition-colors flex items-center justify-center">
                             Підтвердити замовлення
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
