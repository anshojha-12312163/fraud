import { useState } from 'react';
import { Users, Plus, Search, Edit, Trash2, Shield, Eye, Mail, Calendar } from 'lucide-react';
import type { User } from '../../types';

interface UserManagementProps {
  darkMode: boolean;
}

export function UserManagement({ darkMode }: UserManagementProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState<'all' | 'admin' | 'analyst' | 'viewer'>('all');

  // Mock users data
  const mockUsers: User[] = [
    {
      id: '1',
      email: 'admin@company.com',
      name: 'John Smith',
      role: 'admin',
      avatar: 'https://i.pravatar.cc/150?img=1',
      createdAt: new Date('2023-01-15'),
      lastLogin: new Date('2024-12-23T10:30:00'),
    },
    {
      id: '2',
      email: 'analyst1@company.com',
      name: 'Sarah Johnson',
      role: 'analyst',
      avatar: 'https://i.pravatar.cc/150?img=5',
      createdAt: new Date('2023-03-20'),
      lastLogin: new Date('2024-12-23T09:15:00'),
    },
    {
      id: '3',
      email: 'analyst2@company.com',
      name: 'Michael Chen',
      role: 'analyst',
      avatar: 'https://i.pravatar.cc/150?img=12',
      createdAt: new Date('2023-05-10'),
      lastLogin: new Date('2024-12-22T16:45:00'),
    },
    {
      id: '4',
      email: 'viewer@company.com',
      name: 'Emma Wilson',
      role: 'viewer',
      avatar: 'https://i.pravatar.cc/150?img=9',
      createdAt: new Date('2023-08-05'),
      lastLogin: new Date('2024-12-23T08:20:00'),
    },
    {
      id: '5',
      email: 'admin2@company.com',
      name: 'David Brown',
      role: 'admin',
      avatar: 'https://i.pravatar.cc/150?img=3',
      createdAt: new Date('2023-02-28'),
      lastLogin: new Date('2024-12-23T11:00:00'),
    },
  ];

  const filteredUsers = mockUsers.filter(user => {
    const matchesSearch = 
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = roleFilter === 'all' || user.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  const getRoleBadgeColor = (role: string) => {
    switch (role) {
      case 'admin': return 'purple';
      case 'analyst': return 'primary';
      case 'viewer': return 'success';
      default: return 'gray';
    }
  };

  const getRolePermissions = (role: string) => {
    switch (role) {
      case 'admin': 
        return ['Full system access', 'User management', 'Configuration', 'All reports'];
      case 'analyst': 
        return ['View transactions', 'Review fraud cases', 'Generate reports', 'Manage alerts'];
      case 'viewer': 
        return ['View dashboards', 'View reports', 'Read-only access'];
      default: 
        return [];
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className={darkMode ? 'text-dark-text' : 'text-light-text'}>
            User Management
          </h2>
          <p className={darkMode ? 'text-dark-text-secondary' : 'text-light-text-secondary'}>
            Manage team members and role-based access control
          </p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-primary-600 to-purple-600 text-white hover:from-primary-700 hover:to-purple-700 transition shadow-lg shadow-primary-500/30">
          <Plus className="w-5 h-5" />
          Add User
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { title: 'Total Users', value: mockUsers.length, icon: Users, color: 'primary' },
          { title: 'Admins', value: mockUsers.filter(u => u.role === 'admin').length, icon: Shield, color: 'purple' },
          { title: 'Analysts', value: mockUsers.filter(u => u.role === 'analyst').length, icon: Eye, color: 'primary' },
          { title: 'Viewers', value: mockUsers.filter(u => u.role === 'viewer').length, icon: Users, color: 'success' },
        ].map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div
              key={idx}
              className={`p-6 rounded-xl border ${
                darkMode ? 'bg-dark-surface border-dark-border' : 'bg-white border-light-border'
              }`}
            >
              <div className={`w-12 h-12 rounded-lg bg-${stat.color}-500/10 border border-${stat.color}-500/30 flex items-center justify-center mb-4`}>
                <Icon className={`w-6 h-6 text-${stat.color}-500`} />
              </div>
              <p className={`text-sm ${darkMode ? 'text-dark-text-secondary' : 'text-light-text-secondary'}`}>
                {stat.title}
              </p>
              <p className={`text-3xl mt-1 ${darkMode ? 'text-dark-text' : 'text-light-text'}`}>
                {stat.value}
              </p>
            </div>
          );
        })}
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
              placeholder="Search by name or email..."
              className={`w-full pl-10 pr-4 py-2 rounded-lg border ${
                darkMode 
                  ? 'bg-dark-bg border-dark-border text-dark-text placeholder-dark-text-secondary' 
                  : 'bg-light-bg border-light-border text-light-text placeholder-light-text-secondary'
              } focus:outline-none focus:ring-2 focus:ring-primary-500/20`}
            />
          </div>

          {/* Role Filter */}
          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value as any)}
            className={`px-4 py-2 rounded-lg border ${
              darkMode 
                ? 'bg-dark-bg border-dark-border text-dark-text' 
                : 'bg-light-bg border-light-border text-light-text'
            } focus:outline-none focus:ring-2 focus:ring-primary-500/20`}
          >
            <option value="all">All Roles</option>
            <option value="admin">Admin</option>
            <option value="analyst">Analyst</option>
            <option value="viewer">Viewer</option>
          </select>
        </div>
      </div>

      {/* Users Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredUsers.map((user) => {
          const badgeColor = getRoleBadgeColor(user.role);
          const permissions = getRolePermissions(user.role);
          
          return (
            <div
              key={user.id}
              className={`p-6 rounded-xl border ${
                darkMode ? 'bg-dark-surface border-dark-border' : 'bg-white border-light-border'
              } hover:shadow-lg transition`}
            >
              {/* User Header */}
              <div className="flex items-start gap-4 mb-4">
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="w-16 h-16 rounded-xl object-cover"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className={`truncate ${darkMode ? 'text-dark-text' : 'text-light-text'}`}>
                      {user.name}
                    </h4>
                    <span className={`px-2 py-1 rounded text-xs bg-${badgeColor}-500/10 text-${badgeColor}-600 border border-${badgeColor}-500/30`}>
                      {user.role}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className={`w-4 h-4 ${darkMode ? 'text-dark-text-secondary' : 'text-light-text-secondary'}`} />
                    <span className={`text-sm truncate ${darkMode ? 'text-dark-text-secondary' : 'text-light-text-secondary'}`}>
                      {user.email}
                    </span>
                  </div>
                </div>
              </div>

              {/* User Info */}
              <div className={`mb-4 p-3 rounded-lg ${darkMode ? 'bg-dark-bg' : 'bg-light-bg'}`}>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <p className={darkMode ? 'text-dark-text-secondary' : 'text-light-text-secondary'}>
                      Created
                    </p>
                    <p className={darkMode ? 'text-dark-text' : 'text-light-text'}>
                      {user.createdAt.toLocaleDateString()}
                    </p>
                  </div>
                  <div>
                    <p className={darkMode ? 'text-dark-text-secondary' : 'text-light-text-secondary'}>
                      Last Login
                    </p>
                    <p className={darkMode ? 'text-dark-text' : 'text-light-text'}>
                      {user.lastLogin ? new Date(user.lastLogin).toLocaleString() : 'Never'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Permissions */}
              <div className="mb-4">
                <p className={`text-sm mb-2 ${darkMode ? 'text-dark-text-secondary' : 'text-light-text-secondary'}`}>
                  Permissions
                </p>
                <div className="flex flex-wrap gap-2">
                  {permissions.map((permission, idx) => (
                    <span
                      key={idx}
                      className={`text-xs px-2 py-1 rounded ${
                        darkMode ? 'bg-dark-bg text-dark-text-secondary' : 'bg-light-bg text-light-text-secondary'
                      }`}
                    >
                      {permission}
                    </span>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-2">
                <button className={`flex-1 flex items-center justify-center gap-2 py-2 px-4 rounded-lg border transition ${
                  darkMode 
                    ? 'bg-dark-bg border-dark-border hover:bg-dark-surface-hover text-dark-text' 
                    : 'bg-light-bg border-light-border hover:bg-light-surface-hover text-light-text'
                }`}>
                  <Edit className="w-4 h-4" />
                  Edit
                </button>
                <button className={`flex-1 flex items-center justify-center gap-2 py-2 px-4 rounded-lg border transition ${
                  darkMode 
                    ? 'border-danger-500/50 text-danger-400 hover:bg-danger-900/20' 
                    : 'border-danger-200 text-danger-600 hover:bg-danger-50'
                }`}>
                  <Trash2 className="w-4 h-4" />
                  Remove
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Role Information */}
      <div className={`p-6 rounded-xl border ${
        darkMode ? 'bg-dark-surface border-dark-border' : 'bg-white border-light-border'
      }`}>
        <h3 className={`mb-4 ${darkMode ? 'text-dark-text' : 'text-light-text'}`}>
          Role Descriptions
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              role: 'Admin',
              color: 'purple',
              description: 'Full system access with user management capabilities',
              permissions: getRolePermissions('admin'),
            },
            {
              role: 'Analyst',
              color: 'primary',
              description: 'Can review fraud cases and generate reports',
              permissions: getRolePermissions('analyst'),
            },
            {
              role: 'Viewer',
              color: 'success',
              description: 'Read-only access to dashboards and reports',
              permissions: getRolePermissions('viewer'),
            },
          ].map((roleInfo, idx) => (
            <div
              key={idx}
              className={`p-4 rounded-lg border ${
                darkMode ? 'bg-dark-bg border-dark-border' : 'bg-light-bg border-light-border'
              }`}
            >
              <div className={`inline-flex items-center gap-2 mb-3 px-3 py-1 rounded-full bg-${roleInfo.color}-500/10 text-${roleInfo.color}-600 border border-${roleInfo.color}-500/30`}>
                <Shield className="w-4 h-4" />
                {roleInfo.role}
              </div>
              <p className={`text-sm mb-3 ${darkMode ? 'text-dark-text-secondary' : 'text-light-text-secondary'}`}>
                {roleInfo.description}
              </p>
              <ul className="space-y-1">
                {roleInfo.permissions.map((perm, permIdx) => (
                  <li key={permIdx} className={`text-xs flex items-center gap-2 ${
                    darkMode ? 'text-dark-text-secondary' : 'text-light-text-secondary'
                  }`}>
                    <div className={`w-1 h-1 rounded-full bg-${roleInfo.color}-500`} />
                    {perm}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
