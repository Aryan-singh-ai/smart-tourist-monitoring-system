// src/components/Homepage.tsx
import { Shield, MapPin, AlertTriangle, Users } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";
import { useNavigate } from "react-router-dom";

export function Homepage() {
  const { t } = useLanguage();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Hero Section */}
      <header className="bg-blue-600 text-white py-12 shadow-lg">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            {t("Smart Tourist Safety System")}
          </h1>
          <p className="text-lg md:text-xl text-blue-100 max-w-2xl mx-auto">
            {t(
              "AI-powered safety monitoring, geo-fencing alerts, and blockchain-based digital identity for a secure travel experience."
            )}
          </p>
        </div>
      </header>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-8">
        <div className="bg-white p-6 rounded-xl shadow-md text-center">
          <Shield className="h-12 w-12 text-blue-600 mx-auto mb-4" />
          <h3 className="font-semibold text-lg mb-2">{t("Blockchain Security")}</h3>
          <p className="text-gray-600">
            {t("Tamper-proof digital tourist IDs ensure secure identity verification.")}
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md text-center">
          <MapPin className="h-12 w-12 text-green-600 mx-auto mb-4" />
          <h3 className="font-semibold text-lg mb-2">{t("Geo-Fencing Alerts")}</h3>
          <p className="text-gray-600">
            {t("Real-time location tracking with safety notifications and risk alerts.")}
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md text-center">
          <AlertTriangle className="h-12 w-12 text-red-600 mx-auto mb-4" />
          <h3 className="font-semibold text-lg mb-2">{t("Emergency Response")}</h3>
          <p className="text-gray-600">
            {t("AI-powered incident detection with instant panic button alerts.")}
          </p>
        </div>
      </section>

      {/* Role Selection Section */}
      <section className="bg-gray-100 py-12">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6">
            {t("Get Started")}
          </h2>
          <p className="text-gray-600 mb-8">{t("Choose your role to access the platform.")}</p>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Tourist */}
            <div
              className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition cursor-pointer"
              onClick={() => navigate("/register-tourist")}
            >
              <Users className="h-12 w-12 text-blue-600 mx-auto mb-4" />
              <h3 className="font-semibold text-lg mb-2">{t("Tourist")}</h3>
              <p className="text-gray-600 mb-4">
                {t("Register and get your Digital ID for safety monitoring.")}
              </p>
              <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
                {t("Register as Tourist")}
              </button>
            </div>

            {/* Police/Admin */}
            <div
              className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition cursor-pointer"
              onClick={() => navigate("/police-dashboard")}
            >
              <Shield className="h-12 w-12 text-green-600 mx-auto mb-4" />
              <h3 className="font-semibold text-lg mb-2">{t("Police / Admin")}</h3>
              <p className="text-gray-600 mb-4">
                {t("Access real-time dashboards and manage safety incidents.")}
              </p>
              <button className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition">
                {t("Open Command Center")}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-blue-600 text-white py-6 mt-auto">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-sm">
            © {new Date().getFullYear()} {t("Smart Tourist Safety System")}. {t("All rights reserved.")}
          </p>
        </div>
      </footer>
    </div>
  );
}
