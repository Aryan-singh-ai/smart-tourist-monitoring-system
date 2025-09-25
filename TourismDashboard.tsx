 
import { useState, useEffect } from 'react';
import { BarChart3, Users, MapPin, TrendingUp, Calendar, Globe } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { TouristService } from '../services/TouristService';

export function TourismDashboard() {
  const { t } = useLanguage();
  const [, setAnalytics] = useState({
    totalVisitors: 0,
    averageStayDuration: 0,
    popularDestinations: [],
    visitorsByNationality: [],
    safetyIncidents: 0,
    satisfactionRating: 0
  });

  useEffect(() => {
    loadAnalytics();
  }, []);

  const loadAnalytics = async () => {
    try {
      const data = await TouristService.getTourismAnalytics();
      setAnalytics(data);
    } catch (error) {
      console.error('Failed to load analytics:', error);
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-lg p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              {t('Tourism Analytics Dashboard')}
            </h2>
            <p className="text-gray-600">
              {t('Comprehensive insights and visitor analytics for tourism planning')}
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <select className="border rounded-lg px-3 py-2 text-sm">
              <option>{t('This Week')}</option>
              <option>{t('This Month')}</option>
              <option>{t('This Year')}</option>
            </select>
          </div>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-6">
        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="flex items-center justify-between mb-2">
            <Users className="h-8 w-8 text-blue-600" />
            <span className="text-sm text-green-600 font-medium">+15%</span>
          </div>
          <p className="text-3xl font-bold text-gray-800 mb-1">2,847</p>
          <p className="text-sm text-gray-600">{t('Total Visitors')}</p>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="flex items-center justify-between mb-2">
            <Calendar className="h-8 w-8 text-green-600" />
            <span className="text-sm text-blue-600 font-medium">+2 days</span>
          </div>
          <p className="text-3xl font-bold text-gray-800 mb-1">6.2</p>
          <p className="text-sm text-gray-600">{t('Avg Stay (days)')}</p>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="flex items-center justify-between mb-2">
            <Globe className="h-8 w-8 text-purple-600" />
            <span className="text-sm text-purple-600 font-medium">12 countries</span>
          </div>
          <p className="text-3xl font-bold text-gray-800 mb-1">78%</p>
          <p className="text-sm text-gray-600">{t('International')}</p>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="flex items-center justify-between mb-2">
            <BarChart3 className="h-8 w-8 text-orange-600" />
            <span className="text-sm text-orange-600 font-medium">4.7/5</span>
          </div>
          <p className="text-3xl font-bold text-gray-800 mb-1">92%</p>
          <p className="text-sm text-gray-600">{t('Satisfaction')}</p>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="flex items-center justify-between mb-2">
            <MapPin className="h-8 w-8 text-red-600" />
            <span className="text-sm text-green-600 font-medium">-8%</span>
          </div>
          <p className="text-3xl font-bold text-gray-800 mb-1">3</p>
          <p className="text-sm text-gray-600">{t('Safety Incidents')}</p>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="flex items-center justify-between mb-2">
            <TrendingUp className="h-8 w-8 text-teal-600" />
            <span className="text-sm text-teal-600 font-medium">+23%</span>
          </div>
          <p className="text-3xl font-bold text-gray-800 mb-1">₹4.2M</p>
          <p className="text-sm text-gray-600">{t('Revenue Impact')}</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Popular Destinations */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
            {t('Popular Destinations')}
          </h3>
          <div className="space-y-4">
            {[
              { name: 'Tawang Monastery', visitors: 1247, percentage: 85 },
              { name: 'Sela Pass', visitors: 983, percentage: 67 },
              { name: 'Bomdila', visitors: 756, percentage: 51 },
              { name: 'Ziro Valley', visitors: 642, percentage: 43 },
              { name: 'Namdapha National Park', visitors: 389, percentage: 26 }
            ].map((destination, index) => (
              <div key={index} className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-800">{destination.name}</p>
                  <p className="text-sm text-gray-600">{destination.visitors} {t('visitors')}</p>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-24 bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full"
                      style={{ width: `${destination.percentage}%` }}
                    ></div>
                  </div>
                  <span className="text-sm text-gray-600 w-12 text-right">
                    {destination.percentage}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Visitor Demographics */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
            {t('Visitor Demographics')}
          </h3>
          <div className="space-y-4">
            {[
              { country: 'India', visitors: 1689, flag: '🇮🇳' },
              { country: 'United States', visitors: 342, flag: '🇺🇸' },
              { country: 'Germany', visitors: 298, flag: '🇩🇪' },
              { country: 'United Kingdom', visitors: 234, flag: '🇬🇧' },
              { country: 'Japan', visitors: 156, flag: '🇯🇵' },
              { country: 'Australia', visitors: 128, flag: '🇦🇺' }
            ].map((country, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <span className="text-2xl">{country.flag}</span>
                  <span className="font-medium text-gray-800">{country.country}</span>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-gray-800">{country.visitors}</p>
                  <p className="text-sm text-gray-600">
                    {Math.round((country.visitors / 2847) * 100)}%
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Safety Overview */}
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">
          {t('Safety & Security Overview')}
        </h3>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="text-center p-6 bg-green-50 rounded-lg">
            <div className="text-3xl font-bold text-green-600 mb-2">98.7%</div>
            <p className="text-green-800">{t('Safe Journey Rate')}</p>
          </div>
          <div className="text-center p-6 bg-blue-50 rounded-lg">
            <div className="text-3xl font-bold text-blue-600 mb-2">2.3min</div>
            <p className="text-blue-800">{t('Avg Emergency Response')}</p>
          </div>
          <div className="text-center p-6 bg-orange-50 rounded-lg">
            <div className="text-3xl font-bold text-orange-600 mb-2">24/7</div>
            <p className="text-orange-800">{t('Active Monitoring')}</p>
          </div>
        </div>
      </div>
    </div>
  );
}