import React from 'react';
import { BarChart3, Zap, AlertCircle } from 'lucide-react';

interface UsageMeterProps {
  used: number;
  limit: number;
  tier: 'starter' | 'professional' | 'enterprise';
  trialEndsAt?: string | null;
}

export const UsageMeter: React.FC<UsageMeterProps> = ({ used, limit, tier, trialEndsAt }) => {
  const isUnlimited = limit === -1;
  const percentage = isUnlimited ? 0 : (used / limit) * 100;
  const isNearLimit = percentage > 80;
  const isTrialActive = trialEndsAt && new Date(trialEndsAt) > new Date();
  
  const tierConfig = {
    starter: { name: 'Starter', color: 'blue', icon: BarChart3 },
    professional: { name: 'Professional', color: 'purple', icon: Zap },
    enterprise: { name: 'Enterprise', color: 'gold', icon: AlertCircle }
  };

  const config = tierConfig[tier];
  const Icon = config.icon;

  return (
    <div className="bg-white p-4 rounded-lg border shadow-sm">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-2">
          <Icon className="w-5 h-5 text-gray-600" />
          <span className="font-medium text-gray-900">Usage This Month</span>
        </div>
        <div className="flex items-center space-x-2">
          <span className={`px-2 py-1 rounded-full text-xs font-medium bg-${config.color}-100 text-${config.color}-800`}>
            {config.name}
          </span>
          {isTrialActive && (
            <span className="px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
              Trial
            </span>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Analyses</span>
          <span className="font-medium text-gray-900">
            {used} {isUnlimited ? '' : `/ ${limit}`}
          </span>
        </div>
        
        {!isUnlimited && (
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className={`h-2 rounded-full transition-all duration-300 ${
                isNearLimit ? 'bg-red-500' : percentage > 60 ? 'bg-yellow-500' : 'bg-green-500'
              }`}
              style={{ width: `${Math.min(percentage, 100)}%` }}
            />
          </div>
        )}

        {isNearLimit && !isUnlimited && (
          <div className="flex items-center space-x-1 text-amber-600 text-sm">
            <AlertCircle className="w-4 h-4" />
            <span>Approaching monthly limit</span>
          </div>
        )}

        {isTrialActive && (
          <div className="text-sm text-gray-600">
            Trial ends: {new Date(trialEndsAt!).toLocaleDateString()}
          </div>
        )}
      </div>

      {!isUnlimited && percentage >= 100 && (
        <div className="mt-3 p-3 bg-red-50 border border-red-200 rounded-lg">
          <div className="flex items-center space-x-2 text-red-800">
            <AlertCircle className="w-4 h-4" />
            <span className="text-sm font-medium">Monthly limit reached</span>
          </div>
          <p className="text-sm text-red-600 mt-1">
            Upgrade your plan to continue using AI analyses.
          </p>
          <button className="mt-2 text-sm bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700 transition-colors">
            Upgrade Now
          </button>
        </div>
      )}
    </div>
  );
};