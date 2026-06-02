import { useState, useRef, useEffect } from 'react';
import { Send, MessageSquare, Circle, Search, MoreVertical, Check, CheckCheck } from 'lucide-react';

// Mock chat data
const INITIAL_CONVERSATIONS = [
    {
        id: 'conv_1',
        orderId: '#O-2904-2026',
        customer: 'Андрій Медведюк',
        email: 'andriy@mail.com',
        avatar: 'АМ',
        lastMessage: 'Де моє замовлення?',
        lastTime: '10:32',
        unread: 2,
        online: true,
        messages: [
            { id: 1, text: 'Вітаємо! Де моє замовлення? Воно вже 3 дні в дорозі.', isUser: true, time: '10:28', read: true },
            { id: 2, text: 'Де моє замовлення?', isUser: true, time: '10:32', read: false },
        ],
    },
    {
        id: 'conv_2',
        orderId: '#O-1105-2026',
        customer: 'Кукло Анастасія',
        email: 'anastasia@mail.com',
        avatar: 'КА',
        lastMessage: 'Дякую за відповідь!',
        lastTime: '09:15',
        unread: 0,
        online: false,
        messages: [
            { id: 1, text: 'Добрий день! Хочу повернути товар.', isUser: true, time: '08:50', read: true },
            { id: 2, text: 'Доброго дня! Звісно, ми допоможемо вам з поверненням. Напишіть, будь ласка, номер вашого замовлення.', isUser: false, time: '09:00', read: true },
            { id: 3, text: 'Номер: #O-1105-2026', isUser: true, time: '09:10', read: true },
            { id: 4, text: 'Дякую за відповідь!', isUser: true, time: '09:15', read: true },
        ],
    },
    {
        id: 'conv_3',
        orderId: '#O-0704-2026',
        customer: 'Сисоєв Назар',
        email: 'nazar@mail.com',
        avatar: 'СН',
        lastMessage: 'Чи можна змінити адресу доставки?',
        lastTime: 'Вчора',
        unread: 1,
        online: true,
        messages: [
            { id: 1, text: 'Привіт! Чи можна змінити адресу доставки для замовлення #O-0704-2026?', isUser: true, time: 'Вчора, 18:45', read: false },
        ],
    },
    {
        id: 'conv_4',
        orderId: '#O-2503-2026',
        customer: 'Малиця Мілана',
        email: 'milana@mail.com',
        avatar: 'ММ',
        lastMessage: 'Все отримала, дякую!',
        lastTime: 'Вчора',
        unread: 0,
        online: false,
        messages: [
            { id: 1, text: 'Коли буде доставка?', isUser: true, time: 'Вчора, 14:00', read: true },
            { id: 2, text: 'Ваше замовлення очікується сьогодні до 18:00.', isUser: false, time: 'Вчора, 14:05', read: true },
            { id: 3, text: 'Все отримала, дякую!', isUser: true, time: 'Вчора, 18:30', read: true },
        ],
    },
];

export function AdminChat() {
    const [conversations, setConversations] = useState(INITIAL_CONVERSATIONS);
    const [activeConvId, setActiveConvId] = useState('conv_1');
    const [inputText, setInputText] = useState('');
    const [searchQuery, setSearchQuery] = useState('');
    const messagesEndRef = useRef(null);

    const activeConv = conversations.find(c => c.id === activeConvId);

    const filteredConvs = conversations.filter(c =>
        c.customer.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.orderId.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const totalUnread = conversations.reduce((sum, c) => sum + c.unread, 0);

    // Scroll to bottom when messages change
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [activeConv?.messages]);

    // Mark messages as read when switching conversation
    useEffect(() => {
        if (!activeConvId) return;
        setConversations(prev => prev.map(c =>
            c.id === activeConvId
                ? {
                    ...c,
                    unread: 0,
                    messages: c.messages.map(m => ({ ...m, read: true }))
                }
                : c
        ));
    }, [activeConvId]);

    const handleSend = (e) => {
        e.preventDefault();
        if (!inputText.trim() || !activeConvId) return;

        const time = new Date().toLocaleTimeString('uk-UA', { hour: '2-digit', minute: '2-digit' });
        const newMsg = { id: Date.now(), text: inputText.trim(), isUser: false, time, read: true };

        setConversations(prev => prev.map(c =>
            c.id === activeConvId
                ? { ...c, messages: [...c.messages, newMsg], lastMessage: inputText.trim(), lastTime: time }
                : c
        ));
        setInputText('');
    };

    const handleQuickReply = (text) => {
        setInputText(text);
    };

    const quickReplies = [
        'Ваше замовлення зараз обробляється.',
        'Очікуйте доставку протягом 1-2 днів.',
        'Дякуємо за звернення! Ми розглянемо ваше питання.',
        'Для повернення товару, будь ласка, зв\'яжіться з нами.',
    ];

    return (
        <div className="flex flex-col">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-white mb-1">
                        Чат підтримки
                        {totalUnread > 0 && (
                            <span className="ml-3 bg-[var(--color-brand)] text-white text-xs font-bold px-2 py-0.5 rounded-full">
                                {totalUnread}
                            </span>
                        )}
                    </h1>
                    <p className="text-gray-400 text-sm">Спілкування з клієнтами в реальному часі</p>
                </div>
            </div>

            <div className="flex gap-0 h-[calc(100vh-260px)] min-h-[500px] bg-[#141416] border border-[#202022] rounded-xl overflow-hidden">
                {/* Conversations sidebar */}
                <div className="w-72 border-r border-[#202022] flex flex-col flex-shrink-0">
                    {/* Search */}
                    <div className="p-4 border-b border-[#202022]">
                        <div className="relative">
                            <Search className="w-4 h-4 text-gray-500 absolute left-3 top-1/2 -translate-y-1/2" />
                            <input
                                type="text"
                                placeholder="Пошук розмов..."
                                value={searchQuery}
                                onChange={e => setSearchQuery(e.target.value)}
                                className="w-full bg-[var(--color-bg-input)] border border-[var(--color-border-dark)] text-white pl-9 pr-4 py-2 rounded-lg text-sm focus:outline-none focus:border-[var(--color-brand)] transition-colors"
                            />
                        </div>
                    </div>

                    {/* Conversation list */}
                    <div className="flex-1 overflow-y-auto">
                        {filteredConvs.map(conv => (
                            <button
                                key={conv.id}
                                onClick={() => setActiveConvId(conv.id)}
                                className={`w-full text-left p-4 flex gap-3 items-start border-b border-[#202022]/50 hover:bg-white/5 transition-colors ${activeConvId === conv.id ? 'bg-white/10' : ''}`}
                            >
                                {/* Avatar */}
                                <div className="relative flex-shrink-0">
                                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[var(--color-brand)] to-blue-600 flex items-center justify-center text-white text-xs font-bold">
                                        {conv.avatar}
                                    </div>
                                    {conv.online && (
                                        <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-[#141416]"></div>
                                    )}
                                </div>

                                {/* Info */}
                                <div className="flex-1 min-w-0">
                                    <div className="flex justify-between items-center mb-1">
                                        <span className="text-white text-sm font-medium truncate">{conv.customer}</span>
                                        <span className="text-gray-500 text-xs flex-shrink-0 ml-2">{conv.lastTime}</span>
                                    </div>
                                    <div className="text-xs text-[var(--color-brand)] mb-1">{conv.orderId}</div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-gray-400 text-xs truncate flex-1">{conv.lastMessage}</span>
                                        {conv.unread > 0 && (
                                            <span className="ml-2 bg-[var(--color-brand)] text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0">
                                                {conv.unread}
                                            </span>
                                        )}
                                    </div>
                                </div>
                            </button>
                        ))}

                        {filteredConvs.length === 0 && (
                            <div className="p-8 text-center text-gray-500 text-sm">
                                Розмов не знайдено
                            </div>
                        )}
                    </div>
                </div>

                {/* Chat area */}
                {activeConv ? (
                    <div className="flex-1 flex flex-col min-w-0">
                        {/* Chat header */}
                        <div className="p-4 border-b border-[#202022] flex items-center justify-between flex-shrink-0">
                            <div className="flex items-center gap-3">
                                <div className="relative">
                                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[var(--color-brand)] to-blue-600 flex items-center justify-center text-white text-xs font-bold">
                                        {activeConv.avatar}
                                    </div>
                                    {activeConv.online && (
                                        <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-[#141416]"></div>
                                    )}
                                </div>
                                <div>
                                    <div className="text-white font-medium text-sm">{activeConv.customer}</div>
                                    <div className="text-xs text-gray-400 flex items-center gap-2">
                                        <span>{activeConv.email}</span>
                                        <span className="text-[var(--color-brand)]">{activeConv.orderId}</span>
                                        {activeConv.online
                                            ? <span className="flex items-center gap-1 text-green-400"><Circle className="w-2 h-2 fill-current" /> Онлайн</span>
                                            : <span className="text-gray-500">Офлайн</span>
                                        }
                                    </div>
                                </div>
                            </div>
                            <button className="p-2 text-gray-400 hover:text-white rounded-lg hover:bg-white/10 transition-colors">
                                <MoreVertical className="w-5 h-5" />
                            </button>
                        </div>

                        {/* Messages */}
                        <div className="flex-1 overflow-y-auto p-4 space-y-3">
                            {activeConv.messages.map(msg => (
                                <div key={msg.id} className={`flex ${msg.isUser ? 'justify-start' : 'justify-end'}`}>
                                    <div className={`max-w-[70%] ${msg.isUser ? 'items-start' : 'items-end'} flex flex-col gap-1`}>
                                        <div className={`rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                                            msg.isUser
                                                ? 'bg-[#202022] text-gray-200 rounded-tl-sm'
                                                : 'bg-[var(--color-brand)] text-white rounded-tr-sm'
                                        }`}>
                                            {msg.text}
                                        </div>
                                        <div className={`flex items-center gap-1 text-[10px] text-gray-500 ${msg.isUser ? '' : 'flex-row-reverse'}`}>
                                            <span>{msg.time}</span>
                                            {!msg.isUser && (
                                                msg.read
                                                    ? <CheckCheck className="w-3 h-3 text-blue-400" />
                                                    : <Check className="w-3 h-3" />
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ))}
                            <div ref={messagesEndRef} />
                        </div>

                        {/* Quick replies */}
                        <div className="px-4 pb-2 flex gap-2 overflow-x-auto flex-shrink-0">
                            {quickReplies.map((reply, i) => (
                                <button
                                    key={i}
                                    onClick={() => handleQuickReply(reply)}
                                    className="text-xs text-gray-400 hover:text-white border border-[#202022] hover:border-[var(--color-brand)] rounded-full px-3 py-1.5 whitespace-nowrap transition-colors flex-shrink-0"
                                >
                                    {reply.length > 30 ? reply.slice(0, 30) + '...' : reply}
                                </button>
                            ))}
                        </div>

                        {/* Input */}
                        <form onSubmit={handleSend} className="p-4 border-t border-[#202022] flex gap-3 flex-shrink-0">
                            <input
                                type="text"
                                value={inputText}
                                onChange={e => setInputText(e.target.value)}
                                placeholder="Введіть відповідь клієнту..."
                                className="flex-1 bg-[var(--color-bg-input)] border border-[var(--color-border-dark)] text-white px-4 py-2.5 rounded-xl text-sm focus:outline-none focus:border-[var(--color-brand)] transition-colors"
                            />
                            <button
                                type="submit"
                                disabled={!inputText.trim()}
                                className="bg-[var(--color-brand)] hover:bg-[var(--color-brand-hover)] text-white px-5 rounded-xl transition-colors disabled:opacity-40 flex items-center gap-2 flex-shrink-0 font-medium text-sm"
                            >
                                <Send className="w-4 h-4" /> Надіслати
                            </button>
                        </form>
                    </div>
                ) : (
                    <div className="flex-1 flex items-center justify-center text-gray-500">
                        <div className="text-center">
                            <MessageSquare className="w-12 h-12 mx-auto mb-4 opacity-30" />
                            <p>Оберіть розмову</p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}