import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router';
import { Mail, Lock, User, AlertCircle, Loader2 } from 'lucide-react';
import { registerUser, loginUser } from '../../firebase.js';
import { useAuth } from '../../context.jsx';

export function AuthPage() {
  const location  = useLocation();
  const navigate  = useNavigate();
  const { currentUser } = useAuth();

  const [isLogin,  setIsLogin]  = useState(location.pathname !== '/register');
  const [isAdmin,  setIsAdmin]  = useState(false);
  const [loading,  setLoading]  = useState(false);
  const [error,    setError]    = useState('');
  const [success,  setSuccess]  = useState('');

  const [fullName,         setFullName]         = useState('');
  const [email,            setEmail]            = useState('');
  const [password,         setPassword]         = useState('');
  const [confirmPassword,  setConfirmPassword]  = useState('');

  if (currentUser) {
    navigate(isAdmin ? '/admin' : '/');
    return null;
  }

  const clearMessages = () => { setError(''); setSuccess(''); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    clearMessages();

    if (!isLogin && password !== confirmPassword) {
      setError('Паролі не збігаються. Перевірте та спробуйте знову.');
      return;
    }
    if (!isLogin && password.length < 6) {
      setError('Пароль повинен містити мінімум 6 символів.');
      return;
    }

    setLoading(true);

    try {
      if (isLogin) {
        const result = await loginUser(email, password);
        if (result.error) {
          setError(result.error);
        } else {
          setSuccess('Вхід успішний! Перенаправляємо...');
          setTimeout(() => navigate(isAdmin ? '/admin' : '/'), 800);
        }
      } else {
        const result = await registerUser(email, password, fullName);
        if (result.error) {
          setError(result.error);
        } else {
          setSuccess('Акаунт створено! Перенаправляємо...');
          setTimeout(() => navigate(isAdmin ? '/admin' : '/'), 800);
        }
      }
    } finally {
      setLoading(false);
    }
  };

  const switchTab = (toLogin) => {
    setIsLogin(toLogin);
    clearMessages();
    setFullName('');
    setEmail('');
    setPassword('');
    setConfirmPassword('');
  };

  return (
    <div className="min-h-screen bg-[var(--color-bg-base)] flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-[var(--color-bg-panel)] rounded-xl border-t-2 border-[var(--color-brand)] p-8 shadow-2xl relative overflow-hidden">

        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">PrismMarket</h1>
          <p className="text-gray-400 text-sm">Доступ до преміальної екосистеми обладнання</p>
        </div>

        {/* Tabs */}
        <div className="flex mb-8 border-b border-[var(--color-border-dark)]">
          <button
            className={`flex-1 pb-3 font-medium text-sm transition-colors ${isLogin ? 'text-white border-b-2 border-white' : 'text-gray-500 hover:text-gray-300'}`}
            onClick={() => switchTab(true)}
            type="button"
          >
            Вхід
          </button>
          <button
            className={`flex-1 pb-3 font-medium text-sm transition-colors ${!isLogin ? 'text-[var(--color-brand)] border-b-2 border-[var(--color-brand)]' : 'text-gray-500 hover:text-gray-300'}`}
            onClick={() => switchTab(false)}
            type="button"
          >
            Створити акаунт
          </button>
        </div>

        {/* Error message */}
        {error && (
          <div className="mb-5 flex items-start gap-3 bg-red-500/10 border border-red-500/30 text-red-400 rounded-lg px-4 py-3 text-sm">
            <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Success message */}
        {success && (
          <div className="mb-5 flex items-start gap-3 bg-green-500/10 border border-green-500/30 text-green-400 rounded-lg px-4 py-3 text-sm">
            <span>✓</span>
            <span>{success}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Full name (register only) */}
          {!isLogin && (
            <div>
              <label className="block text-xs font-semibold text-gray-400 uppercase mb-1.5">Повне ім'я</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                <input
                  type="text"
                  value={fullName}
                  onChange={e => setFullName(e.target.value)}
                  placeholder="Олександр Іванов"
                  className="w-full bg-[var(--color-bg-base)] text-white pl-10 pr-4 py-3 rounded border border-[var(--color-border-dark)] focus:border-[var(--color-brand)] outline-none text-sm transition-colors"
                  required
                  disabled={loading}
                />
              </div>
            </div>
          )}

          {/* Email */}
          <div>
            <label className="block text-xs font-semibold text-gray-400 uppercase mb-1.5">Електронна пошта</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="name@company.com"
                className="w-full bg-[var(--color-bg-base)] text-white pl-10 pr-4 py-3 rounded border border-[var(--color-border-dark)] focus:border-[var(--color-brand)] outline-none text-sm transition-colors"
                required
                disabled={loading}
                autoComplete="email"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-semibold text-gray-400 uppercase">Пароль</label>
              {isLogin && (
                <a href="#" className="text-xs text-[var(--color-brand)] hover:underline">Забули?</a>
              )}
            </div>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-[var(--color-bg-base)] text-white pl-10 pr-4 py-3 rounded border border-[var(--color-border-dark)] focus:border-[var(--color-brand)] outline-none text-sm transition-colors"
                required
                disabled={loading}
                autoComplete={isLogin ? 'current-password' : 'new-password'}
              />
            </div>
            {!isLogin && (
              <p className="text-xs text-gray-500 mt-1">Мінімум 6 символів</p>
            )}
          </div>

          {/* Confirm password (register only) */}
          {!isLogin && (
            <div>
              <label className="block text-xs font-semibold text-gray-400 uppercase mb-1.5">Підтвердіть пароль</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={e => setConfirmPassword(e.target.value)}
                  placeholder="••••••••"
                  className={`w-full bg-[var(--color-bg-base)] text-white pl-10 pr-4 py-3 rounded border outline-none text-sm transition-colors ${
                    confirmPassword && password !== confirmPassword
                      ? 'border-red-500'
                      : 'border-[var(--color-border-dark)] focus:border-[var(--color-brand)]'
                  }`}
                  required
                  disabled={loading}
                  autoComplete="new-password"
                />
              </div>
              {confirmPassword && password !== confirmPassword && (
                <p className="text-xs text-red-400 mt-1">Паролі не збігаються</p>
              )}
            </div>
          )}

          {/* Admin toggle */}
          <div className="flex items-center gap-2 pt-2">
            <input
              type="checkbox"
              id="roleToggle"
              checked={isAdmin}
              onChange={e => setIsAdmin(e.target.checked)}
              className="accent-[var(--color-brand)] w-4 h-4"
              disabled={loading}
            />
            <label htmlFor="roleToggle" className="text-sm text-gray-300 select-none cursor-pointer">
              {isLogin ? 'Увійти як Адміністратор' : 'Зареєструватися як Адміністратор'}
            </label>
          </div>

          {/* Submit button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[var(--color-brand)] hover:bg-[var(--color-brand-hover)] disabled:opacity-60 disabled:cursor-not-allowed text-white font-medium py-3 rounded transition-colors flex items-center justify-center gap-2 mt-2"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                {isLogin ? 'Входимо...' : 'Реєструємо...'}
              </>
            ) : (
              <>
                {isLogin ? 'Увійти' : 'Створити акаунт'} <span aria-hidden="true">&rarr;</span>
              </>
            )}
          </button>
        </form>

        {/* OAuth divider */}
        <div className="mt-8">
          <div className="flex items-center gap-4 mb-6">
            <div className="flex-1 h-px bg-[var(--color-border-dark)]"></div>
            <span className="text-xs text-gray-500 font-medium uppercase tracking-wider">Або продовжити через</span>
            <div className="flex-1 h-px bg-[var(--color-border-dark)]"></div>
          </div>

          <div className="space-y-3">
            <button
              type="button"
              className="w-full bg-[var(--color-bg-base)] hover:bg-[#1a1a1c] border border-[var(--color-border-dark)] text-white py-2.5 rounded text-sm font-medium transition-colors flex items-center justify-center gap-2 opacity-60 cursor-not-allowed"
              title="Незабаром"
            >
              <span className="font-bold">G</span> Google
            </button>
            <button
              type="button"
              className="w-full bg-[var(--color-bg-base)] hover:bg-[#1a1a1c] border border-[var(--color-border-dark)] text-white py-2.5 rounded text-sm font-medium transition-colors flex items-center justify-center gap-2 opacity-60 cursor-not-allowed"
              title="Незабаром"
            >
               Apple
            </button>
          </div>
        </div>

        {/* Guest link */}
        <div className="mt-8 text-center">
          <button
            onClick={() => navigate('/')}
            className="text-sm text-gray-400 hover:text-white transition-colors"
            type="button"
          >
            Продовжити як гість &gt;
          </button>
        </div>
      </div>
    </div>
  );
}