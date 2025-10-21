import React, { useState } from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Percent, 
  Calendar,
  BarChart3,
  PieChart,
  Activity,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';

interface AnalyticsDashboardProps {
  className?: string;
}

export const AnalyticsDashboard: React.FC<AnalyticsDashboardProps> = ({ className = '' }) => {
  const [timeframe, setTimeframe] = useState('30d');

  const performanceData = {
    totalReturn: 24.7,
    monthlyReturn: 3.2,
    sharpeRatio: 1.8,
    maxDrawdown: -8.4,
    winRate: 68.5,
    avgWin: 5.2,
    avgLoss: -2.8,
    portfolioValue: 1247892
  };

  const topHoldings = [
    { ticker: 'NVDA', allocation: 18.5, return: '+32.4%', value: 230661 },
    { ticker: 'AAPL', allocation: 15.2, return: '+12.8%', value: 189680 },
    { ticker: 'MSFT', allocation: 12.8, return: '+8.9%', value: 159731 },
    { ticker: 'GOOGL', allocation: 10.3, return: '+15.2%', value: 128493 },
    { ticker: 'TSLA', allocation: 8.7, return: '-4.3%', value: 108567 }
  ];

  const agentPerformance = [
    { name: 'Warren Buffett', accuracy: 87, trades: 24, winRate: 79.2 },
    { name: 'Cathie Wood', accuracy: 82, trades: 31, winRate: 71.0 },
    { name: 'Peter Lynch', accuracy: 78, trades: 19, winRate: 73.7 },
    { name: 'Bill Ackman', accuracy: 85, trades: 15, winRate: 80.0 },
    { name: 'Stanley Druckenmiller', accuracy: 74, trades: 28, winRate: 67.9 }
  ];

  const monthlyReturns = [
    { month: 'Jan', return: 2.4 },
    { month: 'Feb', return: -1.2 },
    { month: 'Mar', return: 4.8 },
    { month: 'Apr', return: 1.9 },
    { month: 'May', return: 3.6 },
    { month: 'Jun', return: 2.1 },
    { month: 'Jul', return: 5.2 },
    { month: 'Aug', return: -0.8 },
    { month: 'Sep', return: 3.4 },
    { month: 'Oct', return: 2.9 }
  ];

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Performance Overview */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-lg border shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Return</p>
              <p className="text-2xl font-bold text-green-600">+{performanceData.totalReturn}%</p>
            </div>
            <TrendingUp className="w-8 h-8 text-green-500" />
          </div>
        </div>
        
        <div className="bg-white p-4 rounded-lg border shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Portfolio Value</p>
              <p className="text-2xl font-bold text-gray-900">
                ${performanceData.portfolioValue.toLocaleString()}
              </p>
            </div>
            <DollarSign className="w-8 h-8 text-blue-500" />
          </div>
        </div>
        
        <div className="bg-white p-4 rounded-lg border shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Sharpe Ratio</p>
              <p className="text-2xl font-bold text-gray-900">{performanceData.sharpeRatio}</p>
            </div>
            <Activity className="w-8 h-8 text-purple-500" />
          </div>
        </div>
        
        <div className="bg-white p-4 rounded-lg border shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Win Rate</p>
              <p className="text-2xl font-bold text-gray-900">{performanceData.winRate}%</p>
            </div>
            <Percent className="w-8 h-8 text-orange-500" />
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Monthly Returns Chart */}
        <div className="bg-white p-6 rounded-lg border shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Monthly Returns</h3>
            <select 
              value={timeframe}
              onChange={(e) => setTimeframe(e.target.value)}
              className="text-sm border border-gray-300 rounded px-2 py-1"
            >
              <option value="30d">Last 30 days</option>
              <option value="90d">Last 90 days</option>
              <option value="1y">Last year</option>
            </select>
          </div>
          <div className="space-y-3">
            {monthlyReturns.map((data, index) => (
              <div key={index} className="flex items-center justify-between">
                <span className="text-sm text-gray-600 w-12">{data.month}</span>
                <div className="flex-1 mx-3">
                  <div className="bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${
                        data.return >= 0 ? 'bg-green-500' : 'bg-red-500'
                      }`}
                      style={{ 
                        width: `${Math.abs(data.return) * 10}%`,
                        marginLeft: data.return < 0 ? `${50 - Math.abs(data.return) * 10}%` : '50%'
                      }}
                    />
                  </div>
                </div>
                <span className={`text-sm font-medium w-12 text-right ${
                  data.return >= 0 ? 'text-green-600' : 'text-red-600'
                }`}>
                  {data.return > 0 ? '+' : ''}{data.return}%
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Top Holdings */}
        <div className="bg-white p-6 rounded-lg border shadow-sm">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Portfolio Allocation</h3>
          <div className="space-y-4">
            {topHoldings.map((holding, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <span className="font-semibold text-blue-600 text-sm">{holding.ticker}</span>
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">{holding.allocation}%</div>
                    <div className="text-sm text-gray-500">${holding.value.toLocaleString()}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className={`flex items-center space-x-1 ${
                    holding.return.startsWith('+') ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {holding.return.startsWith('+') ? (
                      <ArrowUpRight className="w-4 h-4" />
                    ) : (
                      <ArrowDownRight className="w-4 h-4" />
                    )}
                    <span className="font-medium">{holding.return}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* AI Agent Performance */}
      <div className="bg-white p-6 rounded-lg border shadow-sm">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">AI Agent Performance</h3>
        <div className="grid md:grid-cols-5 gap-4">
          {agentPerformance.map((agent, index) => (
            <div key={index} className="text-center p-4 border rounded-lg hover:bg-gray-50 transition-colors">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <span className="text-purple-600 font-semibold text-sm">
                  {agent.name.split(' ').map(n => n[0]).join('')}
                </span>
              </div>
              <h4 className="font-medium text-gray-900 text-sm mb-2">{agent.name}</h4>
              <div className="space-y-1">
                <div className="text-xs text-gray-600">Accuracy</div>
                <div className="text-lg font-bold text-gray-900">{agent.accuracy}%</div>
                <div className="text-xs text-gray-500">{agent.trades} trades</div>
                <div className="text-xs text-gray-500">{agent.winRate}% win rate</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Risk Metrics */}
      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg border shadow-sm">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Risk Metrics</h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">Max Drawdown</span>
              <span className="font-medium text-red-600">{performanceData.maxDrawdown}%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Volatility</span>
              <span className="font-medium text-gray-900">12.4%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Beta</span>
              <span className="font-medium text-gray-900">0.86</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Alpha</span>
              <span className="font-medium text-green-600">+2.3%</span>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg border shadow-sm">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Trade Statistics</h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">Total Trades</span>
              <span className="font-medium text-gray-900">127</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Avg Win</span>
              <span className="font-medium text-green-600">+{performanceData.avgWin}%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Avg Loss</span>
              <span className="font-medium text-red-600">{performanceData.avgLoss}%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Profit Factor</span>
              <span className="font-medium text-gray-900">1.85</span>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg border shadow-sm">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
          <div className="space-y-3">
            <div className="flex items-center space-x-2 text-sm">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-gray-600">NVDA Buy Signal</span>
              <span className="text-gray-400">2h ago</span>
            </div>
            <div className="flex items-center space-x-2 text-sm">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <span className="text-gray-600">Portfolio Rebalanced</span>
              <span className="text-gray-400">4h ago</span>
            </div>
            <div className="flex items-center space-x-2 text-sm">
              <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
              <span className="text-gray-600">Risk Alert: High Vol</span>
              <span className="text-gray-400">1d ago</span>
            </div>
            <div className="flex items-center space-x-2 text-sm">
              <div className="w-2 h-2 bg-red-500 rounded-full"></div>
              <span className="text-gray-600">TSLA Sell Signal</span>
              <span className="text-gray-400">2d ago</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};