import { HelpCircle, Mail, Phone, MessageSquare, ChevronDown } from 'lucide-react';
import { useState } from 'react';

export function SupportPage() {
    const [openFaq, setOpenFaq] = useState(0);

    const faqs = [
        {
            q: 'Як відстежити замовлення?',
            a: 'Ви можете відстежити замовлення на головній сторінці, ввівши його номер (наприклад, O-2904-2026), або у вашому особистому кабінеті в розділі "Історія замовлень".'
        },
        {
            q: 'Які терміни доставки?',
            a: 'Зазвичай доставка займає від 1 до 3 робочих днів. Для віддалених регіонів термін може бути збільшений до 5 днів.'
        },
        {
            q: 'Як повернути товар?',
            a: 'Ви можете повернути товар протягом 14 днів з моменту покупки, якщо він не був у використанні, збережено його товарний вигляд та чеки.'
        },
        {
            q: 'Чи є гарантія на техніку?',
            a: 'Так, на всю техніку надається офіційна гарантія від виробника, терміном від 12 до 36 місяців залежно від типу товару.'
        }
    ];

    return (
        <div className="max-w-4xl mx-auto py-12 px-6">
            <h1 className="text-3xl lg:text-4xl font-bold text-white mb-4 text-center">Служба підтримки</h1>
            <p className="text-gray-400 text-center mb-12">Ми тут, щоб допомогти вам з будь-якими питаннями</p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
                <div className="bg-[#141416] border border-[#202022] rounded-xl p-8 flex flex-col items-center text-center">
                    <div className="w-12 h-12 bg-blue-500/10 text-blue-500 rounded-full flex items-center justify-center mb-4">
                        <Phone className="w-6 h-6" />
                    </div>
                    <h3 className="text-white font-bold mb-2">Гаряча лінія</h3>
                    <p className="text-gray-400 text-sm mb-4">Щодня з 09:00 до 21:00</p>
                    <a href="tel:0800000000" className="text-[var(--color-brand)] font-medium hover:underline">0 800 000 000</a>
                </div>

                <div className="bg-[#141416] border border-[#202022] rounded-xl p-8 flex flex-col items-center text-center">
                    <div className="w-12 h-12 bg-green-500/10 text-green-500 rounded-full flex items-center justify-center mb-4">
                        <MessageSquare className="w-6 h-6" />
                    </div>
                    <h3 className="text-white font-bold mb-2">Онлайн чат</h3>
                    <p className="text-gray-400 text-sm mb-4">Миттєва відповідь менеджера</p>
                    <button className="text-[var(--color-brand)] font-medium hover:underline">Розпочати чат</button>
                </div>

                <div className="bg-[#141416] border border-[#202022] rounded-xl p-8 flex flex-col items-center text-center">
                    <div className="w-12 h-12 bg-purple-500/10 text-purple-500 rounded-full flex items-center justify-center mb-4">
                        <Mail className="w-6 h-6" />
                    </div>
                    <h3 className="text-white font-bold mb-2">Email</h3>
                    <p className="text-gray-400 text-sm mb-4">Для офіційних запитів</p>
                    <a href="mailto:support@prismmarket.ua" className="text-[var(--color-brand)] font-medium hover:underline">support@prismmarket.ua</a>
                </div>
            </div>

            <h2 className="text-2xl font-bold text-white mb-8">Часті запитання (FAQ)</h2>
            <div className="bg-[#141416] border border-[#202022] rounded-xl overflow-hidden">
                {faqs.map((faq, index) => (
                    <div key={index} className="border-b border-[#202022] last:border-0">
                        <button 
                            className="w-full text-left px-6 py-5 flex items-center justify-between text-white hover:bg-white/5 transition-colors"
                            onClick={() => setOpenFaq(openFaq === index ? null : index)}
                        >
                            <span className="font-medium">{faq.q}</span>
                            <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform ${openFaq === index ? 'rotate-180' : ''}`} />
                        </button>
                        {openFaq === index && (
                            <div className="px-6 pb-5 text-gray-400 text-sm leading-relaxed">
                                {faq.a}
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}
