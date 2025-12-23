import { BarChart, Bar, LineChart, Line, ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, Cell } from 'recharts';
import { TrendingUp, MapPin, Clock, CreditCard, Globe } from 'lucide-react';
import type { GeographicData, FraudTrendData } from '../../types';

interface AnalyticsViewProps {
  trendData: FraudTrendData[];
  geographicData: GeographicData[];
  darkMode: boolean;
}

export function AnalyticsView({ trendData, geographicData, darkMode }: AnalyticsViewProps) {
  // Time-based fraud analysis
  const hourlyData = Array.from({ length: 24 }, (_, i) => ({
    hour: i,
    fraudCount: Math.floor(Math.random() * 50) + 10,
  }));

  // Category-based fraud
  const categoryData = [
    { category: 'E-commerce', fraudRate: 8.2, transactions: 2400 },
    { category: 'Travel', fraudRate: 12.5, transactions: 890 },
    { category: 'Retail', fraudRate: 4.8, transactions: 3200 },
    { category: 'Food & Dining', fraudRate: 2.1, transactions: 1800 },
    { category: 'Entertainment', fraudRate: 5.6, transactions: 1200 },
    { category: 'Transportation', fraudRate: 6.9, transactions: 1500 },
  ];

  // Transaction amount vs risk score scatter
  const scatterData = Array.from({ length: 100 }, () => ({
    amount: Math.floor(Math.random() * 10000) + 100,
    riskScore: Math.floor(Math.random() * 100),
  }));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className={darkMode ? 'text-dark-text' : 'text-light-text'}>
          Analytics & Visualization
        </h2>
        <p className={darkMode ? 'text-dark-text-secondary' : 'text-light-text-secondary'}>
          Deep insights into fraud patterns and trends
        </p>
      </div>

      {/* Top Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { 
            title: 'Peak Fraud Hour', 
            value: '2-3 AM', 
            subtext: '23% of daily fraud',
            icon: Clock,
            color: 'from-purple-500 to-purple-600' 
          },
          { 
            title: 'High-Risk Region', 
            value: 'Brazil', 
            subtext: '8.3% fraud rate',
            icon: MapPin,
            color: 'from-danger-500 to-danger-600' 
          },
          { 
            title: 'Top Fraud Category', 
            value: 'Travel', 
            subtext: '12.5% fraud rate',
            icon: CreditCard,
            color: 'from-warning-500 to-warning-600' 
          },
          { 
            title: 'Countries Monitored', 
            value: '142', 
            subtext: 'Real-time tracking',
            icon: Globe,
            color: 'from-teal-500 to-teal-600' 
          },
        ].map((metric, idx) => {
          const Icon = metric.icon;
          return (
            <div
              key={idx}
              className={`p-6 rounded-xl border ${
                darkMode ? 'bg-dark-surface border-dark-border' : 'bg-white border-light-border'
              }`}
            >
              <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${metric.color} flex items-center justify-center mb-4 shadow-lg`}>
                <Icon className="w-6 h-6 text-white" />
              </div>
              <p className={`text-sm mb-1 ${darkMode ? 'text-dark-text-secondary' : 'text-light-text-secondary'}`}>
                {metric.title}
              </p>
              <p className={`text-2xl mb-1 ${darkMode ? 'text-dark-text' : 'text-light-text'}`}>
                {metric.value}
              </p>
              <p className={`text-sm ${darkMode ? 'text-dark-text-secondary' : 'text-light-text-secondary'}`}>
                {metric.subtext}
              </p>
            </div>
          );
        })}
      </div>

      {/* Fraud by Category */}
      <div className={`p-6 rounded-xl border ${
        darkMode ? 'bg-dark-surface border-dark-border' : 'bg-white border-light-border'
      }`}>
        <h3 className={`mb-6 ${darkMode ? 'text-dark-text' : 'text-light-text'}`}>
          Fraud Rate by Category
        </h3>
        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={categoryData}>
            <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? '#374151' : '#e2e8f0'} />
            <XAxis 
              dataKey="category" 
              stroke={darkMode ? '#9ca3af' : '#64748b'}
              tick={{ fill: darkMode ? '#9ca3af' : '#64748b' }}
            />
            <YAxis 
              stroke={darkMode ? '#9ca3af' : '#64748b'}
              tick={{ fill: darkMode ? '#9ca3af' : '#64748b' }}
              label={{ value: 'Fraud Rate (%)', angle: -90, position: 'insideLeft', fill: darkMode ? '#9ca3af' : '#64748b' }}
            />
            <Tooltip 
              contentStyle={{
                backgroundColor: darkMode ? '#1f2937' : '#ffffff',
                border: `1px solid ${darkMode ? '#374151' : '#e2e8f0'}`,
                borderRadius: '8px',
                color: darkMode ? '#f9fafb' : '#0f172a',
              }}
            />
            <Bar dataKey="fraudRate" radius={[8, 8, 0, 0]}>
              {categoryData.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={entry.fraudRate > 10 ? '#ef4444' : entry.fraudRate > 5 ? '#f59e0b' : '#22c55e'}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Hourly Fraud Pattern */}
      <div className={`p-6 rounded-xl border ${
        darkMode ? 'bg-dark-surface border-dark-border' : 'bg-white border-light-border'
      }`}>
        <h3 className={`mb-6 ${darkMode ? 'text-dark-text' : 'text-light-text'}`}>
          24-Hour Fraud Pattern Analysis
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={hourlyData}>
            <defs>
              <linearGradient id="hourlyGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? '#374151' : '#e2e8f0'} />
            <XAxis 
              dataKey="hour" 
              stroke={darkMode ? '#9ca3af' : '#64748b'}
              tick={{ fill: darkMode ? '#9ca3af' : '#64748b' }}
              label={{ value: 'Hour of Day', position: 'insideBottom', offset: -5, fill: darkMode ? '#9ca3af' : '#64748b' }}
            />
            <YAxis 
              stroke={darkMode ? '#9ca3af' : '#64748b'}
              tick={{ fill: darkMode ? '#9ca3af' : '#64748b' }}
              label={{ value: 'Fraud Count', angle: -90, position: 'insideLeft', fill: darkMode ? '#9ca3af' : '#64748b' }}
            />
            <Tooltip 
              contentStyle={{
                backgroundColor: darkMode ? '#1f2937' : '#ffffff',
                border: `1px solid ${darkMode ? '#374151' : '#e2e8f0'}`,
                borderRadius: '8px',
              }}
            />
            <Line 
              type="monotone" 
              dataKey="fraudCount" 
              stroke="#8b5cf6" 
              strokeWidth={3}
              fill="url(#hourlyGradient)"
              dot={{ fill: '#8b5cf6', r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Geographic Heatmap */}
      <div className={`p-6 rounded-xl border ${
        darkMode ? 'bg-dark-surface border-dark-border' : 'bg-white border-light-border'
      }`}>
        <h3 className={`mb-6 ${darkMode ? 'text-dark-text' : 'text-light-text'}`}>
          Geographic Fraud Distribution
        </h3>
        <div className="space-y-3">
          {geographicData
            .sort((a, b) => b.fraudRate - a.fraudRate)
            .map((country, idx) => (
              <div key={idx} className={`p-4 rounded-lg ${darkMode ? 'bg-dark-bg' : 'bg-light-bg'}`}>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <MapPin className={`w-5 h-5 ${
                      country.fraudRate > 7 ? 'text-danger-500' : 
                      country.fraudRate > 5 ? 'text-warning-500' : 
                      'text-success-500'
                    }`} />
                    <span className={darkMode ? 'text-dark-text' : 'text-light-text'}>
                      {country.country}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className={`text-sm ${
                      country.fraudRate > 7 ? 'text-danger-500' : 
                      country.fraudRate > 5 ? 'text-warning-500' : 
                      'text-success-500'
                    }`}>
                      {country.fraudRate.toFixed(1)}% fraud rate
                    </span>
                    <p className={`text-xs ${darkMode ? 'text-dark-text-secondary' : 'text-light-text-secondary'}`}>
                      {country.fraudCount} / {country.totalTransactions} transactions
                    </p>
                  </div>
                </div>
                <div className={`h-2 rounded-full ${darkMode ? 'bg-dark-surface' : 'bg-white'}`}>
                  <div 
                    className={`h-2 rounded-full ${
                      country.fraudRate > 7 ? 'bg-danger-500' : 
                      country.fraudRate > 5 ? 'bg-warning-500' : 
                      'bg-success-500'
                    }`}
                    style={{ width: `${Math.min(country.fraudRate * 10, 100)}%` }}
                  />
                </div>
              </div>
            ))}
        </div>
      </div>

      {/* Amount vs Risk Score Scatter */}
      <div className={`p-6 rounded-xl border ${
        darkMode ? 'bg-dark-surface border-dark-border' : 'bg-white border-light-border'
      }`}>
        <h3 className={`mb-6 ${darkMode ? 'text-dark-text' : 'text-light-text'}`}>
          Transaction Amount vs Risk Score Correlation
        </h3>
        <ResponsiveContainer width="100%" height={350}>
          <ScatterChart>
            <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? '#374151' : '#e2e8f0'} />
            <XAxis 
              type="number"
              dataKey="amount" 
              name="Amount"
              stroke={darkMode ? '#9ca3af' : '#64748b'}
              tick={{ fill: darkMode ? '#9ca3af' : '#64748b' }}
              label={{ value: 'Transaction Amount ($)', position: 'insideBottom', offset: -5, fill: darkMode ? '#9ca3af' : '#64748b' }}
            />
            <YAxis 
              type="number"
              dataKey="riskScore" 
              name="Risk Score"
              stroke={darkMode ? '#9ca3af' : '#64748b'}
              tick={{ fill: darkMode ? '#9ca3af' : '#64748b' }}
              label={{ value: 'Risk Score', angle: -90, position: 'insideLeft', fill: darkMode ? '#9ca3af' : '#64748b' }}
            />
            <Tooltip 
              cursor={{ strokeDasharray: '3 3' }}
              contentStyle={{
                backgroundColor: darkMode ? '#1f2937' : '#ffffff',
                border: `1px solid ${darkMode ? '#374151' : '#e2e8f0'}`,
                borderRadius: '8px',
              }}
            />
            <Scatter 
              name="Transactions" 
              data={scatterData} 
              fill="#3b82f6"
              fillOpacity={0.6}
            />
          </ScatterChart>
        </ResponsiveContainer>
      </div>

      {/* Anomaly Detection Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { 
            title: 'Location Anomalies', 
            count: 45, 
            description: 'Transactions from unusual locations',
            color: 'danger' 
          },
          { 
            title: 'Time Anomalies', 
            count: 32, 
            description: 'Transactions at unusual hours',
            color: 'warning' 
          },
          { 
            title: 'Amount Anomalies', 
            count: 28, 
            description: 'Unusual transaction amounts',
            color: 'purple' 
          },
        ].map((anomaly, idx) => (
          <div
            key={idx}
            className={`p-6 rounded-xl border ${
              darkMode ? 'bg-dark-surface border-dark-border' : 'bg-white border-light-border'
            }`}
          >
            <div className={`inline-flex items-center justify-center w-12 h-12 rounded-lg bg-${anomaly.color}-500/10 border border-${anomaly.color}-500/30 mb-4`}>
              <TrendingUp className={`w-6 h-6 text-${anomaly.color}-500`} />
            </div>
            <h4 className={darkMode ? 'text-dark-text' : 'text-light-text'}>
              {anomaly.title}
            </h4>
            <p className={`text-3xl my-2 text-${anomaly.color}-500`}>
              {anomaly.count}
            </p>
            <p className={`text-sm ${darkMode ? 'text-dark-text-secondary' : 'text-light-text-secondary'}`}>
              {anomaly.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
