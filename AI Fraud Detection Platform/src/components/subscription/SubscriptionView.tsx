import { Check, Zap, Building2, Crown, TrendingUp, Users, Database, Headphones, Shield } from 'lucide-react';

interface SubscriptionViewProps {
  darkMode: boolean;
}

export function SubscriptionView({ darkMode }: SubscriptionViewProps) {
  const plans = [
    {
      id: 'starter',
      name: 'Starter',
      price: 299,
      period: 'month',
      icon: Zap,
      color: 'primary',
      gradient: 'from-primary-500 to-primary-600',
      description: 'Perfect for small businesses getting started with fraud detection',
      features: [
        '10,000 transactions/month',
        'Up to 5 team members',
        'Basic fraud detection',
        '50,000 API calls',
        'Email support',
        '7-day data retention',
        'Basic analytics',
      ],
      highlighted: false,
    },
    {
      id: 'professional',
      name: 'Professional',
      price: 799,
      period: 'month',
      icon: Building2,
      color: 'purple',
      gradient: 'from-purple-500 to-purple-600',
      description: 'Advanced features for growing businesses',
      features: [
        '100,000 transactions/month',
        'Up to 20 team members',
        'Advanced ML models',
        '500,000 API calls',
        'Priority support',
        '30-day data retention',
        'Advanced analytics',
        'Custom rules engine',
        'Webhook integrations',
      ],
      highlighted: true,
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      price: 2499,
      period: 'month',
      icon: Crown,
      color: 'teal',
      gradient: 'from-teal-500 to-teal-600',
      description: 'Custom solutions for large-scale operations',
      features: [
        'Unlimited transactions',
        'Unlimited team members',
        'Custom ML model training',
        'Unlimited API calls',
        '24/7 dedicated support',
        'Unlimited data retention',
        'Enterprise analytics',
        'Custom integrations',
        'Dedicated account manager',
        'SLA guarantee',
        'On-premise deployment option',
      ],
      highlighted: false,
    },
  ];

  const currentPlan = 'professional'; // Mock current plan

  const usageStats = [
    { label: 'Transactions Used', value: 45230, limit: 100000, icon: TrendingUp },
    { label: 'Team Members', value: 12, limit: 20, icon: Users },
    { label: 'API Calls', value: 234500, limit: 500000, icon: Database },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className={darkMode ? 'text-dark-text' : 'text-light-text'}>
          Subscription & Billing
        </h2>
        <p className={darkMode ? 'text-dark-text-secondary' : 'text-light-text-secondary'}>
          Choose the perfect plan for your business needs
        </p>
      </div>

      {/* Current Usage */}
      <div className={`p-6 rounded-xl border ${
        darkMode ? 'bg-dark-surface border-dark-border' : 'bg-white border-light-border'
      }`}>
        <h3 className={`mb-6 ${darkMode ? 'text-dark-text' : 'text-light-text'}`}>
          Current Usage - Professional Plan
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {usageStats.map((stat, idx) => {
            const Icon = stat.icon;
            const percentage = (stat.value / stat.limit) * 100;
            const isNearLimit = percentage > 80;
            
            return (
              <div key={idx}>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Icon className={`w-5 h-5 ${darkMode ? 'text-dark-text-secondary' : 'text-light-text-secondary'}`} />
                    <span className={`text-sm ${darkMode ? 'text-dark-text-secondary' : 'text-light-text-secondary'}`}>
                      {stat.label}
                    </span>
                  </div>
                  <span className={`text-sm ${isNearLimit ? 'text-warning-500' : darkMode ? 'text-dark-text' : 'text-light-text'}`}>
                    {percentage.toFixed(0)}%
                  </span>
                </div>
                <div className={`h-3 rounded-full mb-2 ${darkMode ? 'bg-dark-bg' : 'bg-light-bg'}`}>
                  <div 
                    className={`h-3 rounded-full transition-all ${
                      isNearLimit ? 'bg-warning-500' : 'bg-gradient-to-r from-primary-500 to-purple-600'
                    }`}
                    style={{ width: `${Math.min(percentage, 100)}%` }}
                  />
                </div>
                <p className={`text-sm ${darkMode ? 'text-dark-text-secondary' : 'text-light-text-secondary'}`}>
                  {stat.value.toLocaleString()} / {stat.limit.toLocaleString()}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Pricing Plans */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {plans.map((plan) => {
          const Icon = plan.icon;
          const isCurrent = plan.id === currentPlan;
          
          return (
            <div
              key={plan.id}
              className={`p-6 rounded-xl border transition ${
                plan.highlighted
                  ? `ring-2 ring-${plan.color}-500 ${darkMode ? 'bg-dark-surface border-dark-border' : 'bg-white border-light-border'}`
                  : darkMode ? 'bg-dark-surface border-dark-border' : 'bg-white border-light-border'
              } ${plan.highlighted ? 'transform scale-105' : ''}`}
            >
              {/* Plan Header */}
              <div className="mb-6">
                {plan.highlighted && (
                  <span className={`inline-block mb-4 px-3 py-1 rounded-full text-xs bg-${plan.color}-500/10 text-${plan.color}-600 border border-${plan.color}-500/30`}>
                    Most Popular
                  </span>
                )}
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${plan.gradient} flex items-center justify-center mb-4 shadow-lg`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h4 className={darkMode ? 'text-dark-text' : 'text-light-text'}>
                  {plan.name}
                </h4>
                <p className={`text-sm mt-2 ${darkMode ? 'text-dark-text-secondary' : 'text-light-text-secondary'}`}>
                  {plan.description}
                </p>
              </div>

              {/* Price */}
              <div className="mb-6">
                <div className="flex items-baseline gap-2">
                  <span className={`text-4xl ${darkMode ? 'text-dark-text' : 'text-light-text'}`}>
                    ${plan.price}
                  </span>
                  <span className={darkMode ? 'text-dark-text-secondary' : 'text-light-text-secondary'}>
                    /{plan.period}
                  </span>
                </div>
              </div>

              {/* Features */}
              <ul className="space-y-3 mb-6">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <Check className={`w-5 h-5 flex-shrink-0 mt-0.5 text-${plan.color}-500`} />
                    <span className={`text-sm ${darkMode ? 'text-dark-text-secondary' : 'text-light-text-secondary'}`}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              {isCurrent ? (
                <button 
                  disabled
                  className={`w-full py-3 px-4 rounded-lg border ${
                    darkMode 
                      ? 'bg-success-500/10 border-success-500/30 text-success-500' 
                      : 'bg-success-50 border-success-200 text-success-600'
                  } cursor-not-allowed`}
                >
                  Current Plan
                </button>
              ) : (
                <button className={`w-full py-3 px-4 rounded-lg transition ${
                  plan.highlighted
                    ? `bg-gradient-to-r ${plan.gradient} text-white hover:opacity-90 shadow-lg shadow-${plan.color}-500/30`
                    : darkMode
                    ? 'bg-dark-bg border border-dark-border hover:bg-dark-surface-hover text-dark-text'
                    : 'bg-light-bg border border-light-border hover:bg-light-surface-hover text-light-text'
                }`}>
                  {plan.id === 'enterprise' ? 'Contact Sales' : 'Upgrade Now'}
                </button>
              )}
            </div>
          );
        })}
      </div>

      {/* Additional Features */}
      <div className={`p-6 rounded-xl border ${
        darkMode ? 'bg-dark-surface border-dark-border' : 'bg-white border-light-border'
      }`}>
        <h3 className={`mb-6 ${darkMode ? 'text-dark-text' : 'text-light-text'}`}>
          All Plans Include
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: Shield, title: '99.9% Uptime SLA', description: 'Enterprise-grade reliability' },
            { icon: Database, title: 'Data Encryption', description: '256-bit AES encryption at rest' },
            { icon: Zap, title: 'Real-time Processing', description: 'Sub-100ms detection latency' },
            { icon: Headphones, title: 'Expert Support', description: 'Dedicated fraud specialists' },
          ].map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <div key={idx} className={`p-4 rounded-lg ${darkMode ? 'bg-dark-bg' : 'bg-light-bg'}`}>
                <Icon className={`w-8 h-8 mb-3 ${darkMode ? 'text-primary-400' : 'text-primary-600'}`} />
                <h5 className={darkMode ? 'text-dark-text' : 'text-light-text'}>
                  {feature.title}
                </h5>
                <p className={`text-sm mt-1 ${darkMode ? 'text-dark-text-secondary' : 'text-light-text-secondary'}`}>
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Billing Information */}
      <div className={`p-6 rounded-xl border ${
        darkMode ? 'bg-dark-surface border-dark-border' : 'bg-white border-light-border'
      }`}>
        <div className="flex items-start justify-between mb-6">
          <div>
            <h3 className={darkMode ? 'text-dark-text' : 'text-light-text'}>
              Billing Information
            </h3>
            <p className={`text-sm mt-1 ${darkMode ? 'text-dark-text-secondary' : 'text-light-text-secondary'}`}>
              Next billing date: January 23, 2025
            </p>
          </div>
          <button className={`px-4 py-2 rounded-lg border transition ${
            darkMode 
              ? 'bg-dark-bg border-dark-border hover:bg-dark-surface-hover text-dark-text' 
              : 'bg-light-bg border-light-border hover:bg-light-surface-hover text-light-text'
          }`}>
            Update Payment Method
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className={`p-4 rounded-lg ${darkMode ? 'bg-dark-bg' : 'bg-light-bg'}`}>
            <p className={`text-sm mb-2 ${darkMode ? 'text-dark-text-secondary' : 'text-light-text-secondary'}`}>
              Payment Method
            </p>
            <div className="flex items-center gap-3">
              <div className="w-12 h-8 bg-gradient-to-r from-primary-500 to-purple-600 rounded flex items-center justify-center">
                <span className="text-white text-xs">VISA</span>
              </div>
              <div>
                <p className={darkMode ? 'text-dark-text' : 'text-light-text'}>
                  •••• •••• •••• 4242
                </p>
                <p className={`text-xs ${darkMode ? 'text-dark-text-secondary' : 'text-light-text-secondary'}`}>
                  Expires 12/2025
                </p>
              </div>
            </div>
          </div>

          <div className={`p-4 rounded-lg ${darkMode ? 'bg-dark-bg' : 'bg-light-bg'}`}>
            <p className={`text-sm mb-2 ${darkMode ? 'text-dark-text-secondary' : 'text-light-text-secondary'}`}>
              Billing Address
            </p>
            <p className={darkMode ? 'text-dark-text' : 'text-light-text'}>
              123 Enterprise Street
            </p>
            <p className={darkMode ? 'text-dark-text' : 'text-light-text'}>
              San Francisco, CA 94105
            </p>
          </div>
        </div>
      </div>

      {/* Invoice History */}
      <div className={`p-6 rounded-xl border ${
        darkMode ? 'bg-dark-surface border-dark-border' : 'bg-white border-light-border'
      }`}>
        <h3 className={`mb-4 ${darkMode ? 'text-dark-text' : 'text-light-text'}`}>
          Invoice History
        </h3>
        <div className="space-y-3">
          {[
            { date: 'Dec 23, 2024', amount: 799, status: 'Paid', invoice: 'INV-2024-12' },
            { date: 'Nov 23, 2024', amount: 799, status: 'Paid', invoice: 'INV-2024-11' },
            { date: 'Oct 23, 2024', amount: 799, status: 'Paid', invoice: 'INV-2024-10' },
          ].map((invoice, idx) => (
            <div 
              key={idx}
              className={`flex items-center justify-between p-4 rounded-lg ${
                darkMode ? 'bg-dark-bg' : 'bg-light-bg'
              }`}
            >
              <div>
                <p className={darkMode ? 'text-dark-text' : 'text-light-text'}>
                  {invoice.invoice}
                </p>
                <p className={`text-sm ${darkMode ? 'text-dark-text-secondary' : 'text-light-text-secondary'}`}>
                  {invoice.date}
                </p>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <p className={darkMode ? 'text-dark-text' : 'text-light-text'}>
                    ${invoice.amount}
                  </p>
                  <span className="text-xs text-success-600">
                    {invoice.status}
                  </span>
                </div>
                <button className={`px-3 py-1 rounded text-sm transition ${
                  darkMode 
                    ? 'bg-dark-surface hover:bg-dark-surface-hover text-dark-text' 
                    : 'bg-white hover:bg-light-surface-hover text-light-text'
                }`}>
                  Download
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}