import { useState } from 'react';
import { UserPlus, Shield, Sparkles } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';
import { BlockchainService } from '../services/BlockchainService';
import { AIService } from '../services/AIService'; // Gemini AI service
import { Tourist } from '../services/Tourist';

export default function TouristRegistration() {
  const { t } = useLanguage();
  const { login } = useAuth();

  const [formData, setFormData] = useState({
    name: '',
    passportNumber: '',
    nationality: '',
    phoneNumber: '',
    emergencyContact: '',
    plannedItinerary: '',
    accommodationAddress: '',
    visitDuration: '',
    interests: ''
  });

  const [isLoading, setIsLoading] = useState(false);
  const [isAIToolLoading, setIsAIToolLoading] = useState(false);
  const [digitalId, setDigitalId] = useState<string | null>(null);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // Generate blockchain-based ID
      const generatedId = await BlockchainService.generateDigitalId(formData);
      setDigitalId(generatedId);

      // Register user in auth context
      await login(
        {
          id: generatedId,
          name: formData.name,
          passportNumber: formData.passportNumber,
          phoneNumber: formData.phoneNumber,
          emergencyContact: formData.emergencyContact,
          safetyScore: 85,
          currentLocation: null,
          isActive: true,
          registrationTime: new Date().toISOString()
        },
        'tourist'
      );
    } catch (err) {
      console.error('Registration failed:', err);
      alert(t('Registration failed!'));
    } finally {
      setIsLoading(false);
    }
  };

  const handleGenerateItinerary = async () => {
    setIsAIToolLoading(true);
    try {
      const aiItinerary = await AIService.generateItinerary(formData);
      setFormData({ ...formData, plannedItinerary: aiItinerary });
    } catch (err) {
      console.error('AI Itinerary failed:', err);
      alert(t('Could not generate itinerary, please try again.'));
    } finally {
      setIsAIToolLoading(false);
    }
  };

  if (digitalId) {
    return (
      <div className="max-w-2xl mx-auto bg-green-50 rounded-lg shadow-lg p-8 text-center">
        <Shield className="h-16 w-16 text-green-600 mx-auto mb-4" />
        <h2 className="text-2xl font-bold mb-2">{t('Registration Successful!')}</h2>
        <p>{t('Your blockchain-based digital tourist ID:')}</p>
        <p className="font-mono text-lg break-all">{digitalId}</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-8 space-y-6">
      <div className="text-center">
        <UserPlus className="h-12 w-12 text-blue-600 mx-auto mb-4" />
        <h2 className="text-3xl font-bold text-gray-800 mb-2">
          {t('Tourist Registration')}
        </h2>
        <p className="text-gray-600">
          {t(
            'Register to get your blockchain-based digital tourist ID for enhanced safety'
          )}
        </p>
      </div>

      <form onSubmit={handleRegister} className="grid md:grid-cols-2 gap-6">
        <input
          required
          name="name"
          value={formData.name}
          onChange={handleInputChange}
          placeholder={t('Full Name')}
          className="border p-2 rounded"
        />
        <input
          required
          name="passportNumber"
          value={formData.passportNumber}
          onChange={handleInputChange}
          placeholder={t('Passport Number')}
          className="border p-2 rounded"
        />
        <input
          required
          name="nationality"
          value={formData.nationality}
          onChange={handleInputChange}
          placeholder={t('Nationality')}
          className="border p-2 rounded"
        />
        <input
          required
          name="phoneNumber"
          value={formData.phoneNumber}
          onChange={handleInputChange}
          placeholder={t('Phone Number')}
          className="border p-2 rounded"
        />
        <input
          required
          name="emergencyContact"
          value={formData.emergencyContact}
          onChange={handleInputChange}
          placeholder={t('Emergency Contact')}
          className="border p-2 rounded"
        />
        <input
          required
          name="visitDuration"
          value={formData.visitDuration}
          onChange={handleInputChange}
          placeholder={t('Visit Duration')}
          className="border p-2 rounded"
        />
        <input
          required
          name="accommodationAddress"
          value={formData.accommodationAddress}
          onChange={handleInputChange}
          placeholder={t('Accommodation Address')}
          className="border p-2 rounded md:col-span-2"
        />
        <input
          name="interests"
          value={formData.interests}
          onChange={handleInputChange}
          placeholder={t('Interests (e.g. culture, food, adventure)')}
          className="border p-2 rounded md:col-span-2"
        />
        <textarea
          name="plannedItinerary"
          value={formData.plannedItinerary}
          onChange={handleInputChange}
          placeholder={t('Planned Itinerary')}
          rows={4}
          className="border p-2 rounded md:col-span-2"
        />

        {/* AI Generate Itinerary Button */}
        <button
          type="button"
          onClick={handleGenerateItinerary}
          disabled={isAIToolLoading}
          className="md:col-span-2 flex items-center justify-center bg-purple-600 text-white py-2 rounded hover:bg-purple-700 transition"
        >
          <Sparkles className="mr-2 h-5 w-5" />
          {isAIToolLoading
            ? t('Generating Itinerary...')
            : t('Generate Itinerary with AI')}
        </button>

        {/* Submit Registration */}
        <button
          type="submit"
          disabled={isLoading}
          className="md:col-span-2 bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
        >
          {isLoading
            ? t('Generating Digital ID...')
            : t('Generate Digital Tourist ID')}
        </button>
      </form>
    </div>
  );
}

export type { Tourist };
