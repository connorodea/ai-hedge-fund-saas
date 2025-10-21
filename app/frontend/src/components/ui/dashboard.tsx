import React, { useState } from 'react';
import { 
  TrendingUp, 
  DollarSign, 
  BarChart3, 
  Shield, 
  Settings, 
  PlayCircle,
  PlusCircle,
  Users,
  Calendar,
  ArrowUpRight,
  ArrowDownRight,
  Activity,
  CreditCard
} from 'lucide-react';
import { AnalyticsDashboard } from './analytics-dashboard';
import { UsageMeter } from './usage-meter';

interface DashboardProps {
  onRunAnalysis: () => void;
  onUpgradePlan?: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ onRunAnalysis, onUpgradePlan }) => {
  const [selectedTimeframe, setSelectedTimeframe] = useState('30d');
  const [currentTab, setCurrentTab] = useState<'overview' | 'analytics'>('overview');
  
  // Mock user data - in real app this would come from auth context
  const mockUser = {
    subscription_tier: 'professional' as const,
    monthly_analyses_used: 8,
    monthly_analyses_limit: -1, // Unlimited for professional
    trial_ends_at: null
  };

  const stats = [
    {
      title: 'Portfolio Value',
      value: '$1,247,892',
      change: '+12.4%',
      positive: true,
      icon: DollarSign
    },
    {
      title: 'Monthly Return',
      value: '+8.7%',
      change: '+2.1%',
      positive: true,
      icon: TrendingUp
    },
    {
      title: 'Risk Score',
      value: '7.2/10',
      change: '-0.3',
      positive: true,
      icon: Shield
    },
    {
      title: 'Active Strategies',
      value: '12',
      change: '+2',
      positive: true,
      icon: BarChart3
    }
  ];

  const recentAnalyses = [
    {
      id: 1,
      ticker: 'AAPL',
      recommendation: 'Strong Buy',
      confidence: 87,
      agents: ['Warren Buffett', 'Peter Lynch', 'Phil Fisher'],
      timestamp: '2 hours ago'
    },
    {
      id: 2,
      ticker: 'NVDA',
      recommendation: 'Buy',
      confidence: 92,
      agents: ['Cathie Wood', 'Bill Ackman', 'Stanley Druckenmiller'],
      timestamp: '4 hours ago'
    },
    {
      id: 3,
      ticker: 'MSFT',
      recommendation: 'Hold',
      confidence: 75,
      agents: ['Charlie Munger', 'Ben Graham', 'Mohnish Pabrai'],
      timestamp: '1 day ago'
    }
  ];

  const topPerformers = [
    { ticker: 'NVDA', return: '+24.8%', period: '30d' },
    { ticker: 'AAPL', return: '+18.2%', period: '30d' },
    { ticker: 'MSFT', return: '+12.4%', period: '30d' },
    { ticker: 'GOOGL', return: '+9.1%', period: '30d' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
              <p className="text-gray-600">Welcome back! Here's your portfolio overview.</p>
            </div>
            <div className="flex items-center space-x-3">
              <button 
                onClick={onUpgradePlan}
                className="border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors flex items-center space-x-2"
              >
                <CreditCard className="w-4 h-4" />
                <span>Upgrade</span>
              </button>
              <button className="border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors flex items-center space-x-2">
                <Settings className="w-4 h-4" />
                <span>Settings</span>
              </button>
              <button 
                onClick={onRunAnalysis}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
              >
                <PlayCircle className="w-4 h-4" />
                <span>Run Analysis</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Navigation Tabs */}
        <div className="flex space-x-1 mb-6 bg-gray-100 p-1 rounded-lg w-fit">
          <button
            onClick={() => setCurrentTab('overview')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              currentTab === 'overview'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Overview
          </button>
          <button
            onClick={() => setCurrentTab('analytics')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              currentTab === 'analytics'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <Activity className="w-4 h-4 inline mr-1" />
            Analytics
          </button>
        </div>

        {currentTab === 'overview' ? (
          <>
            {/* Usage Meter */}
            <div className="mb-6">
              <UsageMeter
                used={mockUser.monthly_analyses_used}
                limit={mockUser.monthly_analyses_limit}
                tier={mockUser.subscription_tier}
                trialEndsAt={mockUser.trial_ends_at}
              />
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white p-6 rounded-xl shadow-sm border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  <div className="flex items-center space-x-1 mt-1">
                    {stat.positive ? (
                      <ArrowUpRight className="w-4 h-4 text-green-500" />
                    ) : (
                      <ArrowDownRight className="w-4 h-4 text-red-500" />
                    )}
                    <span className={`text-sm ${stat.positive ? 'text-green-600' : 'text-red-600'}`}>
                      {stat.change}
                    </span>
                  </div>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <stat.icon className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Recent Analyses */}
          <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border">
            <div className="p-6 border-b">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-gray-900">Recent Analyses</h2>
                <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                  View All
                </button>
              </div>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {recentAnalyses.map((analysis) => (
                  <div key={analysis.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                        <span className="font-semibold text-blue-600">{analysis.ticker}</span>
                      </div>
                      <div>
                        <div className="flex items-center space-x-2">
                          <span className="font-medium text-gray-900">{analysis.recommendation}</span>
                          <span className="text-sm text-gray-500">({analysis.confidence}% confidence)</span>
                        </div>
                        <div className="flex items-center space-x-2 mt-1">
                          <Users className="w-4 h-4 text-gray-400" />
                          <span className="text-sm text-gray-600">
                            {analysis.agents.slice(0, 2).join(', ')}
                            {analysis.agents.length > 2 && ` +${analysis.agents.length - 2} more`}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center space-x-1 text-sm text-gray-500">
                        <Calendar className="w-4 h-4" />
                        <span>{analysis.timestamp}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <button 
                onClick={onRunAnalysis}
                className="w-full mt-4 border-2 border-dashed border-gray-300 rounded-lg p-4 text-gray-600 hover:border-blue-300 hover:text-blue-600 transition-colors flex items-center justify-center space-x-2"
              >
                <PlusCircle className="w-5 h-5" />
                <span>Run New Analysis</span>
              </button>
            </div>
          </div>

          {/* Top Performers */}
          <div className="bg-white rounded-xl shadow-sm border">
            <div className="p-6 border-b">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-gray-900">Top Performers</h2>
                <select 
                  value={selectedTimeframe}
                  onChange={(e) => setSelectedTimeframe(e.target.value)}
                  className="text-sm border border-gray-300 rounded px-2 py-1"
                >
                  <option value="7d">7 days</option>
                  <option value="30d">30 days</option>
                  <option value="90d">90 days</option>
                </select>
              </div>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {topPerformers.map((stock, index) => (
                  <div key={stock.ticker} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                        <span className="text-sm font-semibold text-green-600">#{index + 1}</span>
                      </div>
                      <div>
                        <span className="font-medium text-gray-900">{stock.ticker}</span>
                        <div className="text-sm text-gray-500">{stock.period}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center space-x-1">
                        <ArrowUpRight className="w-4 h-4 text-green-500" />
                        <span className="font-semibold text-green-600">{stock.return}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        ) : (
          <AnalyticsDashboard />
        )}
      </div>
    </div>
  );
};