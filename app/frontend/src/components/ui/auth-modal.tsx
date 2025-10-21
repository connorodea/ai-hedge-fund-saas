import React, { useState } from 'react';
import { X, Mail, Lock, User, CreditCard } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  mode: 'signin' | 'signup' | 'pricing';
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, mode: initialMode }) => {
  const [mode, setMode] = useState(initialMode);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [selectedPlan, setSelectedPlan] = useState('professional');

  if (!isOpen) return null;

  const plans = [
    {
      id: 'starter',
      name: 'Starter',
      price: 29,
      features: ['5 analyses/month', 'Basic AI insights', 'Email support']
    },
    {
      id: 'professional', 
      name: 'Professional',
      price: 99,
      features: ['Unlimited analyses', 'All AI agents', 'Advanced backtesting', 'Priority support'],
      popular: true
    },
    {
      id: 'enterprise',
      name: 'Enterprise', 
      price: 299,
      features: ['Custom AI models', 'API access', 'White-label options', 'Dedicated support']
    }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle authentication/signup logic here
    console.log({ mode, email, password, name, selectedPlan });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl p-6 w-full max-w-md mx-4 relative">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
        >
          <X className="w-5 h-5" />
        </button>

        {mode === 'pricing' ? (
          <div>
            <h2 className="text-2xl font-bold mb-6">Choose Your Plan</h2>
            <div className="space-y-4">
              {plans.map((plan) => (
                <div 
                  key={plan.id}
                  className={`border rounded-lg p-4 cursor-pointer transition-colors ${
                    selectedPlan === plan.id 
                      ? 'border-blue-600 bg-blue-50' 
                      : 'border-gray-200 hover:border-gray-300'
                  } ${plan.popular ? 'relative' : ''}`}
                  onClick={() => setSelectedPlan(plan.id)}
                >
                  {plan.popular && (
                    <div className="absolute -top-2 left-4">
                      <span className="bg-blue-600 text-white px-2 py-1 rounded text-xs">Popular</span>
                    </div>
                  )}
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="font-semibold">{plan.name}</h3>
                    <div className="text-2xl font-bold">${plan.price}<span className="text-sm text-gray-500">/mo</span></div>
                  </div>
                  <ul className="text-sm text-gray-600 space-y-1">
                    {plan.features.map((feature, index) => (
                      <li key={index}>• {feature}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="mt-6 space-y-3">
              <button 
                onClick={() => setMode('signup')}
                className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Continue to Signup
              </button>
              <p className="text-center text-sm text-gray-500">
                Already have an account? 
                <button 
                  onClick={() => setMode('signin')}
                  className="text-blue-600 hover:underline ml-1"
                >
                  Sign in
                </button>
              </p>
            </div>
          </div>
        ) : (
          <div>
            <h2 className="text-2xl font-bold mb-6">
              {mode === 'signin' ? 'Welcome Back' : 'Get Started'}
            </h2>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              {mode === 'signup' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Enter your name"
                      required
                    />
                  </div>
                </div>
              )}
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter your email"
                    required
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter your password"
                    required
                  />
                </div>
              </div>

              {mode === 'signup' && (
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <CreditCard className="w-5 h-5 text-gray-500" />
                    <span className="text-sm font-medium">Selected Plan:</span>
                  </div>
                  <div className="mt-1 text-sm text-gray-600">
                    {plans.find(p => p.id === selectedPlan)?.name} - $
                    {plans.find(p => p.id === selectedPlan)?.price}/month
                  </div>
                </div>
              )}
              
              <button 
                type="submit"
                className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors"
              >
                {mode === 'signin' ? 'Sign In' : 'Start Free Trial'}
              </button>
            </form>
            
            <div className="mt-4 text-center">
              <p className="text-sm text-gray-500">
                {mode === 'signin' ? "Don't have an account?" : 'Already have an account?'}
                <button 
                  onClick={() => setMode(mode === 'signin' ? 'signup' : 'signin')}
                  className="text-blue-600 hover:underline ml-1"
                >
                  {mode === 'signin' ? 'Sign up' : 'Sign in'}
                </button>
              </p>
            </div>

            {mode === 'signup' && (
              <p className="text-xs text-gray-400 text-center mt-4">
                By signing up, you agree to our Terms of Service and Privacy Policy.
                Free trial for 14 days, then ${plans.find(p => p.id === selectedPlan)?.price}/month.
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};