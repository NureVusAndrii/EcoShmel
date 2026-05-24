// src/pages/LoginPage.jsx
import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import api from '../api/axios';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  // Перевірка, чи не прийшов користувач сюди через "Access Denied"
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    if (params.get('error') === 'access_denied') {
      setError('У вас немає прав адміністратора для доступу до цієї системи.');
    }
  }, [location]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await api.post('/auth/login', { email, password });
      const { token, user } = response.data;

      // КРИТИЧНО: Перевіряємо роль відразу при логіні
      if (!user.roles.includes('admin')) {
        setError('Доступ заборонено: ви не є адміністратором.');
        setLoading(false);
        return;
      }

      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
      navigate('/');
    } catch (err) {
      // Виводимо конкретну помилку з вашого бекенду
      const message = err.response?.data?.message || 'Помилка з’єднання з сервером';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-blue-100 p-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl overflow-hidden">
        <div className="bg-green-600 p-6">
          <div className="flex justify-center mb-2">
            <span className="text-4xl">🐝</span>
          </div>
          <h2 className="text-2xl font-bold text-center text-white">EcoShmel Admin</h2>
          <p className="text-green-100 text-center text-sm mt-1">Система моніторингу та оповіщення</p>
        </div>

        <form onSubmit={handleLogin} className="p-8">
          {error && (
            <div className="mb-6 p-3 bg-red-50 border-l-4 border-red-500 text-red-700 text-sm animate-pulse">
              <span className="font-bold">Помилка:</span> {error}
            </div>
          )}

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Електронна пошта</label>
              <input
                type="email"
                placeholder="admin@eco.com"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Пароль</label>
              <input
                type="password"
                placeholder="••••••••"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className={`w-full py-3 rounded-lg font-bold text-white transition-all transform hover:scale-[1.02] active:scale-[0.98] ${
                loading ? 'bg-gray-400 cursor-not-allowed' : 'bg-green-600 hover:bg-green-700 shadow-lg shadow-green-200'
              }`}
            >
              {loading ? 'Вхід...' : 'Увійти в систему'}
            </button>
          </div>
        </form>

        <div className="p-4 bg-gray-50 border-t text-center">
          <p className="text-xs text-gray-500 uppercase tracking-widest">Тільки для авторизованого персоналу</p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;