import { useState, useEffect } from 'react';
import { Users, MapPin, AlertTriangle, Clock, TrendingUp } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { TouristService } from '../services/TouristService';
import { TouristsList } from './TouristsList';
import { AlertsMap } from './AlertsMap';
import { Tourist } from '../services/Tourist'; // ✅ Shared Tourist type

interface DashboardStats {
  totalTourists: number;
  safeZoneTourists: number;
  riskZoneTourists: number;
  popularZones: { name: string; tourists: number }[];
}

export function PoliceDashboard() {
  const { t } = useLanguage();

  const [stats, setStats] = useState<DashboardStats>({
    totalTourists: 0,
    safeZoneTourists: 0,
    riskZoneTourists: 0,
    popularZones: []
  });

  const [activeTab, setActiveTab] = useState<'overview' | 'tourists'>('overview');
  const [tourists, setTourists] = useState<Tourist[]>([]);
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date());

  useEffect(() => {
    loadDashboardData();
    const interval = setInterval(loadDashboardData, 30000); // refresh every 30s
    return () => clearInterval(interval);
  }, []);

  const loadDashboardData = async () => {
    try {
      const touristData: Tourist[] = await TouristService.getAllTourists();
      setTourists(touristData);

      const safeZoneCount = touristData.filter((t) => t.safetyScore > 70).length;
      const riskZoneCount = touristData.filter((t) => t.safetyScore <= 70).length;

      // Popular tourist zones in India with arbitrary sample numbers
      const popularZones = [
        { name: 'Delhi', tourists: 250 },
        { name: 'Agra', tourists: 180 },
        { name: 'Jaipur', tourists: 150 },
        { name: 'Mumbai', tourists: 220 },
        { name: 'Goa', tourists: 300 },
        { name: 'Bangalore', tourists: 120 },
        { name: 'Kolkata', tourists: 130 },
        { name: 'Chennai', tourists: 100 },
        { name: 'Varanasi', tourists: 90 },
        { name: 'Kerala (Backwaters)', tourists: 200 }
      ];

      setStats({
        totalTourists: touristData.length,
        safeZoneTourists: safeZoneCount,
        riskZoneTourists: riskZoneCount,
        popularZones
      });

      setLastUpdated(new Date());
    } catch (error) {
      console.error('❌ Failed to load dashboard data:', error);
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-lg p-6 flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">{t('Police Command Center')}</h2>
          <p className="text-gray-600">{t('Real-time tourist safety monitoring')}</p>
        </div>
        <div className="flex items-center space-x-2 text-sm text-gray-500">
          <Clock className="h-4 w-4" />
          <span>
            {t('Last Updated')}: {lastUpdated.toLocaleTimeString()}
          </span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard
          title={t('Total Tourists')}
          value={stats.totalTourists}
          icon={<Users className="h-8 w-8 text-blue-600" />}
          trend={`+12% ${t('from last week')}`}
          trendColor="text-green-600"
        />
        <StatCard
          title={t('In Safe Zones')}
          value={stats.safeZoneTourists}
          icon={<MapPin className="h-8 w-8 text-green-600" />}
          trend={`${Math.round((stats.safeZoneTourists / Math.max(stats.totalTourists, 1)) * 100)}% ${t('safe')}`}
          trendColor="text-green-600"
        />
        <StatCard
          title={t('In Risk Zones')}
          value={stats.riskZoneTourists}
          icon={<AlertTriangle className="h-8 w-8 text-orange-600" />}
          trend={t('Monitoring required')}
          trendColor="text-orange-600"
        />
      </div>

      {/* Popular Tourist Zones */}
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">{t('Popular Tourist Zones')}</h3>
        <ul className="list-disc pl-5 space-y-1">
          {stats.popularZones.map((zone, idx) => (
            <li key={idx} className="text-gray-700">
              {zone.name}: {zone.tourists} {t('tourists')}
            </li>
          ))}
        </ul>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-lg shadow-lg">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6">
            {(['overview', 'tourists'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === tab ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                {tab === 'overview' ? t('Overview') : t('Tourist Directory')}
              </button>
            ))}
          </nav>
        </div>

        {/* Tab Content */}
        <div className="p-6">
          {activeTab === 'overview' ? (
            <AlertsMap tourists={tourists} alerts={[]} /> // ✅ pass empty alerts
          ) : (
            <TouristsList tourists={tourists} />
          )}
        </div>
      </div>
    </div>
  );
}

// ---------------- Helper Component ----------------
interface StatCardProps {
  title: string;
  value: number;
  icon: JSX.Element;
  trend: string;
  trendColor: string;
}

function StatCard({ title, value, icon, trend, trendColor }: StatCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600 mb-1">{title}</p>
          <p className="text-3xl font-bold text-gray-800">{value}</p>
        </div>
        {icon}
      </div>
      <div className="mt-2">
        <span className={`text-sm flex items-center ${trendColor}`}>
          <TrendingUp className="h-3 w-3 mr-1" />
          {trend}
        </span>
      </div>
    </div>
  );
}

export type { Tourist };
