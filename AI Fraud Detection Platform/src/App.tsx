import { useState, useEffect } from 'react';
import { LoginPage } from './components/auth/LoginPage';
import { Sidebar } from './components/layout/Sidebar';
import { DashboardOverview } from './components/dashboard/DashboardOverview';
import { FraudDetectionPanel } from './components/fraud/FraudDetectionPanel';
import { AnalyticsView } from './components/analytics/AnalyticsView';
import { AlertsMonitoring } from './components/alerts/AlertsMonitoring';
import { UserManagement } from './components/admin/UserManagement';
import { SubscriptionView } from './components/subscription/SubscriptionView';
import { 
  generateMockTransactions, 
  generateMockAlerts, 
  generateFraudTrendData,
  generateGeographicData,
  calculateDashboardStats,
  getMLModelMetrics 
} from './lib/mockData';
import type { Transaction, Alert, FraudTrendData, GeographicData, DashboardStats, MLModelMetrics } from './types';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [darkMode, setDarkMode] = useState(true);
  const [currentView, setCurrentView] = useState('dashboard');
  
  // Data state
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [trendData, setTrendData] = useState<FraudTrendData[]>([]);
  const [geographicData, setGeographicData] = useState<GeographicData[]>([]);
  const [dashboardStats, setDashboardStats] = useState<DashboardStats | null>(null);
  const [mlMetrics, setMLMetrics] = useState<MLModelMetrics | null>(null);

  // Initialize data
  useEffect(() => {
    const mockTransactions = generateMockTransactions(100);
    const mockAlerts = generateMockAlerts(mockTransactions);
    const mockTrendData = generateFraudTrendData(30);
    const mockGeoData = generateGeographicData();
    const stats = calculateDashboardStats(mockTransactions);
    const metrics = getMLModelMetrics();

    setTransactions(mockTransactions);
    setAlerts(mockAlerts);
    setTrendData(mockTrendData);
    setGeographicData(mockGeoData);
    setDashboardStats(stats);
    setMLMetrics(metrics);
  }, []);

  // Apply dark mode
  useEffect(() => {
    if (darkMode) {
      document.body.classList.add('dark');
    } else {
      document.body.classList.remove('dark');
    }
  }, [darkMode]);

  const handleLogin = (email: string, password: string) => {
    // Simple mock authentication
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentView('dashboard');
  };

  const handleRefreshTransactions = () => {
    const newTransactions = generateMockTransactions(100);
    const newAlerts = generateMockAlerts(newTransactions);
    const newStats = calculateDashboardStats(newTransactions);
    
    setTransactions(newTransactions);
    setAlerts(newAlerts);
    setDashboardStats(newStats);
  };

  // Show login page if not authenticated
  if (!isAuthenticated) {
    return <LoginPage onLogin={handleLogin} darkMode={darkMode} />;
  }

  return (
    <div className={`flex min-h-screen ${darkMode ? 'bg-dark-bg' : 'bg-light-bg'}`}>
      {/* Sidebar */}
      <Sidebar
        currentView={currentView}
        onViewChange={setCurrentView}
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode(!darkMode)}
        onLogout={handleLogout}
      />

      {/* Main Content */}
      <main className="flex-1 overflow-x-hidden">
        <div className="p-8">
          {/* Dashboard Overview */}
          {currentView === 'dashboard' && dashboardStats && mlMetrics && (
            <DashboardOverview
              stats={dashboardStats}
              trendData={trendData}
              mlMetrics={mlMetrics}
              darkMode={darkMode}
            />
          )}

          {/* Fraud Detection Panel */}
          {currentView === 'fraud-detection' && (
            <FraudDetectionPanel
              transactions={transactions}
              darkMode={darkMode}
              onRefresh={handleRefreshTransactions}
            />
          )}

          {/* Analytics View */}
          {currentView === 'analytics' && (
            <AnalyticsView
              trendData={trendData}
              geographicData={geographicData}
              darkMode={darkMode}
            />
          )}

          {/* Alerts Monitoring */}
          {currentView === 'alerts' && (
            <AlertsMonitoring
              alerts={alerts}
              darkMode={darkMode}
            />
          )}

          {/* User Management */}
          {currentView === 'users' && (
            <UserManagement darkMode={darkMode} />
          )}

          {/* Subscription */}
          {currentView === 'subscription' && (
            <SubscriptionView darkMode={darkMode} />
          )}

          {/* Settings (Placeholder) */}
          {currentView === 'settings' && (
            <div className="space-y-6">
              <div>
                <h2 className={darkMode ? 'text-dark-text' : 'text-light-text'}>
                  Settings
                </h2>
                <p className={darkMode ? 'text-dark-text-secondary' : 'text-light-text-secondary'}>
                  Configure your fraud detection system
                </p>
              </div>

              <div className={`p-6 rounded-xl border ${
                darkMode ? 'bg-dark-surface border-dark-border' : 'bg-white border-light-border'
              }`}>
                <h3 className={`mb-4 ${darkMode ? 'text-dark-text' : 'text-light-text'}`}>
                  General Settings
                </h3>
                <div className="space-y-4">
                  {[
                    { label: 'Auto-block high-risk transactions', enabled: true },
                    { label: 'Real-time email notifications', enabled: true },
                    { label: 'SMS alerts for critical fraud', enabled: false },
                    { label: 'Machine learning auto-update', enabled: true },
                    { label: 'Two-factor authentication', enabled: true },
                  ].map((setting, idx) => (
                    <div key={idx} className="flex items-center justify-between">
                      <span className={darkMode ? 'text-dark-text' : 'text-light-text'}>
                        {setting.label}
                      </span>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={setting.enabled}
                          className="sr-only peer"
                          readOnly
                        />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 dark:peer-focus:ring-primary-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-primary-600"></div>
                      </label>
                    </div>
                  ))}
                </div>
              </div>

              <div className={`p-6 rounded-xl border ${
                darkMode ? 'bg-dark-surface border-dark-border' : 'bg-white border-light-border'
              }`}>
                <h3 className={`mb-4 ${darkMode ? 'text-dark-text' : 'text-light-text'}`}>
                  API Configuration
                </h3>
                <div className="space-y-4">
                  <div>
                    <label className={`block mb-2 text-sm ${darkMode ? 'text-dark-text' : 'text-light-text'}`}>
                      API Key
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value="sk_live_••••••••••••••••••••1234"
                        readOnly
                        className={`flex-1 px-4 py-2 rounded-lg border font-mono text-sm ${
                          darkMode 
                            ? 'bg-dark-bg border-dark-border text-dark-text' 
                            : 'bg-light-bg border-light-border text-light-text'
                        }`}
                      />
                      <button className={`px-4 py-2 rounded-lg border transition ${
                        darkMode 
                          ? 'bg-dark-bg border-dark-border hover:bg-dark-surface-hover text-dark-text' 
                          : 'bg-light-bg border-light-border hover:bg-light-surface-hover text-light-text'
                      }`}>
                        Copy
                      </button>
                    </div>
                  </div>
                  <div>
                    <label className={`block mb-2 text-sm ${darkMode ? 'text-dark-text' : 'text-light-text'}`}>
                      Webhook URL
                    </label>
                    <input
                      type="text"
                      placeholder="https://your-api.com/webhook"
                      className={`w-full px-4 py-2 rounded-lg border ${
                        darkMode 
                          ? 'bg-dark-bg border-dark-border text-dark-text placeholder-dark-text-secondary' 
                          : 'bg-light-bg border-light-border text-light-text placeholder-light-text-secondary'
                      } focus:outline-none focus:ring-2 focus:ring-primary-500/20`}
                    />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
