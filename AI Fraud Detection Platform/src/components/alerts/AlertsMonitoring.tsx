import { useState } from 'react';
import { Bell, AlertTriangle, CheckCircle, XCircle, Clock, Filter, Search, Mail, MessageSquare, Webhook } from 'lucide-react';
import type { Alert } from '../../types';

interface AlertsMonitoringProps {
  alerts: Alert[];
  darkMode: boolean;
}

export function AlertsMonitoring({ alerts, darkMode }: AlertsMonitoringProps) {
  const [filterSeverity, setFilterSeverity] = useState<'all' | 'low' | 'medium' | 'high' | 'critical'>('all');
  const [filterRead, setFilterRead] = useState<'all' | 'read' | 'unread'>('all');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredAlerts = alerts.filter(alert => {
    const matchesSeverity = filterSeverity === 'all' || alert.severity === filterSeverity;
    const matchesRead = filterRead === 'all' || 
      (filterRead === 'read' && alert.read) || 
      (filterRead === 'unread' && !alert.read);
    const matchesSearch = alert.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      alert.message.toLowerCase().includes(searchTerm.toLowerCase());
    
    return matchesSeverity && matchesRead && matchesSearch;
  });

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'danger';
      case 'high': return 'danger';
      case 'medium': return 'warning';
      default: return 'primary';
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'critical': return XCircle;
      case 'high': return AlertTriangle;
      case 'medium': return Clock;
      default: return Bell;
    }
  };

  const unreadCount = alerts.filter(a => !a.read).length;
  const criticalCount = alerts.filter(a => a.severity === 'critical').length;
  const highCount = alerts.filter(a => a.severity === 'high').length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className={darkMode ? 'text-dark-text' : 'text-light-text'}>
          Alerts & Monitoring
        </h2>
        <p className={darkMode ? 'text-dark-text-secondary' : 'text-light-text-secondary'}>
          Real-time fraud alerts and notification management
        </p>
      </div>

      {/* Alert Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { title: 'Total Alerts', value: alerts.length, icon: Bell, color: 'primary' },
          { title: 'Unread', value: unreadCount, icon: AlertTriangle, color: 'warning' },
          { title: 'Critical', value: criticalCount, icon: XCircle, color: 'danger' },
          { title: 'High Priority', value: highCount, icon: AlertTriangle, color: 'danger' },
        ].map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div
              key={idx}
              className={`p-6 rounded-xl border ${
                darkMode ? 'bg-dark-surface border-dark-border' : 'bg-white border-light-border'
              }`}
            >
              <div className="flex items-start justify-between">
                <div className={`w-12 h-12 rounded-lg bg-${stat.color}-500/10 border border-${stat.color}-500/30 flex items-center justify-center`}>
                  <Icon className={`w-6 h-6 text-${stat.color}-500`} />
                </div>
              </div>
              <p className={`text-sm mt-4 ${darkMode ? 'text-dark-text-secondary' : 'text-light-text-secondary'}`}>
                {stat.title}
              </p>
              <p className={`text-3xl mt-1 ${darkMode ? 'text-dark-text' : 'text-light-text'}`}>
                {stat.value}
              </p>
            </div>
          );
        })}
      </div>

      {/* Notification Channels */}
      <div className={`p-6 rounded-xl border ${
        darkMode ? 'bg-dark-surface border-dark-border' : 'bg-white border-light-border'
      }`}>
        <h3 className={`mb-4 ${darkMode ? 'text-dark-text' : 'text-light-text'}`}>
          Notification Channels
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { name: 'Email Notifications', icon: Mail, status: 'active', count: 234 },
            { name: 'SMS Alerts', icon: MessageSquare, status: 'active', count: 89 },
            { name: 'Webhook Integration', icon: Webhook, status: 'active', count: 456 },
          ].map((channel, idx) => {
            const Icon = channel.icon;
            return (
              <div
                key={idx}
                className={`p-4 rounded-lg border ${
                  darkMode ? 'bg-dark-bg border-dark-border' : 'bg-light-bg border-light-border'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-lg bg-gradient-to-br from-primary-500 to-purple-600 flex items-center justify-center`}>
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className={darkMode ? 'text-dark-text' : 'text-light-text'}>
                        {channel.name}
                      </p>
                      <p className={`text-xs ${darkMode ? 'text-dark-text-secondary' : 'text-light-text-secondary'}`}>
                        {channel.count} sent today
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-success-500 rounded-full animate-pulse" />
                    <span className="text-xs text-success-500">{channel.status}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Filters */}
      <div className={`p-6 rounded-xl border ${
        darkMode ? 'bg-dark-surface border-dark-border' : 'bg-white border-light-border'
      }`}>
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className={`absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 ${
              darkMode ? 'text-dark-text-secondary' : 'text-light-text-secondary'
            }`} />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search alerts..."
              className={`w-full pl-10 pr-4 py-2 rounded-lg border ${
                darkMode 
                  ? 'bg-dark-bg border-dark-border text-dark-text placeholder-dark-text-secondary' 
                  : 'bg-light-bg border-light-border text-light-text placeholder-light-text-secondary'
              } focus:outline-none focus:ring-2 focus:ring-primary-500/20`}
            />
          </div>

          {/* Severity Filter */}
          <select
            value={filterSeverity}
            onChange={(e) => setFilterSeverity(e.target.value as any)}
            className={`px-4 py-2 rounded-lg border ${
              darkMode 
                ? 'bg-dark-bg border-dark-border text-dark-text' 
                : 'bg-light-bg border-light-border text-light-text'
            } focus:outline-none focus:ring-2 focus:ring-primary-500/20`}
          >
            <option value="all">All Severities</option>
            <option value="critical">Critical</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>

          {/* Read Filter */}
          <select
            value={filterRead}
            onChange={(e) => setFilterRead(e.target.value as any)}
            className={`px-4 py-2 rounded-lg border ${
              darkMode 
                ? 'bg-dark-bg border-dark-border text-dark-text' 
                : 'bg-light-bg border-light-border text-light-text'
            } focus:outline-none focus:ring-2 focus:ring-primary-500/20`}
          >
            <option value="all">All Alerts</option>
            <option value="unread">Unread</option>
            <option value="read">Read</option>
          </select>
        </div>
      </div>

      {/* Alerts List */}
      <div className="space-y-3">
        {filteredAlerts.length === 0 ? (
          <div className={`p-12 rounded-xl border text-center ${
            darkMode ? 'bg-dark-surface border-dark-border' : 'bg-white border-light-border'
          }`}>
            <Bell className={`w-12 h-12 mx-auto mb-4 ${
              darkMode ? 'text-dark-text-secondary' : 'text-light-text-secondary'
            }`} />
            <p className={darkMode ? 'text-dark-text' : 'text-light-text'}>
              No alerts found
            </p>
            <p className={`text-sm mt-2 ${darkMode ? 'text-dark-text-secondary' : 'text-light-text-secondary'}`}>
              Try adjusting your filters
            </p>
          </div>
        ) : (
          filteredAlerts.map((alert) => {
            const SeverityIcon = getSeverityIcon(alert.severity);
            const severityColor = getSeverityColor(alert.severity);
            
            return (
              <div
                key={alert.id}
                className={`p-6 rounded-xl border transition ${
                  darkMode 
                    ? `bg-dark-surface border-dark-border ${!alert.read ? 'border-primary-500/50' : ''}` 
                    : `bg-white border-light-border ${!alert.read ? 'border-primary-500/50' : ''}`
                } hover:shadow-md`}
              >
                <div className="flex gap-4">
                  {/* Icon */}
                  <div className={`w-12 h-12 rounded-lg bg-${severityColor}-500/10 border border-${severityColor}-500/30 flex items-center justify-center flex-shrink-0`}>
                    <SeverityIcon className={`w-6 h-6 text-${severityColor}-500`} />
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <div className="flex items-center gap-3">
                        <h4 className={darkMode ? 'text-dark-text' : 'text-light-text'}>
                          {alert.title}
                        </h4>
                        {!alert.read && (
                          <span className="w-2 h-2 bg-primary-500 rounded-full" />
                        )}
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs ${
                        alert.severity === 'critical' ? 'bg-danger-500/10 text-danger-600 border border-danger-500/30' :
                        alert.severity === 'high' ? 'bg-danger-500/10 text-danger-600 border border-danger-500/30' :
                        alert.severity === 'medium' ? 'bg-warning-500/10 text-warning-600 border border-warning-500/30' :
                        'bg-primary-500/10 text-primary-600 border border-primary-500/30'
                      }`}>
                        {alert.severity.toUpperCase()}
                      </span>
                    </div>

                    <p className={`mb-3 ${darkMode ? 'text-dark-text-secondary' : 'text-light-text-secondary'}`}>
                      {alert.message}
                    </p>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4 text-sm">
                        <span className={darkMode ? 'text-dark-text-secondary' : 'text-light-text-secondary'}>
                          {new Date(alert.timestamp).toLocaleString()}
                        </span>
                        {alert.transactionId && (
                          <span className={`font-mono ${darkMode ? 'text-dark-text-secondary' : 'text-light-text-secondary'}`}>
                            TX: {alert.transactionId}
                          </span>
                        )}
                      </div>

                      {alert.actionTaken && (
                        <span className="flex items-center gap-2 text-sm text-success-600">
                          <CheckCircle className="w-4 h-4" />
                          {alert.actionTaken}
                        </span>
                      )}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-2 mt-4 pt-4 border-t border-inherit">
                      <button className={`px-4 py-2 rounded-lg text-sm transition ${
                        darkMode 
                          ? 'bg-primary-500/10 text-primary-500 hover:bg-primary-500/20' 
                          : 'bg-primary-50 text-primary-600 hover:bg-primary-100'
                      }`}>
                        View Details
                      </button>
                      {!alert.read && (
                        <button className={`px-4 py-2 rounded-lg text-sm transition ${
                          darkMode 
                            ? 'bg-dark-bg text-dark-text hover:bg-dark-surface-hover' 
                            : 'bg-light-bg text-light-text hover:bg-light-surface-hover'
                        }`}>
                          Mark as Read
                        </button>
                      )}
                      <button className={`px-4 py-2 rounded-lg text-sm transition ${
                        darkMode 
                          ? 'text-danger-400 hover:bg-danger-900/20' 
                          : 'text-danger-600 hover:bg-danger-50'
                      }`}>
                        Dismiss
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
