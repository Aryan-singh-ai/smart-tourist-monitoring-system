import { Shield, Map, Users, AlertTriangle, Globe } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';

interface HeaderProps {
  activeView: string;
  setActiveView: (view: 'registration' | 'tourist' | 'police' | 'tourism') => void;
}

export function Header({ activeView, setActiveView }: HeaderProps) {
  const { currentLanguage, setLanguage, t } = useLanguage();
  const { currentUser, logout, userType } = useAuth();

  const languages = [
    { code: 'en', name: 'English' },
    { code: 'hi', name: 'हिंदी' },
    { code: 'as', name: 'অসমীয়া' },
    { code: 'bn', name: 'বাংলা' }
  ];

  return (
    <header className="bg-white shadow-lg border-b-4 border-blue-600">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-3">
            <Shield className="h-8 w-8 text-blue-600" />
            <h1 className="text-xl font-bold text-gray-800">
              {t('Smart Tourist Safety System')}
            </h1>
          </div>

          <nav className="flex items-center space-x-6">
            {!currentUser && (
              <button
                onClick={() => setActiveView('registration')}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                  activeView === 'registration'
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-gray-600 hover:text-blue-600'
                }`}
              >
                <Users className="h-4 w-4" />
                <span>{t('Tourist Registration')}</span>
              </button>
            )}

            {currentUser && userType === 'tourist' && (
              <button
                onClick={() => setActiveView('tourist')}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                  activeView === 'tourist'
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-gray-600 hover:text-blue-600'
                }`}
              >
                <Map className="h-4 w-4" />
                <span>{t('My Dashboard')}</span>
              </button>
            )}

            <button
              onClick={() => setActiveView('police')}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                activeView === 'police'
                  ? 'bg-red-100 text-red-700'
                  : 'text-gray-600 hover:text-red-600'
              }`}
            >
              <AlertTriangle className="h-4 w-4" />
              <span>{t('Police Dashboard')}</span>
            </button>

            <button
              onClick={() => setActiveView('tourism')}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                activeView === 'tourism'
                  ? 'bg-green-100 text-green-700'
                  : 'text-gray-600 hover:text-green-600'
              }`}
            >
              <Users className="h-4 w-4" />
              <span>{t('Tourism Dashboard')}</span>
            </button>

            <div className="flex items-center space-x-3">
              <div className="flex items-center space-x-2">
                <Globe className="h-4 w-4 text-gray-500" />
                <select
                  value={currentLanguage}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="text-sm border rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {languages.map(lang => (
                    <option key={lang.code} value={lang.code}>
                      {lang.name}
                    </option>
                  ))}
                </select>
              </div>

              {currentUser && (
                <button
                  onClick={logout}
                  className="text-sm text-gray-600 hover:text-red-600 transition-colors"
                >
                  {t('Logout')}
                </button>
              )}
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}