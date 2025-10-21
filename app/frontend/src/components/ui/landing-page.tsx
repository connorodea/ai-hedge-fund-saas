import React from 'react';
import { ArrowRight, BarChart3, Brain, Shield, Zap } from 'lucide-react';

interface LandingPageProps {
  onGetStarted: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onGetStarted }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100">
      {/* Header */}
      <header className="border-b bg-white/50 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Brain className="w-8 h-8 text-blue-600" />
            <span className="text-xl font-bold text-gray-900">AI Hedge Fund</span>
          </div>
          <div className="flex items-center space-x-4">
            <button className="text-gray-600 hover:text-gray-900 px-4 py-2">
              Sign In
            </button>
            <button 
              onClick={onGetStarted}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Get Started
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-4 py-20">
        <div className="text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            AI-Powered Investment
            <span className="text-blue-600 block">Decisions Made Simple</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Harness the collective wisdom of legendary investors through AI. 
            Make informed decisions with insights from Warren Buffett, Peter Lynch, and more.
          </p>
          <div className="flex justify-center space-x-4">
            <button 
              onClick={onGetStarted}
              className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
            >
              <span>Start Free Trial</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button className="border border-gray-300 text-gray-700 px-8 py-3 rounded-lg hover:bg-gray-50 transition-colors">
              Watch Demo
            </button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-xl shadow-sm border">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
              <Brain className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">AI-Powered Analysis</h3>
            <p className="text-gray-600">
              Access insights from 18 legendary investor AI agents, each with unique strategies and perspectives.
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
              <BarChart3 className="w-6 h-6 text-green-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Real-time Backtesting</h3>
            <p className="text-gray-600">
              Test strategies against historical data with our comprehensive backtesting engine.
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
              <Shield className="w-6 h-6 text-purple-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Risk Management</h3>
            <p className="text-gray-600">
              Advanced risk assessment and portfolio optimization to protect your investments.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Preview */}
      <section className="max-w-4xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Simple, Transparent Pricing</h2>
          <p className="text-gray-600">Choose the plan that works for you</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl shadow-sm border">
            <h3 className="text-lg font-semibold mb-2">Starter</h3>
            <div className="text-3xl font-bold mb-4">$29<span className="text-lg text-gray-500">/mo</span></div>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>• 5 portfolio analyses/month</li>
              <li>• Basic AI insights</li>
              <li>• Email support</li>
            </ul>
          </div>
          <div className="bg-blue-50 p-6 rounded-xl shadow-sm border border-blue-200 relative">
            <div className="absolute -top-2 left-1/2 transform -translate-x-1/2">
              <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-xs">Popular</span>
            </div>
            <h3 className="text-lg font-semibold mb-2">Professional</h3>
            <div className="text-3xl font-bold mb-4">$99<span className="text-lg text-gray-500">/mo</span></div>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>• Unlimited analyses</li>
              <li>• All AI agents</li>
              <li>• Advanced backtesting</li>
              <li>• Priority support</li>
            </ul>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border">
            <h3 className="text-lg font-semibold mb-2">Enterprise</h3>
            <div className="text-3xl font-bold mb-4">$299<span className="text-lg text-gray-500">/mo</span></div>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>• Custom AI models</li>
              <li>• API access</li>
              <li>• White-label options</li>
              <li>• Dedicated support</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-white">
        <div className="max-w-6xl mx-auto px-4 py-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Brain className="w-6 h-6 text-blue-600" />
              <span className="font-semibold text-gray-900">AI Hedge Fund</span>
            </div>
            <div className="text-sm text-gray-500">
              © 2024 AI Hedge Fund. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};