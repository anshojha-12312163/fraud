// Mock data for demonstration purposes
import type { Transaction, Alert, FraudTrendData, GeographicData, DashboardStats, MLModelMetrics } from '../types';

// Mock ML Fraud Detection Algorithm
export function calculateFraudRisk(transaction: Partial<Transaction>): {
  isFraud: boolean;
  riskScore: number;
  anomalyFlags: string[];
} {
  const flags: string[] = [];
  let riskScore = 0;

  // Amount-based risk
  if (transaction.amount && transaction.amount > 5000) {
    riskScore += 25;
    flags.push('High transaction amount');
  }

  // Time-based anomaly (simulated)
  const hour = new Date().getHours();
  if (hour >= 0 && hour <= 5) {
    riskScore += 15;
    flags.push('Unusual transaction time');
  }

  // Location-based risk (simulated)
  const highRiskCountries = ['Unknown', 'Offshore'];
  if (transaction.country && highRiskCountries.includes(transaction.country)) {
    riskScore += 30;
    flags.push('High-risk location');
  }

  // Device/IP anomaly (simulated)
  if (Math.random() > 0.7) {
    riskScore += 20;
    flags.push('New device detected');
  }

  // Add some randomness to simulate ML model variance
  riskScore += Math.floor(Math.random() * 15);

  const isFraud = riskScore >= 60;
  
  return {
    isFraud,
    riskScore: Math.min(riskScore, 99),
    anomalyFlags: flags,
  };
}

// Generate mock transactions
export function generateMockTransactions(count: number = 50): Transaction[] {
  const merchants = [
    'Amazon', 'Netflix', 'Apple Store', 'Walmart', 'Target',
    'Uber', 'Airbnb', 'Spotify', 'Best Buy', 'Home Depot',
    'Starbucks', 'McDonald\'s', 'Shell Gas', 'Whole Foods', 'Nike'
  ];

  const categories = [
    'E-commerce', 'Streaming', 'Retail', 'Transportation', 'Travel',
    'Entertainment', 'Food & Dining', 'Fuel', 'Groceries', 'Apparel'
  ];

  const countries = [
    'United States', 'United Kingdom', 'Canada', 'Germany', 'France',
    'Australia', 'Japan', 'Singapore', 'India', 'Brazil'
  ];

  const cardTypes = ['Visa', 'Mastercard', 'Amex', 'Discover'];

  const transactions: Transaction[] = [];

  for (let i = 0; i < count; i++) {
    const amount = Math.floor(Math.random() * 10000) + 10;
    const merchantName = merchants[Math.floor(Math.random() * merchants.length)];
    const country = countries[Math.floor(Math.random() * countries.length)];
    
    const transaction: Partial<Transaction> = {
      amount,
      country,
    };

    const { isFraud, riskScore, anomalyFlags } = calculateFraudRisk(transaction);

    const timestamp = new Date();
    timestamp.setMinutes(timestamp.getMinutes() - Math.floor(Math.random() * 1440)); // Random time in last 24h

    transactions.push({
      id: `txn_${i + 1}`,
      transactionId: `TXN${String(Date.now() + i).slice(-10)}`,
      amount,
      currency: 'USD',
      timestamp,
      merchantName,
      merchantCategory: categories[Math.floor(Math.random() * categories.length)],
      cardType: cardTypes[Math.floor(Math.random() * cardTypes.length)],
      location: `${country}, ${['New York', 'London', 'Tokyo', 'Sydney'][Math.floor(Math.random() * 4)]}`,
      country,
      ipAddress: `${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`,
      deviceId: `dev_${Math.random().toString(36).substr(2, 9)}`,
      isFraud,
      riskScore,
      anomalyFlags,
      status: isFraud ? 'flagged' : (riskScore > 40 ? 'pending' : 'approved'),
      userId: `user_${Math.floor(Math.random() * 1000)}`,
      cardNumber: `****${Math.floor(Math.random() * 9000) + 1000}`,
    });
  }

  return transactions.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
}

// Generate mock alerts
export function generateMockAlerts(transactions: Transaction[]): Alert[] {
  const alerts: Alert[] = [];
  
  transactions
    .filter(t => t.isFraud || t.riskScore > 70)
    .slice(0, 20)
    .forEach((t, idx) => {
      alerts.push({
        id: `alert_${idx + 1}`,
        type: t.isFraud ? 'fraud_detected' : 'high_risk',
        severity: t.riskScore > 90 ? 'critical' : t.riskScore > 75 ? 'high' : 'medium',
        title: t.isFraud ? 'Fraudulent Transaction Detected' : 'High Risk Transaction',
        message: `Transaction ${t.transactionId} for $${t.amount.toLocaleString()} flagged with risk score ${t.riskScore}`,
        transactionId: t.id,
        timestamp: t.timestamp,
        read: Math.random() > 0.5,
        actionTaken: t.status === 'blocked' ? 'Transaction blocked automatically' : undefined,
      });
    });

  return alerts.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
}

// Generate fraud trend data
export function generateFraudTrendData(days: number = 30): FraudTrendData[] {
  const data: FraudTrendData[] = [];
  const today = new Date();

  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    
    const total = Math.floor(Math.random() * 500) + 800;
    const fraudulent = Math.floor(total * (Math.random() * 0.1 + 0.02)); // 2-12% fraud rate
    
    data.push({
      date: date.toISOString().split('T')[0],
      fraudulent,
      legitimate: total - fraudulent,
      total,
    });
  }

  return data;
}

// Generate geographic fraud data
export function generateGeographicData(): GeographicData[] {
  return [
    { country: 'United States', fraudCount: 145, totalTransactions: 3200, fraudRate: 4.5, lat: 37.0902, lng: -95.7129 },
    { country: 'United Kingdom', fraudCount: 89, totalTransactions: 1800, fraudRate: 4.9, lat: 55.3781, lng: -3.4360 },
    { country: 'Germany', fraudCount: 56, totalTransactions: 1200, fraudRate: 4.7, lat: 51.1657, lng: 10.4515 },
    { country: 'France', fraudCount: 67, totalTransactions: 1400, fraudRate: 4.8, lat: 46.2276, lng: 2.2137 },
    { country: 'Canada', fraudCount: 42, totalTransactions: 980, fraudRate: 4.3, lat: 56.1304, lng: -106.3468 },
    { country: 'Australia', fraudCount: 38, totalTransactions: 850, fraudRate: 4.5, lat: -25.2744, lng: 133.7751 },
    { country: 'Japan', fraudCount: 29, totalTransactions: 920, fraudRate: 3.2, lat: 36.2048, lng: 138.2529 },
    { country: 'India', fraudCount: 98, totalTransactions: 1600, fraudRate: 6.1, lat: 20.5937, lng: 78.9629 },
    { country: 'Brazil', fraudCount: 112, totalTransactions: 1350, fraudRate: 8.3, lat: -14.2350, lng: -51.9253 },
    { country: 'Singapore', fraudCount: 23, totalTransactions: 780, fraudRate: 2.9, lat: 1.3521, lng: 103.8198 },
  ];
}

// Calculate dashboard statistics
export function calculateDashboardStats(transactions: Transaction[]): DashboardStats {
  const fraudulent = transactions.filter(t => t.isFraud);
  const preventedLoss = fraudulent.reduce((sum, t) => sum + t.amount, 0);
  const avgRiskScore = transactions.reduce((sum, t) => sum + t.riskScore, 0) / transactions.length;

  return {
    totalTransactions: transactions.length,
    fraudDetected: fraudulent.length,
    preventedLoss,
    averageRiskScore: Math.round(avgRiskScore),
    transactionsTrend: Math.random() > 0.5 ? Math.random() * 15 : -Math.random() * 10,
    fraudTrend: Math.random() > 0.5 ? Math.random() * 20 : -Math.random() * 15,
    lossTrend: Math.random() > 0.5 ? Math.random() * 25 : -Math.random() * 20,
  };
}

// ML Model Metrics
export function getMLModelMetrics(): MLModelMetrics {
  return {
    accuracy: 0.9534,
    precision: 0.9287,
    recall: 0.9156,
    f1Score: 0.9221,
    auc: 0.9678,
    lastUpdated: new Date(Date.now() - 1000 * 60 * 60 * 3), // 3 hours ago
  };
}
