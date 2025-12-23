import { useState } from 'react';
import { Search, Filter, Download, RefreshCw, Eye, AlertTriangle, CheckCircle, XCircle, Shield } from 'lucide-react';
import type { Transaction } from '../../types';

interface FraudDetectionPanelProps {
  transactions: Transaction[];
  darkMode: boolean;
  onRefresh: () => void;
}

export function FraudDetectionPanel({ transactions, darkMode, onRefresh }: FraudDetectionPanelProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'fraudulent' | 'flagged' | 'approved'>('all');
  const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(null);

  const filteredTransactions = transactions.filter(t => {
    const matchesSearch = 
      t.transactionId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.merchantName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.cardNumber.includes(searchTerm);
    
    const matchesFilter = 
      filterStatus === 'all' ||
      (filterStatus === 'fraudulent' && t.isFraud) ||
      (filterStatus === 'flagged' && t.status === 'flagged') ||
      (filterStatus === 'approved' && t.status === 'approved');

    return matchesSearch && matchesFilter;
  });

  const getRiskColor = (score: number) => {
    if (score >= 80) return 'danger';
    if (score >= 60) return 'warning';
    if (score >= 40) return 'yellow';
    return 'success';
  };

  const getRiskLabel = (score: number) => {
    if (score >= 80) return 'Critical';
    if (score >= 60) return 'High';
    if (score >= 40) return 'Medium';
    return 'Low';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className={darkMode ? 'text-dark-text' : 'text-light-text'}>
            Fraud Detection Panel
          </h2>
          <p className={darkMode ? 'text-dark-text-secondary' : 'text-light-text-secondary'}>
            Live transaction monitoring and fraud classification
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={onRefresh}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg border transition ${
              darkMode 
                ? 'bg-dark-surface border-dark-border hover:bg-dark-surface-hover text-dark-text' 
                : 'bg-white border-light-border hover:bg-light-surface-hover text-light-text'
            }`}
          >
            <RefreshCw className="w-4 h-4" />
            Refresh
          </button>
          <button
            className={`flex items-center gap-2 px-4 py-2 rounded-lg border transition ${
              darkMode 
                ? 'bg-dark-surface border-dark-border hover:bg-dark-surface-hover text-dark-text' 
                : 'bg-white border-light-border hover:bg-light-surface-hover text-light-text'
            }`}
          >
            <Download className="w-4 h-4" />
            Export
          </button>
        </div>
      </div>

      {/* Filters & Search */}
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
              placeholder="Search by transaction ID, merchant, or card number..."
              className={`w-full pl-10 pr-4 py-2 rounded-lg border ${
                darkMode 
                  ? 'bg-dark-bg border-dark-border text-dark-text placeholder-dark-text-secondary' 
                  : 'bg-light-bg border-light-border text-light-text placeholder-light-text-secondary'
              } focus:outline-none focus:ring-2 focus:ring-primary-500/20`}
            />
          </div>

          {/* Status Filter */}
          <div className="flex items-center gap-2">
            <Filter className={`w-5 h-5 ${darkMode ? 'text-dark-text-secondary' : 'text-light-text-secondary'}`} />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value as any)}
              className={`px-4 py-2 rounded-lg border ${
                darkMode 
                  ? 'bg-dark-bg border-dark-border text-dark-text' 
                  : 'bg-light-bg border-light-border text-light-text'
              } focus:outline-none focus:ring-2 focus:ring-primary-500/20`}
            >
              <option value="all">All Transactions</option>
              <option value="fraudulent">Fraudulent Only</option>
              <option value="flagged">Flagged</option>
              <option value="approved">Approved</option>
            </select>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
          <div className={`p-4 rounded-lg ${darkMode ? 'bg-dark-bg' : 'bg-light-bg'}`}>
            <p className={`text-sm ${darkMode ? 'text-dark-text-secondary' : 'text-light-text-secondary'}`}>
              Total Shown
            </p>
            <p className={`text-2xl mt-1 ${darkMode ? 'text-dark-text' : 'text-light-text'}`}>
              {filteredTransactions.length}
            </p>
          </div>
          <div className={`p-4 rounded-lg ${darkMode ? 'bg-dark-bg' : 'bg-light-bg'}`}>
            <p className={`text-sm ${darkMode ? 'text-dark-text-secondary' : 'text-light-text-secondary'}`}>
              Fraudulent
            </p>
            <p className="text-2xl mt-1 text-danger-500">
              {filteredTransactions.filter(t => t.isFraud).length}
            </p>
          </div>
          <div className={`p-4 rounded-lg ${darkMode ? 'bg-dark-bg' : 'bg-light-bg'}`}>
            <p className={`text-sm ${darkMode ? 'text-dark-text-secondary' : 'text-light-text-secondary'}`}>
              Flagged
            </p>
            <p className="text-2xl mt-1 text-warning-500">
              {filteredTransactions.filter(t => t.status === 'flagged').length}
            </p>
          </div>
          <div className={`p-4 rounded-lg ${darkMode ? 'bg-dark-bg' : 'bg-light-bg'}`}>
            <p className={`text-sm ${darkMode ? 'text-dark-text-secondary' : 'text-light-text-secondary'}`}>
              Approved
            </p>
            <p className="text-2xl mt-1 text-success-500">
              {filteredTransactions.filter(t => t.status === 'approved').length}
            </p>
          </div>
        </div>
      </div>

      {/* Transactions Table */}
      <div className={`rounded-xl border overflow-hidden ${
        darkMode ? 'bg-dark-surface border-dark-border' : 'bg-white border-light-border'
      }`}>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className={darkMode ? 'bg-dark-bg' : 'bg-light-bg'}>
              <tr>
                <th className={`px-6 py-4 text-left ${darkMode ? 'text-dark-text' : 'text-light-text'}`}>
                  Transaction ID
                </th>
                <th className={`px-6 py-4 text-left ${darkMode ? 'text-dark-text' : 'text-light-text'}`}>
                  Amount
                </th>
                <th className={`px-6 py-4 text-left ${darkMode ? 'text-dark-text' : 'text-light-text'}`}>
                  Merchant
                </th>
                <th className={`px-6 py-4 text-left ${darkMode ? 'text-dark-text' : 'text-light-text'}`}>
                  Risk Score
                </th>
                <th className={`px-6 py-4 text-left ${darkMode ? 'text-dark-text' : 'text-light-text'}`}>
                  Status
                </th>
                <th className={`px-6 py-4 text-left ${darkMode ? 'text-dark-text' : 'text-light-text'}`}>
                  Time
                </th>
                <th className={`px-6 py-4 text-left ${darkMode ? 'text-dark-text' : 'text-light-text'}`}>
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredTransactions.slice(0, 20).map((transaction, idx) => {
                const riskColor = getRiskColor(transaction.riskScore);
                
                return (
                  <tr 
                    key={transaction.id}
                    className={`border-t ${
                      darkMode ? 'border-dark-border hover:bg-dark-bg' : 'border-light-border hover:bg-light-bg'
                    } transition`}
                  >
                    <td className={`px-6 py-4 ${darkMode ? 'text-dark-text' : 'text-light-text'}`}>
                      <div className="flex items-center gap-2">
                        {transaction.isFraud && <Shield className="w-4 h-4 text-danger-500" />}
                        <span className="font-mono text-sm">{transaction.transactionId}</span>
                      </div>
                    </td>
                    <td className={`px-6 py-4 ${darkMode ? 'text-dark-text' : 'text-light-text'}`}>
                      ${transaction.amount.toLocaleString()}
                    </td>
                    <td className={`px-6 py-4 ${darkMode ? 'text-dark-text-secondary' : 'text-light-text-secondary'}`}>
                      <div>
                        <div className={darkMode ? 'text-dark-text' : 'text-light-text'}>
                          {transaction.merchantName}
                        </div>
                        <div className="text-sm">{transaction.merchantCategory}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 max-w-[100px]">
                          <div className={`h-2 rounded-full ${darkMode ? 'bg-dark-bg' : 'bg-light-bg'}`}>
                            <div 
                              className={`h-2 rounded-full ${
                                riskColor === 'danger' ? 'bg-red-500' :
                                riskColor === 'warning' ? 'bg-orange-500' :
                                riskColor === 'yellow' ? 'bg-yellow-500' :
                                'bg-green-500'
                              }`}
                              style={{ width: `${transaction.riskScore}%` }}
                            />
                          </div>
                        </div>
                        <span className={`text-sm font-medium ${
                          riskColor === 'danger' ? 'text-red-500' :
                          riskColor === 'warning' ? 'text-orange-500' :
                          riskColor === 'yellow' ? 'text-yellow-500' :
                          'text-green-500'
                        }`}>
                          {transaction.riskScore}
                        </span>
                      </div>
                      <div className={`text-xs mt-1 ${
                        riskColor === 'danger' ? 'text-red-500' :
                        riskColor === 'warning' ? 'text-orange-500' :
                        riskColor === 'yellow' ? 'text-yellow-500' :
                        'text-green-500'
                      }`}>
                        {getRiskLabel(transaction.riskScore)}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-1 px-2 py-1 rounded text-xs ${
                        transaction.status === 'approved' ? 'bg-success-500/10 text-success-600 border border-success-500/30' :
                        transaction.status === 'flagged' ? 'bg-danger-500/10 text-danger-600 border border-danger-500/30' :
                        transaction.status === 'blocked' ? 'bg-danger-500/10 text-danger-600 border border-danger-500/30' :
                        'bg-warning-500/10 text-warning-600 border border-warning-500/30'
                      }`}>
                        {transaction.status === 'approved' && <CheckCircle className="w-3 h-3" />}
                        {transaction.status === 'flagged' && <AlertTriangle className="w-3 h-3" />}
                        {transaction.status === 'blocked' && <XCircle className="w-3 h-3" />}
                        {transaction.status.charAt(0).toUpperCase() + transaction.status.slice(1)}
                      </span>
                    </td>
                    <td className={`px-6 py-4 text-sm ${darkMode ? 'text-dark-text-secondary' : 'text-light-text-secondary'}`}>
                      {new Date(transaction.timestamp).toLocaleString()}
                    </td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => setSelectedTransaction(transaction)}
                        className={`p-2 rounded-lg transition ${
                          darkMode 
                            ? 'hover:bg-dark-bg text-dark-text-secondary hover:text-dark-text' 
                            : 'hover:bg-light-bg text-light-text-secondary hover:text-light-text'
                        }`}
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Transaction Detail Modal */}
      {selectedTransaction && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50" onClick={() => setSelectedTransaction(null)}>
          <div 
            className={`max-w-2xl w-full rounded-xl border ${
              darkMode ? 'bg-dark-surface border-dark-border' : 'bg-white border-light-border'
            } p-6`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className={darkMode ? 'text-dark-text' : 'text-light-text'}>
                Transaction Details
              </h3>
              <button
                onClick={() => setSelectedTransaction(null)}
                className={`p-2 rounded-lg transition ${
                  darkMode ? 'hover:bg-dark-bg text-dark-text' : 'hover:bg-light-bg text-light-text'
                }`}
              >
                <XCircle className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className={`text-sm mb-1 ${darkMode ? 'text-dark-text-secondary' : 'text-light-text-secondary'}`}>
                    Transaction ID
                  </p>
                  <p className={`font-mono ${darkMode ? 'text-dark-text' : 'text-light-text'}`}>
                    {selectedTransaction.transactionId}
                  </p>
                </div>
                <div>
                  <p className={`text-sm mb-1 ${darkMode ? 'text-dark-text-secondary' : 'text-light-text-secondary'}`}>
                    Amount
                  </p>
                  <p className={darkMode ? 'text-dark-text' : 'text-light-text'}>
                    ${selectedTransaction.amount.toLocaleString()} {selectedTransaction.currency}
                  </p>
                </div>
                <div>
                  <p className={`text-sm mb-1 ${darkMode ? 'text-dark-text-secondary' : 'text-light-text-secondary'}`}>
                    Merchant
                  </p>
                  <p className={darkMode ? 'text-dark-text' : 'text-light-text'}>
                    {selectedTransaction.merchantName}
                  </p>
                </div>
                <div>
                  <p className={`text-sm mb-1 ${darkMode ? 'text-dark-text-secondary' : 'text-light-text-secondary'}`}>
                    Category
                  </p>
                  <p className={darkMode ? 'text-dark-text' : 'text-light-text'}>
                    {selectedTransaction.merchantCategory}
                  </p>
                </div>
                <div>
                  <p className={`text-sm mb-1 ${darkMode ? 'text-dark-text-secondary' : 'text-light-text-secondary'}`}>
                    Card Type
                  </p>
                  <p className={darkMode ? 'text-dark-text' : 'text-light-text'}>
                    {selectedTransaction.cardType} •••• {selectedTransaction.cardNumber}
                  </p>
                </div>
                <div>
                  <p className={`text-sm mb-1 ${darkMode ? 'text-dark-text-secondary' : 'text-light-text-secondary'}`}>
                    Location
                  </p>
                  <p className={darkMode ? 'text-dark-text' : 'text-light-text'}>
                    {selectedTransaction.location}
                  </p>
                </div>
                <div>
                  <p className={`text-sm mb-1 ${darkMode ? 'text-dark-text-secondary' : 'text-light-text-secondary'}`}>
                    IP Address
                  </p>
                  <p className={`font-mono text-sm ${darkMode ? 'text-dark-text' : 'text-light-text'}`}>
                    {selectedTransaction.ipAddress}
                  </p>
                </div>
                <div>
                  <p className={`text-sm mb-1 ${darkMode ? 'text-dark-text-secondary' : 'text-light-text-secondary'}`}>
                    Device ID
                  </p>
                  <p className={`font-mono text-sm ${darkMode ? 'text-dark-text' : 'text-light-text'}`}>
                    {selectedTransaction.deviceId}
                  </p>
                </div>
              </div>

              {/* Risk Assessment */}
              <div className={`p-4 rounded-lg ${
                selectedTransaction.isFraud 
                  ? 'bg-danger-500/10 border border-danger-500/30' 
                  : 'bg-success-500/10 border border-success-500/30'
              }`}>
                <div className="flex items-center justify-between mb-2">
                  <span className={selectedTransaction.isFraud ? 'text-danger-600' : 'text-success-600'}>
                    {selectedTransaction.isFraud ? 'FRAUDULENT TRANSACTION' : 'LEGITIMATE TRANSACTION'}
                  </span>
                  <span className={`text-lg ${selectedTransaction.isFraud ? 'text-danger-600' : 'text-success-600'}`}>
                    Risk Score: {selectedTransaction.riskScore}
                  </span>
                </div>
                {selectedTransaction.anomalyFlags.length > 0 && (
                  <div>
                    <p className={`text-sm mb-2 ${darkMode ? 'text-dark-text-secondary' : 'text-light-text-secondary'}`}>
                      Anomaly Flags:
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {selectedTransaction.anomalyFlags.map((flag, idx) => (
                        <span 
                          key={idx}
                          className="px-2 py-1 rounded text-xs bg-danger-500/20 text-danger-600"
                        >
                          {flag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-4">
                <button className="flex-1 py-2 px-4 rounded-lg bg-danger-500 hover:bg-danger-600 text-white transition">
                  Block Transaction
                </button>
                <button className={`flex-1 py-2 px-4 rounded-lg border transition ${
                  darkMode 
                    ? 'border-dark-border hover:bg-dark-bg text-dark-text' 
                    : 'border-light-border hover:bg-light-bg text-light-text'
                }`}>
                  Approve
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}