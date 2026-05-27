// src/pages/HomePage.jsx
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

const HomePage = () => {
  const { t } = useTranslation();

  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">

      {/* Проста навігація */}
      <nav className="bg-white shadow-sm px-8 py-4 flex justify-between items-center border-b">
        <div className="flex items-center space-x-2">
          <span className="font-bold text-xl text-gray-800">
            EcoShmel <span className="text-green-600">Admin</span>
          </span>
        </div>

        <button
          onClick={handleLogout}
          className="px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50 rounded-lg transition-colors"
        >
          {t('home.logout')}
        </button>
      </nav>

      <main className="p-8 max-w-4xl mx-auto w-full">
        <div className="bg-white rounded-2xl shadow-sm border p-8">

          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            {t('home.welcome')}, {user?.name}! 👋
          </h1>

          <p className="text-gray-500 mb-6">
            {t('home.success')}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            <div className="p-4 bg-blue-50 rounded-xl border border-blue-100">
              <p className="text-xs text-blue-600 uppercase font-bold mb-1">
                {t('home.yourId')}
              </p>

              <p className="text-gray-800 font-mono text-sm">
                {user?._id}
              </p>
            </div>

            <div className="p-4 bg-green-50 rounded-xl border border-green-100">
              <p className="text-xs text-green-600 uppercase font-bold mb-1">
                {t('home.yourRole')}
              </p>

              <p className="text-gray-800 font-semibold">
                {user?.roles?.join(', ')}
              </p>
            </div>

          </div>

          <div className="mt-10 border-t pt-6">
            <p className="text-sm text-gray-400">
              {t('home.tip')}
            </p>
          </div>

        </div>
      </main>
    </div>
  );
};

export default HomePage;