import { LayoutDashboard, Shield, BarChart3, Bell, Users, Settings, CreditCard, Moon, Sun, LogOut } from 'lucide-react';

interface SidebarProps {
  currentView: string;
  onViewChange: (view: string) => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  onLogout: () => void;
}

export function Sidebar({ currentView, onViewChange, darkMode, onToggleDarkMode, onLogout }: SidebarProps) {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'fraud-detection', label: 'Fraud Detection', icon: Shield },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'alerts', label: 'Alerts', icon: Bell },
    { id: 'users', label: 'User Management', icon: Users },
    { id: 'subscription', label: 'Subscription', icon: CreditCard },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className={`w-64 h-screen sticky top-0 flex flex-col ${
      darkMode ? 'bg-dark-surface border-dark-border' : 'bg-white border-light-border'
    } border-r`}>
      {/* Logo */}
      <div className="p-6 border-b border-inherit">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-purple-600 flex items-center justify-center shadow-lg shadow-primary-500/30">
            <Shield className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className={`text-gradient`}>
              FraudGuard
            </h3>
            <p className={`text-xs ${darkMode ? 'text-dark-text-secondary' : 'text-light-text-secondary'}`}>
              AI Platform
            </p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                isActive
                  ? 'bg-gradient-to-r from-primary-500 to-purple-600 text-white shadow-lg shadow-primary-500/30'
                  : darkMode
                  ? 'text-dark-text-secondary hover:bg-dark-surface-hover hover:text-dark-text'
                  : 'text-light-text-secondary hover:bg-light-surface-hover hover:text-light-text'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Bottom Actions */}
      <div className={`p-4 border-t space-y-2 ${
        darkMode ? 'border-dark-border' : 'border-light-border'
      }`}>
        {/* Dark Mode Toggle */}
        <button
          onClick={onToggleDarkMode}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition ${
            darkMode
              ? 'text-dark-text-secondary hover:bg-dark-surface-hover hover:text-dark-text'
              : 'text-light-text-secondary hover:bg-light-surface-hover hover:text-light-text'
          }`}
        >
          {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          <span>{darkMode ? 'Light Mode' : 'Dark Mode'}</span>
        </button>

        {/* Logout */}
        <button
          onClick={onLogout}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition ${
            darkMode
              ? 'text-danger-400 hover:bg-danger-900/20'
              : 'text-danger-600 hover:bg-danger-50'
          }`}
        >
          <LogOut className="w-5 h-5" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
}
