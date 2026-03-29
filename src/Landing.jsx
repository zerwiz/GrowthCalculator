import React from 'react';
import { TrendingUp, Calculator, BarChart3, Zap, Target, Shield } from 'lucide-react';

const Landing = ({ onGetStarted }) => {
  const THEME = {
    blue: '#B7D3FF',
    purple: '#C084FC',
    darkPurple: '#7C3AED',
    green: '#4ADE80',
    pink: '#F472B6',
    bg: 'bg-slate-950',
    card: 'bg-slate-900',
    border: 'border-slate-800',
    textMuted: 'text-slate-400',
  };

  const features = [
    {
      icon: Calculator,
      title: 'Precise Calculations',
      description: 'Advanced geometric mean formulas for accurate growth projections',
      color: THEME.blue
    },
    {
      icon: BarChart3,
      title: 'Visual Projections',
      description: 'Interactive graphs showing your wealth accumulation over time',
      color: THEME.green
    },
    {
      icon: Zap,
      title: 'Auto-Invest Mode',
      description: 'Compare continuous vs discrete compounding strategies',
      color: THEME.purple
    },
    {
      icon: Target,
      title: 'Milestone Tracking',
      description: 'Monitor progress toward 2x, 10x, halfway, and final goals',
      color: THEME.purple
    },
    {
      icon: Shield,
      title: 'Risk Analysis',
      description: 'Understand how win rates and loss percentages affect outcomes',
      color: THEME.pink
    },
    {
      icon: TrendingUp,
      title: 'Real-Time Updates',
      description: 'See calculations update instantly as you adjust parameters',
      color: THEME.green
    }
  ];

  return (
    <div className={`min-h-screen ${THEME.bg} text-slate-100 font-sans`}>
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 sm:pt-32 sm:pb-24">
          <div className="text-center">
            <div className="flex justify-center items-center gap-3 mb-6">
              <TrendingUp className="w-12 h-12 sm:w-16 sm:h-16 text-[#B7D3FF]" />
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#B7D3FF] via-[#C084FC] to-[#7C3AED]">
                Growth & Risk Simulator
              </h1>
            </div>
            <p className="mt-6 text-lg sm:text-xl text-slate-300 max-w-3xl mx-auto">
              Simulate compound investment growth with variable win/loss rates. 
              Calculate how long it takes to reach your financial goals using advanced compounding strategies.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={onGetStarted}
                className="px-8 py-4 bg-gradient-to-r from-[#C084FC] to-[#7C3AED] text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 text-lg"
              >
                Start Calculating
              </button>
              <a
                href="https://www.nordicglobalsolutions.com"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 border-2 border-[#C084FC] text-[#C084FC] font-semibold rounded-xl hover:bg-[#C084FC] hover:text-white transition-all duration-200 text-lg"
              >
                Learn More
              </a>
            </div>
            <div className="mt-4 flex justify-center">
              <button
                onClick={() => {
                  const element = document.getElementById('how-it-works');
                  if (element) {
                    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }
                }}
                className="px-6 py-3 text-[#C084FC] font-medium rounded-xl border border-[#C084FC] hover:bg-[#C084FC] hover:text-white transition-all duration-200 text-base"
              >
                How It Works
              </button>
            </div>
          </div>
        </div>

        {/* Gradient Background Effects */}
        <div className="absolute top-0 left-0 w-full h-full -z-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-[#C084FC] opacity-10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#B7D3FF] opacity-10 rounded-full blur-3xl"></div>
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Powerful Features
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Everything you need to model and visualize your investment strategy
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className={`${THEME.card} rounded-2xl p-6 border ${THEME.border} hover:border-slate-700 transition-all duration-200 hover:shadow-xl`}
              >
                <div className="flex items-center gap-4 mb-4">
                  <div
                    className="p-3 rounded-xl"
                    style={{ backgroundColor: `${feature.color}20` }}
                  >
                    <Icon className="w-6 h-6" style={{ color: feature.color }} />
                  </div>
                  <h3 className="text-xl font-semibold text-white">
                    {feature.title}
                  </h3>
                </div>
                <p className={`text-sm ${THEME.textMuted}`}>
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* How It Works Section */}
      <div id="how-it-works" className={`${THEME.card} border-t ${THEME.border} py-16 sm:py-24`}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              How It Works
            </h2>
            <p className={`text-lg ${THEME.textMuted} max-w-2xl mx-auto`}>
              A step-by-step guide to using the Growth & Risk Simulator
            </p>
          </div>

          <div className="space-y-12">
            {/* Step 1 */}
            <div className="flex flex-col md:flex-row gap-6 md:gap-8">
              <div className="flex-shrink-0">
                <div className="w-16 h-16 rounded-full bg-gradient-to-r from-[#C084FC] to-[#7C3AED] flex items-center justify-center text-white font-bold text-2xl shadow-lg">
                  1
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-semibold text-white mb-4">
                  Set Your Strategy
                </h3>
                <p className={`${THEME.textMuted} mb-4 text-base`}>
                  Configure your investment parameters to model your trading strategy:
                </p>
                <div className={`${THEME.bg} rounded-xl p-4 space-y-3 border ${THEME.border}`}>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full mt-2 flex-shrink-0" style={{ backgroundColor: THEME.blue }}></div>
                    <div>
                      <strong className="text-white">Initial Investment (€):</strong>
                      <p className={`${THEME.textMuted} text-sm mt-1`}>Your starting capital. This is the amount you begin with.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full mt-2 flex-shrink-0" style={{ backgroundColor: THEME.purple }}></div>
                    <div>
                      <strong className="text-white">Target Amount (€):</strong>
                      <p className={`${THEME.textMuted} text-sm mt-1`}>Your financial goal. The simulator calculates how long it takes to reach this amount.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full mt-2 flex-shrink-0" style={{ backgroundColor: THEME.green }}></div>
                    <div>
                      <strong className="text-white">Profit per Win (%):</strong>
                      <p className={`${THEME.textMuted} text-sm mt-1`}>The percentage gain you make on each winning trade (up to 50%).</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full mt-2 flex-shrink-0" style={{ backgroundColor: THEME.pink }}></div>
                    <div>
                      <strong className="text-white">Loss per Loss (%):</strong>
                      <p className={`${THEME.textMuted} text-sm mt-1`}>The percentage loss you take on each losing trade (up to 90%).</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full mt-2 flex-shrink-0" style={{ backgroundColor: THEME.green }}></div>
                    <div>
                      <strong className="text-white">Win Rate (%):</strong>
                      <p className={`${THEME.textMuted} text-sm mt-1`}>The percentage of trades that are profitable (0-100%). This determines how often you win vs lose.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full mt-2 flex-shrink-0" style={{ backgroundColor: THEME.blue }}></div>
                    <div>
                      <strong className="text-white">Hours per Trade:</strong>
                      <p className={`${THEME.textMuted} text-sm mt-1`}>How long each trading period lasts (9h, 24h, 48h, or custom). This affects how frequently you can trade.</p>
                    </div>
                  </div>
                </div>
                <p className={`${THEME.textMuted} mt-4 text-sm italic`}>
                  💡 <strong>Tip:</strong> The simulator uses geometric mean to calculate your effective period rate, accounting for both wins and losses in your strategy.
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="flex flex-col md:flex-row gap-6 md:gap-8">
              <div className="flex-shrink-0">
                <div className="w-16 h-16 rounded-full bg-gradient-to-r from-[#B7D3FF] to-[#C084FC] flex items-center justify-center text-white font-bold text-2xl shadow-lg">
                  2
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-semibold text-white mb-4">
                  Choose Compounding Mode
                </h3>
                <p className={`${THEME.textMuted} mb-4 text-base`}>
                  Select how profits are reinvested to see the impact on growth speed:
                </p>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className={`${THEME.bg} rounded-xl p-5 border ${THEME.border} border-slate-700`}>
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: THEME.blue }}></div>
                      <h4 className="text-lg font-semibold text-white">Standard Mode</h4>
                    </div>
                    <p className={`${THEME.textMuted} text-sm mb-3`}>
                      <strong className="text-white">Discrete Period Compounding</strong>
                    </p>
                    <ul className={`${THEME.textMuted} text-sm space-y-2 list-disc list-inside`}>
                      <li>Profits are locked until the end of each trade period</li>
                      <li>Compounds only when a period completes</li>
                      <li>Uses formula: <code className="text-xs bg-slate-800 px-1 rounded">A = P × (1+r)^n</code></li>
                      <li>More realistic for actual trading scenarios</li>
                    </ul>
                    <p className={`${THEME.textMuted} text-xs mt-3 italic`}>
                      Example: With 9h periods, you must wait 9 hours before reinvesting profits.
                    </p>
                  </div>
                  <div className={`${THEME.bg} rounded-xl p-5 border ${THEME.border} border-[#4ADE80]`}>
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: THEME.green }}></div>
                      <h4 className="text-lg font-semibold text-white">Auto-Invest Mode</h4>
                    </div>
                    <p className={`${THEME.textMuted} text-sm mb-3`}>
                      <strong className="text-white">Continuous Compounding</strong>
                    </p>
                    <ul className={`${THEME.textMuted} text-sm space-y-2 list-disc list-inside`}>
                      <li>Profits are reinvested immediately (theoretical maximum)</li>
                      <li>Compounds continuously throughout the day</li>
                      <li>Uses formula: <code className="text-xs bg-slate-800 px-1 rounded">A = P × e^(rt)</code></li>
                      <li>Always faster than Standard mode</li>
                    </ul>
                    <p className={`${THEME.textMuted} text-xs mt-3 italic`}>
                      Example: With 9h periods, profits compound continuously, reaching goals faster.
                    </p>
                  </div>
                </div>
                <p className={`${THEME.textMuted} mt-4 text-sm`}>
                  <strong className="text-white">Key Difference:</strong> Auto-Invest uses continuous compounding (e^rt), which is mathematically faster than discrete compounding ((1+r)^n) because e^x {'>'} 1+x for all x {'>'} 0.
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="flex flex-col md:flex-row gap-6 md:gap-8">
              <div className="flex-shrink-0">
                <div className="w-16 h-16 rounded-full bg-gradient-to-r from-[#4ADE80] to-[#B7D3FF] flex items-center justify-center text-white font-bold text-2xl shadow-lg">
                  3
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-semibold text-white mb-4">
                  Analyze Results
                </h3>
                <p className={`${THEME.textMuted} mb-4 text-base`}>
                  Review comprehensive projections and detailed calculations:
                </p>
                <div className={`${THEME.bg} rounded-xl p-4 space-y-4 border ${THEME.border}`}>
                  <div>
                    <strong className="text-white text-lg">📊 Time to Target</strong>
                    <p className={`${THEME.textMuted} text-sm mt-1`}>
                      See exactly how many days it will take to reach your target amount. Compare this between Standard and Auto-Invest modes.
                    </p>
                  </div>
                  <div>
                    <strong className="text-white text-lg">📈 Projection Curve</strong>
                    <p className={`${THEME.textMuted} text-sm mt-1`}>
                      An animated graph showing your wealth accumulation over time. The curve shape differs between compounding modes - Auto-Invest shows a steeper curve (faster growth).
                    </p>
                  </div>
                  <div>
                    <strong className="text-white text-lg">🎯 Milestones</strong>
                    <p className={`${THEME.textMuted} text-sm mt-1`}>
                      Track progress toward key goals:
                      <ul className="list-disc list-inside mt-2 space-y-1 ml-4">
                        <li><strong className="text-white">2x Money:</strong> When you double your initial investment</li>
                        <li><strong className="text-white">10x Money:</strong> When you reach 10 times your starting amount</li>
                        <li><strong className="text-white">Halfway:</strong> The midpoint to your target</li>
                        <li><strong className="text-white">Goal:</strong> Your final target amount</li>
                      </ul>
                    </p>
                  </div>
                  <div>
                    <strong className="text-white text-lg">🔢 Calculation Details</strong>
                    <p className={`${THEME.textMuted} text-sm mt-1`}>
                      View the complete mathematical breakdown:
                      <ul className="list-disc list-inside mt-2 space-y-1 ml-4">
                        <li><strong className="text-white">Period Rate:</strong> Effective return per trade period (using geometric mean)</li>
                        <li><strong className="text-white">Trades per Day:</strong> Number of trading opportunities in 24 hours</li>
                        <li><strong className="text-white">Daily Rate:</strong> Effective daily growth rate (differs between modes)</li>
                        <li><strong className="text-white">Formula Display:</strong> See the exact formulas used for your calculations</li>
                        <li><strong className="text-white">Verification:</strong> Confirm the calculations reach your target amount</li>
                      </ul>
                    </p>
                  </div>
                </div>
                <p className={`${THEME.textMuted} mt-4 text-sm`}>
                  <strong className="text-white">💡 Pro Tip:</strong> Toggle between Standard and Auto-Invest modes to see how reinvestment frequency affects your timeline. All calculations update in real-time as you adjust parameters.
                </p>
              </div>
            </div>
          </div>

          {/* CTA Button */}
          <div className="text-center mt-12">
            <button
              onClick={onGetStarted}
              className="px-10 py-5 bg-gradient-to-r from-[#C084FC] to-[#7C3AED] text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 text-xl"
            >
              Start Using the Calculator
            </button>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 text-center">
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
          Ready to Start?
        </h2>
        <p className={`text-lg ${THEME.textMuted} mb-8 max-w-2xl mx-auto`}>
          Begin modeling your investment strategy and see how compound growth can help you reach your financial goals.
        </p>
        <button
          onClick={onGetStarted}
          className="px-10 py-5 bg-gradient-to-r from-[#C084FC] to-[#7C3AED] text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 text-xl"
        >
          Launch Calculator
        </button>
      </div>

      {/* Footer */}
      <footer className={`border-t ${THEME.border} py-8`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className={`text-sm ${THEME.textMuted}`}>
            Made by{' '}
            <a
              href="https://www.nordicglobalsolutions.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#C084FC] hover:text-[#A855F7] transition-colors underline"
            >
              www.nordicglobalsolutions.com
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
