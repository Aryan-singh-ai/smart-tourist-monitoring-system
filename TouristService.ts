/* eslint-disable @typescript-eslint/no-explicit-any */
import { Tourist, createDefaultTourist, generateTouristId } from '../services/Tourist';

export class TouristService {
  private static tourists: Tourist[] = [
    createDefaultTourist('John Smith', 'India', 'Indian', 1),
    createDefaultTourist('Emma Johnson', 'USA', 'American', 2),
  ];

  /**
   * Registers a new tourist and adds to the list
   * @param name Tourist's full name
   * @param country Country of residence
   * @param nationality Nationality
   */
  static async registerTourist(
    name: string,
    country: string,
    nationality: string
  ): Promise<Tourist> {
    const newId = generateTouristId(this.tourists.length + 1);
    const newTourist: Tourist = {
      id: newId,
      name,
      country,
      nationality,
      safetyScore: 100,
      location: { lat: 0, lng: 0 },
      status: 'Active',
      registeredAt: new Date().toISOString(),
      email: ''
    };
    this.tourists.push(newTourist);
    return newTourist;
  }

  /**
   * Returns all registered tourists
   */
  static async getAllTourists(): Promise<Tourist[]> {
    return new Promise(resolve => {
      setTimeout(() => resolve(this.tourists), 300);
    });
  }

  /**
   * Returns tourists currently marked as Active
   */
  static async getActiveTourists(): Promise<Tourist[]> {
    return new Promise(resolve => {
      setTimeout(() => {
        resolve(this.tourists.filter(t => t.status === 'Active'));
      }, 300);
    });
  }

  /**
   * Updates a tourist's location
   * @param id Tourist ID
   * @param location { lat, lng }
   */
  static async updateLocation(id: string, location: { lat: number; lng: number }): Promise<Tourist | null> {
    const tourist = this.tourists.find(t => t.id === id);
    if (!tourist) return null;
    tourist.location = location;
    return tourist;
  }

  /**
   * Simulates active alerts for demonstration
   */
  static async getActiveAlerts(): Promise<any[]> {
    return new Promise(resolve => {
      setTimeout(() => {
        resolve([
          {
            id: 'ALERT-001',
            type: 'location_anomaly',
            touristId: 'TID-003',
            severity: 'high',
            timestamp: new Date()
          }
        ]);
      }, 300);
    });
  }

  /**
   * Dummy analytics for the tourism dashboard
   */
  static async getTourismAnalytics(): Promise<any> {
    return new Promise(resolve => {
      setTimeout(() => {
        resolve({
          totalVisitors: this.tourists.length,
          averageStayDuration: 6.2,
          popularDestinations: [
            { name: 'Tawang Monastery', visitors: 1247, percentage: 85 },
            { name: 'Sela Pass', visitors: 983, percentage: 67 },
            { name: 'Bomdila', visitors: 756, percentage: 51 },
            { name: 'Ziro Valley', visitors: 642, percentage: 43 },
            { name: 'Namdapha National Park', visitors: 389, percentage: 26 }
          ],
          visitorsByNationality: [
            { country: 'India', visitors: 1689, flag: '🇮🇳' },
            { country: 'United States', visitors: 342, flag: '🇺🇸' },
            { country: 'Germany', visitors: 298, flag: '🇩🇪' },
            { country: 'United Kingdom', visitors: 234, flag: '🇬🇧' },
            { country: 'Japan', visitors: 156, flag: '🇯🇵' },
            { country: 'Australia', visitors: 128, flag: '🇦🇺' }
          ],
          safetyIncidents: 3,
          satisfactionRating: 92,
          revenueImpact: 4.2e6
        });
      }, 400);
    });
  }
}
