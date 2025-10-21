import React, { useState } from 'react';
import { Check, X, Zap, Shield, Crown, ArrowRight } from 'lucide-react';

interface PricingPageProps {
  onSelectPlan: (planId: string) => void;
  onBackToDashboard: () => void;
}

export const PricingPage: React.FC<PricingPageProps> = ({ onSelectPlan, onBackToDashboard }) => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('monthly');

  const plans = [
    {
      id: 'starter',
      name: 'Starter',
      description: 'Perfect for individual investors getting started',
      monthlyPrice: 29,
      annualPrice: 290, // 2 months free
      icon: Zap,
      color: 'blue',
      features: [
        '5 portfolio analyses per month',
        'Basic AI insights',
        'Email support',
        'Historical data access',
        'Mobile app access'
      ],
      limitations: [
        'Limited to 5 analyses',
        'Basic reporting only',
        'No API access'
      ]
    },
    {
      id: 'professional',
      name: 'Professional',
      description: 'For serious investors and financial advisors',
      monthlyPrice: 99,
      annualPrice: 990, // 2 months free
      icon: Shield,
      color: 'purple',
      popular: true,
      features: [
        'Unlimited portfolio analyses',
        'All 18 AI investor agents',
        'Advanced backtesting engine',
        'Priority support',
        'Real-time data feeds',
        'Custom risk parameters',
        'Advanced reporting & exports',
        'Portfolio optimization tools'
      ],
      limitations: []
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      description: 'For institutions and investment firms',
      monthlyPrice: 299,
      annualPrice: 2990, // 2 months free
      icon: Crown,
      color: 'gold',
      features: [
        'Everything in Professional',
        'Custom AI model training',
        'Full API access',
        'White-label solutions',
        'Dedicated account manager',
        'SLA guarantees',
        'Advanced compliance tools',
        'Multi-user management',
        'Custom integrations'
      ],
      limitations: [],
      customFeatures: [
        'Custom AI model training',
        'Dedicated infrastructure',
        'Custom compliance workflows'
      ]
    }
  ];

  const getPrice = (plan: typeof plans[0]) => {
    const price = billingCycle === 'monthly' ? plan.monthlyPrice : plan.annualPrice;
    const monthlyEquivalent = billingCycle === 'annual' ? Math.round(plan.annualPrice / 12) : price;
    return { price, monthlyEquivalent };
  };

  const getSavings = (plan: typeof plans[0]) => {
    if (billingCycle === 'monthly') return null;
    const monthlyCost = plan.monthlyPrice * 12;
    const savings = monthlyCost - plan.annualPrice;
    return Math.round((savings / monthlyCost) * 100);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100">
      {/* Header */}
      <header className="border-b bg-white/50 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <button 
            onClick={onBackToDashboard}
            className="text-gray-600 hover:text-gray-900 px-4 py-2"
          >
            ← Back to Dashboard
          </button>
          <h1 className="text-xl font-bold text-gray-900">Choose Your Plan</h1>
          <div></div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Billing Toggle */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Simple, Transparent Pricing
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Choose the plan that fits your investment strategy
          </p>
          
          <div className="inline-flex items-center bg-gray-100 rounded-lg p-1">
            <button
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                billingCycle === 'monthly'
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
              onClick={() => setBillingCycle('monthly')}
            >
              Monthly
            </button>
            <button
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                billingCycle === 'annual'
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
              onClick={() => setBillingCycle('annual')}
            >
              Annual
              <span className="ml-1 text-green-600 font-semibold">(Save 17%)</span>
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan) => {
            const { price, monthlyEquivalent } = getPrice(plan);
            const savings = getSavings(plan);
            const Icon = plan.icon;

            return (
              <div
                key={plan.id}
                className={`relative bg-white rounded-2xl shadow-lg border-2 transition-all hover:shadow-xl ${
                  plan.popular 
                    ? 'border-purple-200 ring-2 ring-purple-100' 
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-purple-600 text-white px-4 py-2 rounded-full text-sm font-medium">
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="p-8">
                  {/* Plan Header */}
                  <div className="text-center mb-6">
                    <div className={`w-16 h-16 mx-auto mb-4 rounded-2xl bg-${plan.color}-100 flex items-center justify-center`}>
                      <Icon className={`w-8 h-8 text-${plan.color}-600`} />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                    <p className="text-gray-600 text-sm">{plan.description}</p>
                  </div>

                  {/* Pricing */}
                  <div className="text-center mb-6">
                    <div className="flex items-baseline justify-center">
                      <span className="text-4xl font-bold text-gray-900">${monthlyEquivalent}</span>
                      <span className="text-gray-500 ml-1">/month</span>
                    </div>
                    {billingCycle === 'annual' && (
                      <div className="text-sm text-gray-600 mt-1">
                        ${price} billed annually
                        {savings && (
                          <span className="text-green-600 font-medium ml-1">
                            (Save {savings}%)
                          </span>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Features */}
                  <div className="space-y-3 mb-6">
                    {plan.features.map((feature, index) => (
                      <div key={index} className="flex items-center space-x-3">
                        <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                        <span className="text-gray-700 text-sm">{feature}</span>
                      </div>
                    ))}
                    
                    {plan.limitations.map((limitation, index) => (
                      <div key={index} className="flex items-center space-x-3 opacity-60">
                        <X className="w-5 h-5 text-gray-400 flex-shrink-0" />
                        <span className="text-gray-500 text-sm">{limitation}</span>
                      </div>
                    ))}
                  </div>

                  {/* CTA Button */}
                  <button
                    onClick={() => onSelectPlan(plan.id)}
                    className={`w-full py-3 px-4 rounded-lg font-medium transition-colors flex items-center justify-center space-x-2 ${
                      plan.popular
                        ? 'bg-purple-600 text-white hover:bg-purple-700'
                        : 'bg-gray-900 text-white hover:bg-gray-800'
                    }`}
                  >
                    <span>Get Started</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  {plan.id === 'enterprise' && (
                    <div className="mt-4 text-center">
                      <button className="text-sm text-gray-600 hover:text-gray-900">
                        Contact Sales for Custom Pricing
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* FAQ Section */}
        <div className="mt-16 text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-8">Frequently Asked Questions</h3>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="text-left">
              <h4 className="font-semibold text-gray-900 mb-2">Can I change plans anytime?</h4>
              <p className="text-gray-600 text-sm">
                Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately.
              </p>
            </div>
            <div className="text-left">
              <h4 className="font-semibold text-gray-900 mb-2">Is there a free trial?</h4>
              <p className="text-gray-600 text-sm">
                All plans include a 14-day free trial with full access to features.
              </p>
            </div>
            <div className="text-left">
              <h4 className="font-semibold text-gray-900 mb-2">What payment methods do you accept?</h4>
              <p className="text-gray-600 text-sm">
                We accept all major credit cards and support annual billing discounts.
              </p>
            </div>
            <div className="text-left">
              <h4 className="font-semibold text-gray-900 mb-2">Can I cancel anytime?</h4>
              <p className="text-gray-600 text-sm">
                Yes, cancel anytime. No long-term contracts or cancellation fees.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};