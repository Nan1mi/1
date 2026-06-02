import { useState } from 'react';
import { ShoppingCart, ShoppingBag } from 'lucide-react';
import { FAKE_PRODUCTS } from '../../data.js';
import { useNavigate, useParams } from 'react-router';
import { useCart } from '../../context.jsx';

export function ProductPage() {
  const { productId } = useParams();
  const product = FAKE_PRODUCTS.find(p => p.id === productId) || FAKE_PRODUCTS[0];
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const [showVideo, setShowVideo] = useState(false);
  
  const [selectedColor, setSelectedColor] = useState('OBSIDIAN BLACK');
  const [selectedStorage, setSelectedStorage] = useState('512GB');

  const [reviews, setReviews] = useState(product.reviews || [
    { id: '1', author: 'Медведюк Андрій',   rating: 5, date: '12 Травня 2026',   text: 'Чудова техніка, все відповідає опису. Окремо хочу відзначити швидкість доставки. Екран яскравий, працює дуже швидко. Рекомендую!' },
    { id: '2', author: 'Кукло Анастасія',   rating: 5, date: '05 Травня 2026',   text: 'Купувала на подарунок. Дуже задоволені якістю збірки та швидкістю роботи. Однозначно вартує своїх грошей.' },
    { id: '3', author: 'Сисоєв Назар',      rating: 4, date: '28 Квітня 2026',   text: 'Товар хороший, але базова комплектація могла б бути багатшою. Проте за свої гроші це топ. Працює стабільно.' },
    { id: '4', author: 'Малиця Мілана',     rating: 5, date: '15 Квітня 2026',   text: 'Неймовірно швидко працює. Дизайн дуже стильний, приємні матеріали корпусу. Батарея тримає довго, ігри йдуть на високих налаштуваннях.' },
    { id: '5', author: 'Годованюк Микола',  rating: 4, date: '02 Квітня 2026',   text: 'Користуюся вже місяць. Жодних нарікань немає. Звук відмінний, екран соковитий. Для роботи та розваг ідеально.' },
    { id: '6', author: 'Шляхов Володимир', rating: 4, date: '20 Березня 2026', text: 'Загалом все супер, але трішки маркий корпус. Залишаються відбитки пальців. В іншому - ідеальний пристрій.' }
  ]);
  const [isWritingReview, setIsWritingReview] = useState(false);
  const [newReviewText, setNewReviewText] = useState('');
  const [newReviewRating, setNewReviewRating] = useState(5);

  const handleSubmitReview = (e) => {
      e.preventDefault();
      if (!newReviewText) return;
      
      const newReview = {
          id: Date.now().toString(),
          author: 'Гість',
          rating: newReviewRating,
          date: new Date().toLocaleDateString('uk-UA', { day: '2-digit', month: 'long', year: 'numeric' }),
          text: newReviewText
      };
      
      setReviews(prev => [newReview, ...prev]);
      setIsWritingReview(false);
      setNewReviewText('');
      setNewReviewRating(5);
  };

  const handleBuyNow = () => {
    addToCart(product, 1);
    navigate('/checkout');
  };

  const handleAddToCart = () => {
    addToCart(product, 1);
  };
  
  return (
    <div className="max-w-[1200px] mx-auto pb-20">
      <div className="text-xs text-gray-500 mb-6">
        Головна &gt; <span className="text-white">{product.name}</span>
      </div>

      <div className="flex flex-col lg:flex-row gap-12 mb-16">
        {/* Images */}
        <div className="lg:w-1/2">
            <div className="aspect-[4/3] bg-black rounded-lg border border-[var(--color-border-dark)] flex items-center justify-center p-8 mb-4 overflow-hidden relative">
                <div className="absolute inset-x-0 top-1/2 h-[1px] bg-blue-500/20 blur shadow-[0_0_50px_20px_rgba(59,130,246,0.3)]"></div>
                <img src={product.images[0]} alt={product.name} className="max-w-full max-h-full object-contain relative z-10 filter drop-shadow-2xl" />
            </div>
            <div className="flex gap-4">
                <div className="w-20 h-20 bg-black rounded border-2 border-[var(--color-brand)] p-2">
                    <img src={product.images[0]} className="w-full h-full object-cover" alt={product.name} />
                </div>
            </div>
        </div>

        {/* Info */}
        <div className="lg:w-1/2">
             <div className="mb-2">
                 <span className="bg-white/10 text-white text-xs px-2 py-1 rounded inline-block">Новий</span>
             </div>
             <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4">{product.name}</h1>
             <div className="flex items-center gap-4 mb-6">
                 <div className="flex text-[var(--color-brand)]">★★★★<span className="text-gray-600">★</span></div>
                 <span className="text-sm text-gray-400 underline decoration-gray-600 underline-offset-4">{product.reviewCount} Reviews</span>
             </div>

             <div className="text-4xl font-bold text-white mb-6">${product.price}</div>

             <p className="text-gray-300 text-sm leading-relaxed mb-8 border-b border-[var(--color-border-dark)] pb-8">
                 {product.description}
             </p>

             <div className="mb-8">
                 <div className="text-xs font-bold text-gray-400 mb-3 uppercase tracking-wider">КОЛІР</div>
                 <div className="flex gap-3">
                     {[
                         { name: 'OBSIDIAN BLACK', color: 'bg-black' },
                         { name: 'TITANIUM SILVER', color: 'bg-gray-300' },
                         { name: 'STEEL GRAY', color: 'bg-slate-500' }
                     ].map(c => (
                         <button 
                             key={c.name}
                             onClick={() => setSelectedColor(c.name)}
                             className={`w-8 h-8 rounded-full ${c.color} border-2 ${selectedColor === c.name ? 'border-[var(--color-brand)] ring-2 ring-[var(--color-brand)]/50' : 'border-gray-400 hover:ring-2 ring-gray-400/50'} transition-all`}
                         ></button>
                     ))}
                 </div>
             </div>

             <div className="mb-8 border-b border-[var(--color-border-dark)] pb-8">
                 <div className="text-xs font-bold text-gray-400 mb-3 uppercase tracking-wider">ПАМ'ЯТЬ</div>
                 <div className="flex gap-3">
                     {['256GB', '512GB', '1TB'].map(storage => (
                         <button 
                            key={storage}
                            onClick={() => setSelectedStorage(storage)}
                            className={`px-6 py-2 rounded text-sm transition-colors ${selectedStorage === storage ? 'bg-[var(--color-brand)] text-white font-medium' : 'bg-[var(--color-bg-base)] border border-[var(--color-border-dark)] text-gray-300 hover:border-gray-400'}`}
                         >
                            {storage}
                         </button>
                     ))}
                 </div>
             </div>

             <div className="flex gap-4 mb-12">
                 <button onClick={handleBuyNow} className="flex-1 bg-[var(--color-brand)] hover:bg-[var(--color-brand-hover)] text-white font-medium py-3 rounded transition-colors flex items-center justify-center gap-2">
                     <ShoppingBag className="w-5 h-5" /> Купити
                 </button>
                 <button onClick={handleAddToCart} className="flex-[0.7] bg-transparent border border-[var(--color-border-dark)] text-white font-medium py-3 rounded hover:bg-white/5 transition-colors flex items-center justify-center gap-2">
                     <ShoppingCart className="w-5 h-5" /> Додати в корзину
                 </button>
             </div>

             <div className="flex flex-wrap gap-2 text-xs text-gray-400">
                 <span className="px-3 py-1.5 rounded-full border border-[var(--color-border-dark)]">⚙ i7-13650HX</span>
                 <span className="px-3 py-1.5 rounded-full border border-[var(--color-border-dark)]">📱 15.6" IPS</span>
                 <span className="px-3 py-1.5 rounded-full border border-[var(--color-border-dark)]">📷 RTX 3050</span>
                 <span className="px-3 py-1.5 rounded-full border border-[var(--color-border-dark)]">🔋 6452mAh</span>
             </div>
        </div>
      </div>

      {/* Specifications */}
      <div className="mb-16">
          <h2 className="text-3xl font-bold text-white mb-8">Технічні характеристики</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-12">
            {Object.entries(product.specs || {}).map(([label, value]) => (
                <div key={label} className="border-b border-[var(--color-border-dark)] pb-4">
                    <div className="text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-2">{label}</div>
                    <div className="text-sm text-gray-300">{value}</div>
                </div>
            ))}
          </div>
      </div>

      {/* Video Review */}
      <div className="mb-16">
          <h2 className="text-3xl font-bold text-white mb-8 flex items-center gap-3">
              <span className="bg-red-600 text-white p-1.5 rounded-lg">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/></svg>
              </span> 
              Відеоогляд
          </h2>
          <div className="aspect-video bg-black rounded-xl border border-[var(--color-border-dark)] flex items-center justify-center relative overflow-hidden group cursor-pointer max-w-4xl" onClick={() => setShowVideo(true)}>
                {showVideo ? (
                    <iframe 
                        width="100%" height="100%" 
                        src="https://www.youtube.com/embed/yq-cH0zx6Hk" 
                        title="Video review" frameBorder="0" 
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                        allowFullScreen
                    ></iframe>
                ) : (
                    <>
                        <img src={product.images[0]} className="w-full h-full object-cover opacity-30 group-hover:opacity-40 transition-opacity" alt="" />
                        <div className="absolute inset-x-0 bottom-0 top-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                        <div className="w-20 h-20 bg-[var(--color-brand)] rounded-full flex items-center justify-center text-white absolute group-hover:scale-110 transition-transform">
                            <div className="w-0 h-0 border-t-[10px] border-t-transparent border-l-[18px] border-l-current border-b-[10px] border-b-transparent ml-2"></div>
                        </div>
                    </>
                )}
            </div>
      </div>

      {/* Reviews */}
      <div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
              <h2 className="text-3xl font-bold text-white flex items-center gap-4">
                Відгуки <span className="text-[var(--color-brand)] bg-[var(--color-brand)]/10 px-3 py-1 rounded text-xl">{reviews.length}</span>
              </h2>
              {!isWritingReview && (
                  <button 
                      onClick={() => setIsWritingReview(true)}
                      className="bg-[var(--color-brand)] hover:bg-[var(--color-brand-hover)] text-white px-6 py-2 rounded text-sm font-medium transition-colors"
                  >
                      Написати відгук
                  </button>
              )}
          </div>

          {isWritingReview && (
              <form onSubmit={handleSubmitReview} className="bg-[#141416] border border-[#202022] rounded-xl p-6 mb-8 max-w-3xl">
                  <h3 className="text-lg font-bold text-white mb-4">Написати відгук</h3>
                  <div className="mb-4">
                      <label className="block text-sm text-gray-400 mb-2">Оцінка</label>
                      <div className="flex gap-1">
                          {[1, 2, 3, 4, 5].map(star => (
                              <button 
                                  key={star} type="button"
                                  onClick={() => setNewReviewRating(star)}
                                  className={`text-2xl ${star <= newReviewRating ? 'text-[var(--color-brand)]' : 'text-gray-600 hover:text-gray-400'}`}
                              >★</button>
                          ))}
                      </div>
                  </div>
                  <div className="mb-4">
                      <label className="block text-sm text-gray-400 mb-2">Коментар</label>
                      <textarea 
                          value={newReviewText}
                          onChange={(e) => setNewReviewText(e.target.value)}
                          className="w-full bg-[var(--color-bg-input)] border border-[var(--color-border-dark)] rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[var(--color-brand)] transition-colors resize-none"
                          rows={4} placeholder="Поділіться своїми враженнями..." required
                      ></textarea>
                  </div>
                  <div className="flex justify-end gap-3">
                      <button type="button" onClick={() => setIsWritingReview(false)} className="px-6 py-2 border border-[var(--color-border-dark)] text-gray-300 hover:text-white rounded transition-colors text-sm">
                          Скасувати
                      </button>
                      <button type="submit" className="px-6 py-2 bg-[var(--color-brand)] hover:bg-[var(--color-brand-hover)] text-white rounded font-medium transition-colors text-sm">
                          Опублікувати
                      </button>
                  </div>
              </form>
          )}
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.map((review) => (
                <div key={review.id} className="bg-[#141416] border border-[#202022] rounded-xl p-6">
                    <div className="flex justify-between items-start mb-4">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-gradient-to-br from-[var(--color-brand)] to-blue-600 rounded-full flex items-center justify-center text-white font-bold">{review.author.charAt(0)}</div>
                            <div>
                                <div className="text-white font-medium text-sm">{review.author}</div>
                                <div className="text-xs text-gray-500">{review.date}</div>
                            </div>
                        </div>
                    </div>
                    <div className="flex text-[var(--color-brand)] text-sm mb-3">
                        {Array.from({length: 5}).map((_, i) => (
                            <span key={i} className={i < review.rating ? "opacity-100" : "text-gray-600"}>★</span>
                        ))}
                    </div>
                    <p className="text-gray-300 text-sm leading-relaxed">{review.text}</p>
                </div>
            ))}
          </div>
      </div>
    </div>
  );
}