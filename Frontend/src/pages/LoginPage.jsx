// src/pages/LoginPage.jsx
import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Languages } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import api from '../api/axios';

const LoginPage = () => {
  const { t, i18n } = useTranslation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();
  const changeLanguage = (lang) => {
    i18n.changeLanguage(lang);
    localStorage.setItem('lang', lang);
  };

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    if (params.get('error') === 'access_denied') {
      setError(t('login.noAccess'));
    }
  }, [location, t]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await api.post('/auth/login', { email, password });
      const { token, user } = response.data;

      if (!user.roles.includes('admin')) {
        setError(t('login.forbidden'));
        setLoading(false);
        return;
      }

      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
      navigate('/');
    } catch (err) {
      const message = err.response?.data?.message || t('login.serverError');
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-blue-100 p-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl overflow-hidden">
        <div className="flex justify-end px-4 pt-4">
          <div className="flex items-center gap-2 bg-gray-100 rounded-lg p-1">
            <Languages size={16} className="text-gray-500 ml-1" />

            <button
              onClick={() => changeLanguage('uk')}
              className={`px-3 py-1 rounded-md text-sm font-semibold transition ${
                i18n.language === 'uk'
                  ? 'bg-green-600 text-white shadow'
                  : 'text-gray-600 hover:bg-gray-200'
              }`}
            >
              UA
            </button>

            <button
              onClick={() => changeLanguage('en')}
              className={`px-3 py-1 rounded-md text-sm font-semibold transition ${
                i18n.language === 'en'
                  ? 'bg-green-600 text-white shadow'
                  : 'text-gray-600 hover:bg-gray-200'
              }`}
            >
              EN
            </button>
          </div>
        </div>
        <div className="bg-green-600 p-6">
          <h2 className="text-2xl font-bold text-center text-white">EcoShmel Admin</h2>
          <p className="text-green-100 text-center text-sm mt-1">{t('login.title')}</p>
        </div>

        <form onSubmit={handleLogin} className="p-8">
          {error && (
            <div className="mb-6 p-3 bg-red-50 border-l-4 border-red-500 text-red-700 text-sm animate-pulse">
              <span className="font-bold">{t('login.error')}:</span> {error}
            </div>
          )}

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">{t('login.email')}</label>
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
              <label className="block text-sm font-semibold text-gray-700 mb-1">{t('login.password')}</label>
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
              {loading ? t('login.loading') : t('login.submit')}
            </button>
          </div>
        </form>

        <div className="p-4 bg-gray-50 border-t text-center">
          <p className="text-xs text-gray-500 uppercase tracking-widest">{t('login.adminOnly')}</p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;