// Type definitions for the Fraud Detection Platform

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'analyst' | 'viewer';
  avatar?: string;
  createdAt: Date;
  lastLogin?: Date;
}

export interface Transaction {
  id: string;
  transactionId: string;
  amount: number;
  currency: string;
  timestamp: Date;
  merchantName: string;
  merchantCategory: string;
  cardType: string;
  location: string;
  country: string;
  ipAddress: string;
  deviceId: string;
  isFraud: boolean;
  riskScore: number;
  anomalyFlags: string[];
  status: 'pending' | 'approved' | 'flagged' | 'blocked';
  userId: string;
  cardNumber: string; // Last 4 digits
}

export interface Alert {
  id: string;
  type: 'fraud_detected' | 'high_risk' | 'anomaly' | 'blocked_transaction';
  severity: 'low' | 'medium' | 'high' | 'critical';
  title: string;
  message: string;
  transactionId?: string;
  timestamp: Date;
  read: boolean;
  actionTaken?: string;
}

export interface DashboardStats {
  totalTransactions: number;
  fraudDetected: number;
  preventedLoss: number;
  averageRiskScore: number;
  transactionsTrend: number; // percentage change
  fraudTrend: number;
  lossTrend: number;
}

export interface FraudTrendData {
  date: string;
  fraudulent: number;
  legitimate: number;
  total: number;
}

export interface GeographicData {
  country: string;
  fraudCount: number;
  totalTransactions: number;
  fraudRate: number;
  lat: number;
  lng: number;
}

export interface SubscriptionPlan {
  id: string;
  name: string;
  price: number;
  billingPeriod: 'monthly' | 'annual';
  features: string[];
  maxTransactions: number;
  maxUsers: number;
  apiCalls: number;
  support: 'email' | 'priority' | '24/7';
}

export interface MLModelMetrics {
  accuracy: number;
  precision: number;
  recall: number;
  f1Score: number;
  auc: number;
  lastUpdated: Date;
}
