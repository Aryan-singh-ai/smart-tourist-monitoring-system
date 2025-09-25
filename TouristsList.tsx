/* eslint-disable no-empty-pattern */
import { useState } from 'react';
import { Search, MapPin, Phone, User, Clock } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface TouristsListProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  tourists: any[];
}

export function TouristsList({ }: TouristsListProps) {
  const { t } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  // Mock tourist data for demonstration
  const mockTourists = [
    {
      id: 'TID-001',
      name: 'John Smith',
      nationality: 'USA',
      phoneNumber: '+1-555-0123',
      safetyScore: 92,
      currentLocation: 'Tawang Monastery',
      lastSeen: new Date(Date.now() - 15 * 60 * 1000),
      status: 'safe'
    },
    {
      id: 'TID-002',
      name: 'Emma Johnson',
      nationality: 'UK',
      phoneNumber: '+44-20-7123-4567',
      safetyScore: 88,
      currentLocation: 'Sela Pass',
      lastSeen: new Date(Date.now() - 5 * 60 * 1000),
      status: 'caution'
    },
    {
      id: 'TID-003',
      name: 'राज पटेल',
      nationality: 'India',
      phoneNumber: '+91-98765-43210',
      safetyScore: 45,
      currentLocation: 'Unknown',
      lastSeen: new Date(Date.now() - 2 * 60 * 60 * 1000),
      status: 'alert'
    },
    {
      id: 'TID-004',
      name: 'Maria Garcia',
      nationality: 'Spain',
      phoneNumber: '+34-91-123-4567',
      safetyScore: 78,
      currentLocation: 'Bomdila',
      lastSeen: new Date(Date.now() - 30 * 60 * 1000),
      status: 'safe'
    }
  ];

  const filteredTourists = mockTourists.filter(tourist => {
    const matchesSearch = tourist.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         tourist.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || tourist.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const getStatusBadge = (status: string, score: number) => {
    if (status === 'alert' || score < 50) {
      return 'bg-red-100 text-red-800 border-red-200';
    }
    if (status === 'caution' || score < 75) {
      return 'bg-yellow-100 text-yellow-800 border-yellow-200';
    }
    return 'bg-green-100 text-green-800 border-green-200';
  };

  const getStatusText = (status: string, score: number) => {
    if (status === 'alert' || score < 50) return t('High Risk');
    if (status === 'caution' || score < 75) return t('Monitoring');
    return t('Safe');
  };

  return (
    <div className="space-y-6">
      {/* Search and Filter Controls */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0 md:space-x-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder={t('Search tourists by name or ID...')}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        
        <div className="flex space-x-2">
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">{t('All Status')}</option>
            <option value="safe">{t('Safe')}</option>
            <option value="caution">{t('Monitoring')}</option>
            <option value="alert">{t('High Risk')}</option>
          </select>
        </div>
      </div>

      {/* Tourists Grid */}
      <div className="grid gap-4">
        {filteredTourists.map((tourist) => (
          <div key={tourist.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center">
                  <User className="h-6 w-6 text-gray-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-800">{tourist.name}</h3>
                  <p className="text-sm text-gray-600">{tourist.id} • {tourist.nationality}</p>
                </div>
              </div>
              
              <div className="text-right">
                <div className={`inline-flex items-center px-3 py-1 rounded-full border text-sm font-medium ${getStatusBadge(tourist.status, tourist.safetyScore)}`}>
                  {getStatusText(tourist.status, tourist.safetyScore)}
                </div>
                <p className="text-sm text-gray-600 mt-1">
                  {t('Score')}: {tourist.safetyScore}/100
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-blue-600" />
                <span className="text-sm text-gray-700">{tourist.phoneNumber}</span>
              </div>
              
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4 text-green-600" />
                <span className="text-sm text-gray-700">{tourist.currentLocation}</span>
              </div>
              
              <div className="flex items-center space-x-2">
                <Clock className="h-4 w-4 text-gray-600" />
                <span className="text-sm text-gray-700">
                  {t('Last seen')}: {tourist.lastSeen.toLocaleTimeString()}
                </span>
              </div>
            </div>

            {tourist.status === 'alert' && (
              <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-sm text-red-800 font-medium">
                  {t('Immediate attention required - No contact for 2+ hours')}
                </p>
                <div className="flex space-x-2 mt-2">
                  <button className="px-3 py-1 bg-red-600 text-white rounded text-sm hover:bg-red-700">
                    {t('Generate E-FIR')}
                  </button>
                  <button className="px-3 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700">
                    {t('Contact Emergency')}
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {filteredTourists.length === 0 && (
        <div className="text-center py-12">
          <User className="h-16 w-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">{t('No tourists found')}</h3>
          <p className="text-gray-500">{t('Try adjusting your search or filter criteria')}</p>
        </div>
      )}
    </div>
  );
}