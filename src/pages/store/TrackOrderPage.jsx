import { useParams, useNavigate } from 'react-router';
import { Truck, MessageSquare, Phone, Info, Check, Home, ArrowLeft, X, Send } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import { FAKE_ORDERS } from '../../data.js';

export function TrackOrderPage() {
    const { orderId } = useParams();
    const navigate = useNavigate();
    const [isChatOpen, setIsChatOpen] = useState(false);
    const [chatMessages, setChatMessages] = useState([
        { id: 1, text: 'Вітаємо! Я ваш менеджер підтримки. Чим можу допомогти?', isUser: false, time: '10:00' }
    ]);
    const [currentMessage, setCurrentMessage] = useState('');
    const mapRef = useRef(null);
    const leafletMapRef = useRef(null);

    const normalizedParamId = orderId?.replace('#', '') || '';
    const order = FAKE_ORDERS.find(o => o.id.replace('#', '') === normalizedParamId) || FAKE_ORDERS[0];

    const stages = [
        { label: 'Замовлення\nприйнято', completed: true },
        { label: 'Оброблено', completed: true },
        { label: 'Відправлено', completed: true },
        { label: 'В дорозі', completed: true, current: true },
        { label: 'Доставлено', completed: false }
    ];

    // Initialize Leaflet map
   // Initialize Leaflet map
useEffect(() => {
    if (!mapRef.current || leafletMapRef.current) return;

    const CSS_URL = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
    const JS_URL  = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';

    const initMap = () => {
        if (!mapRef.current || leafletMapRef.current) return;
        const L = window.L;

        const map = L.map(mapRef.current, {
            center: [50.45, 30.52],
            zoom: 11,
            zoomControl: true,
            scrollWheelZoom: false,
        });

        L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/">CARTO</a>',
            subdomains: 'abcd',
            maxZoom: 20,
        }).addTo(map);

        const redIcon = L.divIcon({
            className: '',
            html: `<div style="
                width:36px;height:36px;
                background:linear-gradient(135deg,#FF4D3F,#E34235);
                border-radius:50% 50% 50% 0;
                transform:rotate(-45deg);
                border:3px solid #fff;
                box-shadow:0 2px 8px rgba(0,0,0,0.4);
            "></div>`,
            iconSize: [36, 36],
            iconAnchor: [18, 36],
            popupAnchor: [0, -36],
        });

        const marker = L.marker([50.45, 30.52], { icon: redIcon }).addTo(map);
        marker.bindPopup('<b>Ваша посилка</b><br>Сортувальний вузол, Київ').openPopup();

        const routeCoords = [
            [47.84, 35.14],
            [48.47, 35.04],
            [49.98, 36.23],
            [50.45, 30.52],
        ];
        L.polyline(routeCoords, {
            color: '#FF4D3F',
            weight: 3,
            opacity: 0.7,
            dashArray: '8, 6',
        }).addTo(map);

        const startIcon = L.divIcon({
            className: '',
            html: `<div style="width:12px;height:12px;background:#6b7280;border-radius:50%;border:2px solid #fff;"></div>`,
            iconSize: [12, 12],
            iconAnchor: [6, 6],
        });
        L.marker([47.84, 35.14], { icon: startIcon }).addTo(map)
            .bindPopup('Склад PrismMarket, Запоріжжя');

        // Важливо: після рендеру контейнера оновити розмір
        setTimeout(() => map.invalidateSize(), 300);

        leafletMapRef.current = map;
    };

    // Додаємо CSS якщо ще немає
    if (!document.querySelector(`link[href="${CSS_URL}"]`)) {
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = CSS_URL;
        document.head.appendChild(link);
    }

    // Якщо Leaflet вже завантажений — одразу ініціалізуємо
    if (window.L) {
        initMap();
        return;
    }

    // Інакше завантажуємо скрипт
    if (!document.querySelector(`script[src="${JS_URL}"]`)) {
        const script = document.createElement('script');
        script.src = JS_URL;
        script.onload = initMap;
        document.head.appendChild(script);
    } else {
        // Скрипт вже є в DOM але ще вантажиться — чекаємо
        const interval = setInterval(() => {
            if (window.L) {
                clearInterval(interval);
                initMap();
            }
        }, 100);
    }

    return () => {
        if (leafletMapRef.current) {
            leafletMapRef.current.remove();
            leafletMapRef.current = null;
        }
    };
}, []);
    const handleSendMessage = (e) => {
        e.preventDefault();
        if (!currentMessage.trim()) return;
        const time = new Date().toLocaleTimeString('uk-UA', { hour: '2-digit', minute: '2-digit' });
        setChatMessages(prev => [...prev, {
            id: Date.now(), text: currentMessage, isUser: true, time
        }]);
        setCurrentMessage('');
        // Auto-reply
        setTimeout(() => {
            setChatMessages(prev => [...prev, {
                id: Date.now() + 1,
                text: 'Дякуємо за звернення! Ваше питання передано менеджеру. Очікуйте відповіді.',
                isUser: false,
                time: new Date().toLocaleTimeString('uk-UA', { hour: '2-digit', minute: '2-digit' })
            }]);
        }, 1200);
    };

    return (
        <div className="max-w-[1200px] mx-auto py-8 px-4 lg:px-0">
            <style>{`
                .leaflet-popup-content-wrapper { background: #1A1A1C; border: 1px solid #2F2F32; color: #fff; border-radius: 8px; }
                .leaflet-popup-tip { background: #1A1A1C; }
                .leaflet-popup-content b { color: #FF4D3F; }
                .leaflet-control-zoom a { background: #1A1A1C !important; border-color: #2F2F32 !important; color: #fff !important; }
                .leaflet-control-attribution { background: rgba(15,15,17,0.8) !important; color: #6b7280 !important; }
                .leaflet-control-attribution a { color: #9CA3AF !important; }
            `}</style>

            <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-sm text-gray-400 hover:text-white mb-8 border border-[var(--color-border-dark)] px-4 py-2 rounded-lg hover:bg-white/5 transition-colors w-fit">
                <ArrowLeft className="w-4 h-4" /> Назад до замовлень
            </button>

            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-6">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-2">Замовлення {order.id ?? orderId}</h1>
                    <div className="text-gray-400">Оформлено {order.date}</div>
                </div>
                <div className="flex items-center gap-4 bg-[#141416] border border-[#202022] rounded-xl px-6 py-4">
                    <div className="text-[var(--color-brand)] p-2">
                        <Truck className="w-6 h-6" />
                    </div>
                    <div>
                        <div className="text-xs text-gray-500 font-bold uppercase tracking-wider mb-1">СТАТУС</div>
                        <div className="text-white font-medium">{order.status || 'В дорозі до вас'}</div>
                    </div>
                </div>
            </div>

            {/* Progress Bar — fixed height so labels are always visible */}
            <div className="bg-[#141416] border border-[#202022] rounded-xl p-8 mb-8">
                <div className="relative">
                    {/* Track line */}
                    <div className="absolute top-4 left-0 right-0 h-[2px] bg-[#202022]">
                        <div className="h-full bg-[var(--color-brand)]" style={{ width: '75%' }}></div>
                    </div>

                    {/* Steps row */}
                    <div className="flex justify-between relative">
                        {stages.map((stage, i) => (
                            <div key={i} className="flex flex-col items-center" style={{ width: '20%' }}>
                                {/* Circle */}
                                <div className={`w-8 h-8 rounded-xl flex items-center justify-center relative z-10 flex-shrink-0 ${
                                    stage.completed
                                        ? 'bg-[var(--color-brand)] text-white'
                                        : 'bg-[#141416] border-2 border-[#202022] text-gray-500'
                                }`}>
                                    {stage.completed
                                        ? <Check className="w-5 h-5" />
                                        : i === 4
                                            ? <Home className="w-4 h-4" />
                                            : <div className="w-2 h-2 rounded-full bg-gray-500"></div>
                                    }
                                </div>
                                {/* Label — always shown, no overflow:hidden */}
                                <div className={`mt-3 text-xs font-medium text-center leading-tight px-1 ${
                                    stage.completed ? 'text-white' : 'text-gray-500'
                                }`}>
                                    {stage.label.split('\n').map((line, li) => (
                                        <span key={li} className="block">{line}</span>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="flex flex-col lg:flex-row gap-6">
                {/* Left Column */}
                <div className="lg:w-2/3 space-y-6">
                    {/* Leaflet Map */}
                    <div className="bg-[#141416] rounded-xl border border-[#202022] overflow-hidden h-[400px] relative">
                        <div ref={mapRef} style={{ width: '100%', height: '100%' }} />

                        {/* Current location badge */}
                        <div className="absolute bottom-4 left-4 right-4 pointer-events-none z-[1000]">
                            <div className="bg-[#202022]/90 backdrop-blur border border-gray-700 shadow-xl rounded-lg p-3 flex items-center gap-3 text-white">
                                <div className="relative flex-shrink-0">
                                    <div className="w-3 h-3 rounded-full bg-[var(--color-brand)] animate-ping absolute"></div>
                                    <div className="w-3 h-3 rounded-full bg-[var(--color-brand)] relative"></div>
                                </div>
                                <span className="font-medium text-sm">Поточне місцезнаходження: Сортувальний вузол (Київ)</span>
                            </div>
                        </div>
                    </div>

                    {/* History */}
                    <div className="bg-[#141416] border border-[#202022] rounded-xl p-8">
                        <h3 className="text-xl font-bold text-white mb-6">Історія переміщення</h3>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm text-gray-400 min-w-[500px]">
                                <thead className="uppercase text-xs font-bold text-gray-500 border-b border-[#202022]">
                                    <tr>
                                        <th className="pb-4 font-bold">Час та дата</th>
                                        <th className="pb-4 font-bold">Статус</th>
                                        <th className="pb-4 font-bold">Місце</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-[#202022]">
                                    {[
                                        { date: '20 Жов 2024, 09:42', status: 'Прибуло до терміналу', place: 'Київ, Термінал №1', active: true },
                                        { date: '19 Жов 2024, 21:15', status: 'Відправлено з сортувального центру', place: 'Дніпро, Сортувальний хаб', active: false },
                                        { date: '19 Жов 2024, 14:30', status: 'Прибуло до сортувального центру', place: 'Дніпро, Сортувальний хаб', active: false },
                                        { date: '18 Жов 2024, 16:20', status: 'Замовлення передано кур\'єру', place: 'Склад PrismMarket, Запоріжжя', active: false },
                                    ].map((row, i) => (
                                        <tr key={i}>
                                            <td className="py-5 w-1/4 text-sm leading-snug">{row.date}</td>
                                            <td className="py-5 w-2/4">
                                                <div className="flex items-center gap-3">
                                                    <div className={`w-2 h-2 rounded-full flex-shrink-0 ${row.active ? 'bg-[var(--color-brand)]' : 'bg-gray-500'}`}></div>
                                                    <span className={row.active ? 'text-white font-medium' : ''}>{row.status}</span>
                                                </div>
                                            </td>
                                            <td className="py-5 w-1/4">{row.place}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                {/* Right Column */}
                <div className="lg:w-1/3 space-y-6">
                    <div className="bg-[#141416] rounded-xl border border-[#202022] p-8">
                        <h2 className="text-lg font-bold text-white mb-6 flex items-center gap-3">
                            <Info className="w-5 h-5 text-gray-400" /> Деталі доставки
                        </h2>
                        <div className="space-y-6">
                            <div>
                                <div className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Кур'єрська служба</div>
                                <div className="flex items-center gap-3 bg-[#202022]/40 rounded-lg p-3 w-fit">
                                    <div className="w-6 h-6 bg-red-600 rounded flex-shrink-0"></div>
                                    <span className="text-white font-medium">Nova Poshta</span>
                                </div>
                            </div>
                            <div className="border-t border-[#202022] pt-6">
                                <div className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Очікувана дата</div>
                                <div className="text-lg font-medium text-white">22 Жовтня, 2024</div>
                            </div>
                            <div className="border-t border-[#202022] pt-6">
                                <div className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Адреса доставки</div>
                                <div className="text-white leading-relaxed">
                                    {order.customer?.name}<br />
                                    {order.delivery?.address || 'вул. Хрещатик, 22, кв. 14, Київ, 01001'}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-[#141416] rounded-xl border border-[#202022] p-8">
                        <p className="text-sm text-gray-300 mb-6 border-b border-[#202022] pb-6">
                            Виникли запитання щодо замовлення? Наші менеджери готові допомогти.
                        </p>
                        <div className="space-y-3">
                            <button
                                onClick={() => setIsChatOpen(true)}
                                className="w-full bg-[var(--color-brand)]/20 hover:bg-[var(--color-brand)]/30 text-[var(--color-brand)] font-medium py-3 rounded-lg transition-colors flex items-center justify-center gap-2"
                            >
                                <MessageSquare className="w-4 h-4" /> Чат з підтримкою
                            </button>
                            <button className="w-full bg-white/5 hover:bg-white/10 text-white font-medium py-3 rounded-lg transition-colors flex items-center justify-center gap-2">
                                <Phone className="w-4 h-4" /> Зателефонувати
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Chat overlay */}
            {isChatOpen && (
                <div className="fixed bottom-0 right-0 sm:bottom-6 sm:right-6 w-full h-full sm:w-[380px] sm:h-[500px] z-50 flex flex-col bg-[#141416] border border-[#202022] sm:rounded-2xl shadow-2xl overflow-hidden">
                    <div className="bg-[var(--color-brand)] p-4 flex items-center justify-between text-white shadow-md">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                                <MessageSquare className="w-5 h-5 text-white" />
                            </div>
                            <div>
                                <h3 className="font-bold text-sm">Служба підтримки</h3>
                                <div className="text-xs flex items-center gap-1">
                                    <div className="w-2 h-2 bg-green-400 rounded-full"></div> Онлайн
                                </div>
                            </div>
                        </div>
                        <button onClick={() => setIsChatOpen(false)} className="p-2 bg-white/10 hover:bg-white/20 rounded-full transition-colors">
                            <X className="w-5 h-5" />
                        </button>
                    </div>

                    <div className="flex-1 overflow-y-auto p-4 space-y-4">
                        {chatMessages.map(msg => (
                            <div key={msg.id} className={`flex flex-col ${msg.isUser ? 'items-end' : 'items-start'}`}>
                                <div className={`max-w-[85%] rounded-2xl px-4 py-2 ${msg.isUser ? 'bg-[var(--color-brand)] text-white rounded-br-sm' : 'bg-[#202022] text-gray-200 rounded-bl-sm border border-gray-800'}`}>
                                    <p className="text-sm">{msg.text}</p>
                                </div>
                                <span className="text-[10px] text-gray-500 mt-1">{msg.time}</span>
                            </div>
                        ))}
                    </div>

                    <form onSubmit={handleSendMessage} className="p-3 bg-[#1a1a1d] border-t border-[#202022] flex gap-2">
                        <input
                            type="text"
                            value={currentMessage}
                            onChange={(e) => setCurrentMessage(e.target.value)}
                            placeholder="Введіть повідомлення..."
                            className="flex-1 bg-[#141416] text-white border border-[#202022] focus:border-[var(--color-brand)] focus:outline-none rounded-full px-4 py-2 text-sm transition-colors"
                        />
                        <button
                            type="submit"
                            disabled={!currentMessage.trim()}
                            className="w-10 h-10 bg-[var(--color-brand)] hover:bg-[var(--color-brand-hover)] text-white rounded-full flex items-center justify-center flex-shrink-0 transition-colors disabled:opacity-50"
                        >
                            <Send className="w-4 h-4 ml-0.5" />
                        </button>
                    </form>
                </div>
            )}
        </div>
    );
}