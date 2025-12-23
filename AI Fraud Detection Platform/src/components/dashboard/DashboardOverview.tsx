import { TrendingUp, TrendingDown, DollarSign, Shield, Activity, AlertTriangle } from 'lucide-react';
import { LineChart, Line, AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import type { DashboardStats, FraudTrendData, MLModelMetrics } from '../../types';

interface DashboardOverviewProps {
  stats: DashboardStats;
  trendData: FraudTrendData[];
  mlMetrics: MLModelMetrics;
  darkMode: boolean;
}

export function DashboardOverview({ stats, trendData, mlMetrics, darkMode }: DashboardOverviewProps) {
  const statCards = [
    {
      title: 'Total Transactions',
      value: stats.totalTransactions.toLocaleString(),
      change: stats.transactionsTrend,
      icon: Activity,
      color: 'primary',
      gradient: 'from-primary-500 to-primary-600',
    },
    {
      title: 'Fraud Detected',
      value: stats.fraudDetected.toLocaleString(),
      change: stats.fraudTrend,
      icon: AlertTriangle,
      color: 'danger',
      gradient: 'from-danger-500 to-danger-600',
    },
    {
      title: 'Prevented Loss',
      value: `$${(stats.preventedLoss / 1000).toFixed(1)}K`,
      change: stats.lossTrend,
      icon: DollarSign,
      color: 'success',
      gradient: 'from-success-500 to-success-600',
    },
    {
      title: 'Avg Risk Score',
      value: stats.averageRiskScore.toString(),
      change: -5.2,
      icon: Shield,
      color: 'teal',
      gradient: 'from-teal-500 to-teal-600',
    },
  ];

  // Risk Score Distribution
  const riskDistribution = [
    { name: 'Low (0-30)', value: 68, color: '#22c55e' },
    { name: 'Medium (31-60)', value: 22, color: '#f59e0b' },
    { name: 'High (61-80)', value: 7, color: '#f97316' },
    { name: 'Critical (81-100)', value: 3, color: '#ef4444' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className={darkMode ? 'text-dark-text' : 'text-light-text'}>
          Dashboard Overview
        </h2>
        <p className={darkMode ? 'text-dark-text-secondary' : 'text-light-text-secondary'}>
          Real-time fraud detection analytics and system performance
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, idx) => {
          const Icon = stat.icon;
          const isPositive = stat.change > 0;
          
          return (
            <div
              key={idx}
              className={`p-6 rounded-xl border ${
                darkMode 
                  ? 'bg-dark-surface border-dark-border' 
                  : 'bg-white border-light-border'
              } hover:shadow-lg transition`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${stat.gradient} flex items-center justify-center shadow-lg`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div className={`flex items-center gap-1 text-sm ${
                  isPositive ? 'text-success-500' : 'text-danger-500'
                }`}>
                  {isPositive ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                  {Math.abs(stat.change).toFixed(1)}%
                </div>
              </div>
              <div>
                <p className={`text-sm mb-1 ${darkMode ? 'text-dark-text-secondary' : 'text-light-text-secondary'}`}>
                  {stat.title}
                </p>
                <p className={`text-3xl ${darkMode ? 'text-dark-text' : 'text-light-text'}`}>
                  {stat.value}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Fraud Trend Chart */}
        <div className={`p-6 rounded-xl border ${
          darkMode ? 'bg-dark-surface border-dark-border' : 'bg-white border-light-border'
        }`}>
          <h3 className={`mb-4 ${darkMode ? 'text-dark-text' : 'text-light-text'}`}>
            Fraud Detection Trend (30 Days)
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={trendData}>
              <defs>
                <linearGradient id="fraudGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="legitGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#22c55e" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? '#374151' : '#e2e8f0'} />
              <XAxis 
                dataKey="date" 
                stroke={darkMode ? '#9ca3af' : '#64748b'}
                tick={{ fill: darkMode ? '#9ca3af' : '#64748b' }}
              />
              <YAxis 
                stroke={darkMode ? '#9ca3af' : '#64748b'}
                tick={{ fill: darkMode ? '#9ca3af' : '#64748b' }}
              />
              <Tooltip 
                contentStyle={{
                  backgroundColor: darkMode ? '#1f2937' : '#ffffff',
                  border: `1px solid ${darkMode ? '#374151' : '#e2e8f0'}`,
                  borderRadius: '8px',
                  color: darkMode ? '#f9fafb' : '#0f172a',
                }}
              />
              <Legend />
              <Area 
                type="monotone" 
                dataKey="fraudulent" 
                stroke="#ef4444" 
                fill="url(#fraudGradient)" 
                name="Fraudulent"
              />
              <Area 
                type="monotone" 
                dataKey="legitimate" 
                stroke="#22c55e" 
                fill="url(#legitGradient)" 
                name="Legitimate"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Risk Distribution */}
        <div className={`p-6 rounded-xl border ${
          darkMode ? 'bg-dark-surface border-dark-border' : 'bg-white border-light-border'
        }`}>
          <h3 className={`mb-4 ${darkMode ? 'text-dark-text' : 'text-light-text'}`}>
            Risk Score Distribution
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={riskDistribution}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {riskDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{
                  backgroundColor: darkMode ? '#1f2937' : '#ffffff',
                  border: `1px solid ${darkMode ? '#374151' : '#e2e8f0'}`,
                  borderRadius: '8px',
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* ML Model Performance */}
      <div className={`p-6 rounded-xl border ${
        darkMode ? 'bg-dark-surface border-dark-border' : 'bg-white border-light-border'
      }`}>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className={darkMode ? 'text-dark-text' : 'text-light-text'}>
              ML Model Performance
            </h3>
            <p className={`text-sm ${darkMode ? 'text-dark-text-secondary' : 'text-light-text-secondary'}`}>
              Last updated: {new Date(mlMetrics.lastUpdated).toLocaleString()}
            </p>
          </div>
          <div className="px-4 py-2 rounded-lg bg-success-500/10 border border-success-500/30">
            <span className="text-success-600">Model Active</span>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
          {[
            { label: 'Accuracy', value: (mlMetrics.accuracy * 100).toFixed(2) },
            { label: 'Precision', value: (mlMetrics.precision * 100).toFixed(2) },
            { label: 'Recall', value: (mlMetrics.recall * 100).toFixed(2) },
            { label: 'F1 Score', value: (mlMetrics.f1Score * 100).toFixed(2) },
            { label: 'AUC', value: (mlMetrics.auc * 100).toFixed(2) },
          ].map((metric, idx) => (
            <div key={idx} className="text-center">
              <p className={`text-sm mb-2 ${darkMode ? 'text-dark-text-secondary' : 'text-light-text-secondary'}`}>
                {metric.label}
              </p>
              <p className={`text-2xl ${darkMode ? 'text-dark-text' : 'text-light-text'}`}>
                {metric.value}%
              </p>
              <div className="mt-2 w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-primary-500 to-purple-600 h-2 rounded-full transition-all"
                  style={{ width: `${metric.value}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Real-time Activity Feed */}
      <div className={`p-6 rounded-xl border ${
        darkMode ? 'bg-dark-surface border-dark-border' : 'bg-white border-light-border'
      }`}>
        <h3 className={`mb-4 ${darkMode ? 'text-dark-text' : 'text-light-text'}`}>
          Recent Activity
        </h3>
        <div className="space-y-4">
          {[
            { type: 'fraud', message: 'High-risk transaction blocked', time: '2 min ago', severity: 'critical' },
            { type: 'success', message: '1,247 transactions processed successfully', time: '5 min ago', severity: 'low' },
            { type: 'warning', message: 'Anomaly detected in user behavior', time: '12 min ago', severity: 'medium' },
            { type: 'info', message: 'Model retrained with new data', time: '1 hour ago', severity: 'low' },
          ].map((activity, idx) => (
            <div key={idx} className={`flex items-center gap-4 p-4 rounded-lg ${
              darkMode ? 'bg-dark-bg/50' : 'bg-light-bg'
            }`}>
              <div className={`w-2 h-2 rounded-full ${
                activity.severity === 'critical' ? 'bg-danger-500' :
                activity.severity === 'medium' ? 'bg-warning-500' :
                activity.severity === 'low' ? 'bg-success-500' : 'bg-primary-500'
              }`} />
              <div className="flex-1">
                <p className={darkMode ? 'text-dark-text' : 'text-light-text'}>
                  {activity.message}
                </p>
              </div>
              <span className={`text-sm ${darkMode ? 'text-dark-text-secondary' : 'text-light-text-secondary'}`}>
                {activity.time}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
