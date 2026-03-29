import React, { useState, useMemo, useRef, useEffect } from 'react';
import { TrendingUp, Clock, AlertTriangle, DollarSign, Calendar, RefreshCcw, Activity, Repeat } from 'lucide-react';
import { calculateResults } from './calculations';
import Landing from './Landing';

const CompoundingCalculator = () => {
  // State for showing landing page
  const [showLanding, setShowLanding] = useState(true);
  
  // State for inputs
  const [initialInvestment, setInitialInvestment] = useState(100);
  const [targetAmount, setTargetAmount] = useState(100000);
  const [profitPercent, setProfitPercent] = useState(1.76);
  const [lossPercent, setLossPercent] = useState(1.76); 
  const [winRate, setWinRate] = useState(100); 
  const [hoursPerPeriod, setHoursPerPeriod] = useState(9);
  const [tradesPerDay, setTradesPerDay] = useState(24 / 9); // Default calculated from hoursPerPeriod
  const [autoInvest, setAutoInvest] = useState(false);
  const pathRef = useRef(null);
  const fillRef = useRef(null);
  const [pathLength, setPathLength] = useState(0);
  const [gradientId] = useState(() => `gradient-${Math.random().toString(36).substr(2, 9)}`);
  const [fillGradientId] = useState(() => `fillGradient-${Math.random().toString(36).substr(2, 9)}`);

  // Vibrant Multi-Color Palette - Matching dashboard colors
  const THEME = {
    blue: '#B7D3FF',   // Time / Initial
    purple: '#C084FC', // Target / Wealth
    green: '#4ADE80',  // Profit / Success
    pink: '#F472B6',   // Loss / Risk
    bg: 'bg-slate-950',
    card: 'bg-slate-900',
    border: 'border-slate-800',
    inputBg: 'bg-slate-950',
    textMuted: 'text-slate-400',
  };

  // Calculation logic - using external calculation system
  const results = useMemo(() => {
    return calculateResults({
      initialInvestment,
      targetAmount,
      profitPercent,
      lossPercent,
      winRate,
      hoursPerPeriod,
      tradesPerDay,
      autoInvest
    });
  }, [initialInvestment, targetAmount, profitPercent, lossPercent, winRate, hoursPerPeriod, tradesPerDay, autoInvest]);

  const formatMoney = (val) => {
    if (!isFinite(val)) return '∞';
    return new Intl.NumberFormat('en-IE', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(val);
  };

  // Calculate path length and trigger animation when results change
  useEffect(() => {
    if (pathRef.current && results?.dataPoints && results.dataPoints.length > 0) {
      // Wait for next frame to ensure path is rendered
      requestAnimationFrame(() => {
        if (pathRef.current) {
          const length = pathRef.current.getTotalLength();
          if (length > 0 && isFinite(length)) {
            setPathLength(length);
            // Reset animation - use single value for continuous line
            pathRef.current.style.strokeDasharray = `${length} ${length}`;
            pathRef.current.style.strokeDashoffset = `${length}`;
            pathRef.current.style.transition = 'none';
            
            // Trigger animation after a brief delay
            const timeoutId = setTimeout(() => {
              if (pathRef.current) {
                pathRef.current.style.transition = 'stroke-dashoffset 2s ease-out';
                pathRef.current.style.strokeDashoffset = '0';
              }
            }, 200);
            
            return () => clearTimeout(timeoutId);
          }
        }
      });
    }
    
    if (fillRef.current && results?.dataPoints && results.dataPoints.length > 0) {
      fillRef.current.style.opacity = '0';
      fillRef.current.style.transition = 'none';
      const timeoutId = setTimeout(() => {
        if (fillRef.current) {
          fillRef.current.style.transition = 'opacity 1s ease-in 1.5s';
          fillRef.current.style.opacity = '1';
        }
      }, 200);
      
      return () => clearTimeout(timeoutId);
    }
  }, [results?.dataPoints, results?.totalDays, autoInvest, initialInvestment, targetAmount]);

  // Show landing page first
  if (showLanding) {
    return <Landing onGetStarted={() => setShowLanding(false)} />;
  }

  return (
    <div className={`min-h-screen ${THEME.bg} text-slate-100 font-sans p-3 sm:p-4 md:p-8`}>
      <div className="max-w-6xl mx-auto space-y-4 sm:space-y-6">
        
        {/* Header */}
        <header className={`${THEME.card} rounded-xl sm:rounded-2xl shadow-lg p-4 sm:p-6 border ${THEME.border} flex flex-col md:flex-row justify-between items-start md:items-center gap-3 sm:gap-4`}>
          <div className="flex-1 min-w-0">
            <h1 className="text-xl sm:text-2xl font-bold flex items-center gap-2 sm:gap-3 bg-clip-text text-transparent bg-gradient-to-r from-[#B7D3FF] via-[#C084FC] to-[#7C3AED]">
              <TrendingUp className="w-6 h-6 sm:w-8 sm:h-8 text-[#B7D3FF] flex-shrink-0" />
              <span className="break-words">Growth & Risk Simulator</span>
            </h1>
            <p className={`${THEME.textMuted} mt-1 text-xs sm:text-sm`}>Simulate compounding with <span style={{color: THEME.green}}>gains</span>, <span style={{color: THEME.pink}}>risks</span>, and <span style={{color: THEME.purple}}>goals</span>.</p>
          </div>
          {results && (
            <div 
                className="w-full md:w-auto px-4 sm:px-6 py-2.5 sm:py-3 rounded-xl text-center md:text-right border transition-colors duration-300 mt-2 md:mt-0"
                style={{ 
                    backgroundColor: results.isProfitable ? 'rgba(74, 222, 128, 0.1)' : 'rgba(244, 114, 182, 0.1)',
                    borderColor: results.isProfitable ? THEME.green : THEME.pink
                }}
            >
              <div 
                className="text-xs sm:text-sm font-semibold uppercase tracking-wider"
                style={{ color: results.isProfitable ? THEME.green : THEME.pink }}
              >
                {results.isProfitable ? 'Time to Target' : 'Strategy Failure'}
              </div>
              <div 
                className="text-2xl sm:text-3xl font-extrabold mt-1"
                style={{ color: results.isProfitable ? THEME.green : THEME.pink }}
              >
                {results.isProfitable 
                  ? (isFinite(results.totalDays) ? `${Math.ceil(results.totalDays)} Days` : '∞ Days')
                  : 'Bankruptcy'}
              </div>
            </div>
          )}
        </header>

        <div className="grid md:grid-cols-12 gap-4 sm:gap-6">
          
          {/* Controls Panel */}
          <div className="md:col-span-4 space-y-4 sm:space-y-6">
            <div className={`${THEME.card} rounded-xl sm:rounded-2xl shadow-lg border ${THEME.border} p-4 sm:p-6 space-y-4 sm:space-y-6`}>
              <h2 className={`font-semibold text-base sm:text-lg flex items-center gap-2 border-b ${THEME.border} pb-2 sm:pb-3 text-slate-200`}>
                <RefreshCcw className="w-4 h-4 sm:w-5 sm:h-5 text-slate-500" />
                Strategy Setup
              </h2>

              <div className="space-y-4 sm:space-y-6">
                
                {/* Money Section - Blue & Purple */}
                <div className="grid grid-cols-2 gap-3 sm:gap-4">
                  <div>
                    <label className={`block text-xs font-bold mb-1.5 sm:mb-1 uppercase`} style={{ color: THEME.blue }}>Start (€)</label>
                    <input
                      type="number"
                      min="1"
                      max="1000000000"
                      step="1"
                      value={initialInvestment}
                      onChange={(e) => {
                        const val = Number(e.target.value);
                        if (!isNaN(val) && val > 0) {
                          setInitialInvestment(val);
                        } else if (e.target.value === '') {
                          setInitialInvestment(0);
                        }
                      }}
                      onBlur={(e) => {
                        if (initialInvestment <= 0) setInitialInvestment(100);
                      }}
                      className={`w-full pl-3 pr-3 py-2.5 sm:py-2 ${THEME.inputBg} border ${THEME.border} rounded-lg focus:ring-2 outline-none font-mono text-base sm:text-sm transition-all text-white touch-manipulation`}
                      style={{ borderColor: 'rgba(183, 211, 255, 0.3)', boxShadow: `0 0 10px -5px ${THEME.blue}`, WebkitAppearance: 'none' }}
                    />
                  </div>
                  <div>
                    <label className={`block text-xs font-bold mb-1.5 sm:mb-1 uppercase`} style={{ color: THEME.purple }}>Target (€)</label>
                    <input
                      type="number"
                      min="1"
                      max="1000000000"
                      step="1"
                      value={targetAmount}
                      onChange={(e) => {
                        const val = Number(e.target.value);
                        if (!isNaN(val) && val > 0) {
                          setTargetAmount(val);
                        } else if (e.target.value === '') {
                          setTargetAmount(0);
                        }
                      }}
                      onBlur={(e) => {
                        if (targetAmount <= 0) setTargetAmount(100000);
                        if (targetAmount <= initialInvestment) setTargetAmount(initialInvestment * 2);
                      }}
                      className={`w-full pl-3 pr-3 py-2.5 sm:py-2 ${THEME.inputBg} border ${THEME.border} rounded-lg focus:ring-2 outline-none font-mono text-base sm:text-sm transition-all text-white touch-manipulation`}
                      style={{ borderColor: 'rgba(192, 132, 252, 0.3)', boxShadow: `0 0 10px -5px ${THEME.purple}`, WebkitAppearance: 'none' }}
                    />
                  </div>
                </div>

                {/* Profit/Loss Section - Green & Pink */}
                <div className="space-y-4 sm:space-y-5 pt-2">
                   <div>
                    <div className="flex justify-between items-center mb-2.5 sm:mb-2">
                      <label className="text-sm sm:text-sm font-medium text-slate-300">Profit per Win</label>
                      <div className="flex items-center gap-2">
                        <input
                          type="number"
                          min="0.1"
                          max="50"
                          step="0.01"
                          value={profitPercent}
                          onChange={(e) => {
                            const val = Number(e.target.value);
                            if (!isNaN(val) && val >= 0.1 && val <= 50) {
                              setProfitPercent(val);
                            }
                          }}
                          className={`w-16 py-1 px-2 text-center text-xs border ${THEME.border} rounded-lg ${THEME.inputBg} text-slate-300 focus:outline-none focus:border-slate-600 touch-manipulation`}
                          style={{ WebkitAppearance: 'none' }}
                        />
                        <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-slate-800" style={{ color: THEME.green }}>%</span>
                      </div>
                    </div>
                    <input
                      type="range" min="0.1" max="50" step="0.01"
                      value={profitPercent}
                      onChange={(e) => setProfitPercent(Number(e.target.value))}
                      className="w-full h-2 sm:h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer touch-manipulation"
                      style={{ accentColor: THEME.green }}
                    />
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-2.5 sm:mb-2">
                      <label className="text-sm sm:text-sm font-medium text-slate-300">
                        Loss per Loss
                        {winRate === 100 && (
                          <span className="ml-1 text-xs text-slate-500" title="Loss percentage doesn't affect calculations when win rate is 100%">
                            (not used)
                          </span>
                        )}
                      </label>
                      <div className="flex items-center gap-2">
                        <input
                          type="number"
                          min="0.1"
                          max="90"
                          step="0.01"
                          value={lossPercent}
                          onChange={(e) => {
                            const val = Number(e.target.value);
                            if (!isNaN(val) && val >= 0.1 && val <= 90) {
                              setLossPercent(val);
                            }
                          }}
                          className={`w-16 py-1 px-2 text-center text-xs border ${THEME.border} rounded-lg ${THEME.inputBg} text-slate-300 focus:outline-none focus:border-slate-600 touch-manipulation ${winRate === 100 ? 'opacity-50' : ''}`}
                          style={{ WebkitAppearance: 'none' }}
                          disabled={winRate === 100}
                          title={winRate === 100 ? "Loss percentage doesn't affect calculations when win rate is 100%" : ""}
                        />
                        <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-slate-800" style={{ color: THEME.pink }}>%</span>
                      </div>
                    </div>
                    <input
                      type="range" min="0.1" max="90" step="0.01"
                      value={lossPercent}
                      onChange={(e) => setLossPercent(Number(e.target.value))}
                      className={`w-full h-2 sm:h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer touch-manipulation ${winRate === 100 ? 'opacity-50' : ''}`}
                      style={{ accentColor: THEME.pink }}
                      disabled={winRate === 100}
                      title={winRate === 100 ? "Loss percentage doesn't affect calculations when win rate is 100%" : ""}
                    />
                    {winRate === 100 && (
                      <div className="mt-1 text-xs text-slate-500 italic">
                        Loss percentage has no effect when win rate is 100%
                      </div>
                    )}
                  </div>
                  
                  {/* Win Rate Slider */}
                  <div>
                     <div className="flex justify-between items-center mb-2.5 sm:mb-2">
                      <label className="text-sm sm:text-sm font-medium text-slate-300">Win Rate</label>
                      <div className="flex items-center gap-2">
                        <input
                          type="number"
                          min="1"
                          max="100"
                          step="1"
                          value={winRate}
                          onChange={(e) => {
                            const val = Number(e.target.value);
                            if (!isNaN(val) && val >= 1 && val <= 100) {
                              setWinRate(val);
                            }
                          }}
                          className={`w-16 py-1 px-2 text-center text-xs border ${THEME.border} rounded-lg ${THEME.inputBg} text-slate-300 focus:outline-none focus:border-slate-600 touch-manipulation`}
                          style={{ WebkitAppearance: 'none' }}
                        />
                        <span className={`text-xs font-mono px-2 py-0.5 rounded font-bold bg-slate-800`} style={{ color: winRate >= 50 ? THEME.green : THEME.pink }}>
                          %
                        </span>
                      </div>
                    </div>
                    <input
                      type="range" min="1" max="100" step="1"
                      value={winRate}
                      onChange={(e) => setWinRate(Number(e.target.value))}
                      className="w-full h-2 sm:h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer touch-manipulation"
                      style={{ accentColor: winRate >= 50 ? THEME.green : THEME.pink }}
                    />
                  </div>

                   <div>
                    <label className={`block text-sm font-medium ${THEME.textMuted} mb-2`}>Hours per Trade</label>
                    <div className="flex gap-2">
                        {[9, 24, 48].map(h => (
                            <button
                                key={h}
                                onClick={() => {
                                  setHoursPerPeriod(h);
                                  setTradesPerDay(24 / h);
                                }}
                                className={`flex-1 py-2.5 sm:py-2 rounded-lg text-xs font-bold transition-all border touch-manipulation min-h-[44px] ${hoursPerPeriod === h ? 'bg-slate-800 border-slate-600 shadow-md' : 'bg-transparent border-slate-800 active:bg-slate-900 text-slate-500'}`}
                                style={{ color: hoursPerPeriod === h ? THEME.blue : '' }}
                            >
                                {h}h
                            </button>
                        ))}
                         <input 
                            type="number" 
                            min="0.1"
                            max="168"
                            step="0.1"
                            value={hoursPerPeriod}
                            onChange={(e) => {
                              const val = Number(e.target.value);
                              if (!isNaN(val) && val > 0 && val <= 168) {
                                setHoursPerPeriod(val);
                                setTradesPerDay(24 / val);
                              }
                            }}
                            onBlur={(e) => {
                              if (hoursPerPeriod <= 0 || isNaN(hoursPerPeriod)) {
                                setHoursPerPeriod(9);
                                setTradesPerDay(24 / 9);
                              }
                            }}
                            className={`w-16 sm:w-16 py-2 sm:py-1.5 px-2 text-center text-xs sm:text-xs border ${THEME.border} rounded-lg ${THEME.inputBg} text-slate-300 focus:outline-none focus:border-slate-600 touch-manipulation min-h-[44px]`}
                            style={{ WebkitAppearance: 'none' }}
                        />
                    </div>
                  </div>

                  <div>
                    <label className={`block text-sm font-medium ${THEME.textMuted} mb-2`}>Trades per Day</label>
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        min="0.1"
                        max="100"
                        step="0.01"
                        value={tradesPerDay}
                        onChange={(e) => {
                          const val = Number(e.target.value);
                          if (!isNaN(val) && val > 0 && val <= 100) {
                            setTradesPerDay(val);
                            setHoursPerPeriod(24 / val);
                          }
                        }}
                        onBlur={(e) => {
                          if (tradesPerDay <= 0 || isNaN(tradesPerDay)) {
                            setTradesPerDay(24 / 9);
                            setHoursPerPeriod(9);
                          }
                        }}
                        className={`w-full py-2.5 sm:py-2 px-3 ${THEME.inputBg} border ${THEME.border} rounded-lg focus:ring-2 outline-none font-mono text-base sm:text-sm transition-all text-white touch-manipulation`}
                        style={{ borderColor: 'rgba(183, 211, 255, 0.3)', boxShadow: `0 0 10px -5px ${THEME.blue}`, WebkitAppearance: 'none' }}
                      />
                      <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-slate-800" style={{ color: THEME.blue }}>/day</span>
                    </div>
                    <p className={`text-xs ${THEME.textMuted} mt-1`}>
                      Calculated from Hours per Trade: {hoursPerPeriod > 0 ? (24 / hoursPerPeriod).toFixed(2) : '—'} trades/day
                    </p>
                  </div>

                  {/* Auto-Invest Toggle */}
                  <div className="pt-2 border-t border-slate-800">
                    <label className="flex items-center justify-between cursor-pointer group">
                      <div className="flex items-center gap-2">
                        <Repeat className={`w-4 h-4 transition-colors ${autoInvest ? 'text-[#4ADE80]' : 'text-slate-500'}`} />
                        <div>
                          <div className="text-sm font-medium text-slate-200">Auto-Invest Daily</div>
                          <div className="text-xs text-slate-500">Reinvest profits every day</div>
                        </div>
                      </div>
                      <div className="relative">
                        <input
                          type="checkbox"
                          checked={autoInvest}
                          onChange={(e) => setAutoInvest(e.target.checked)}
                          className="sr-only"
                        />
                        <div
                          className={`w-12 h-6 rounded-full transition-all duration-300 ease-in-out ${
                            autoInvest ? 'bg-[#4ADE80]' : 'bg-slate-700'
                          }`}
                        >
                          <div
                            className={`w-5 h-5 bg-white rounded-full shadow-md transform transition-transform duration-300 ease-in-out mt-0.5 ${
                              autoInvest ? 'translate-x-6' : 'translate-x-0.5'
                            }`}
                          />
                        </div>
                      </div>
                    </label>
                    {autoInvest && (
                      <div className="mt-2 p-2 rounded-lg bg-slate-800/50 border border-slate-700">
                        <p className="text-xs text-slate-400">
                          <span style={{ color: THEME.green }} className="font-semibold">Faster growth:</span> Profits are reinvested daily instead of waiting for trade periods to complete.
                        </p>
                      </div>
                    )}
                  </div>
                </div>

              </div>
            </div>

            {/* Daily Growth Card */}
            {results && (
                <div 
                    className="rounded-xl sm:rounded-2xl p-4 sm:p-5 border shadow-lg"
                    style={{ 
                        backgroundColor: THEME.card, 
                        borderColor: results.isProfitable ? 'rgba(74, 222, 128, 0.2)' : 'rgba(244, 114, 182, 0.2)'
                    }}
                >
                    <div className="flex items-center gap-2 mb-2 font-semibold text-xs sm:text-sm uppercase tracking-wide opacity-80" style={{ color: results.isProfitable ? THEME.green : THEME.pink }}>
                        <Activity className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                        {autoInvest ? 'Daily Compounding Rate' : 'Effective Daily Growth'}
                    </div>
                    <div className="text-xl sm:text-2xl font-bold text-white">
                        {isFinite(results.effectiveDailyRate) && results.effectiveDailyRate > 0 
                          ? (results.effectiveDailyRate * 100).toFixed(2) 
                          : '0.00'}% <span className={`text-xs sm:text-sm font-normal ${THEME.textMuted}`}>/ day</span>
                    </div>
                    {autoInvest && (
                        <div className="mt-2 text-xs text-slate-400 flex items-center gap-1">
                            <Repeat className="w-3 h-3" style={{ color: THEME.green }} />
                            <span>Profits reinvested daily</span>
                        </div>
                    )}
                    {/* Back to Landing Button */}
                    <div className="mt-4 pt-4 border-t border-slate-800">
                        <button
                            onClick={() => setShowLanding(true)}
                            className="w-full py-2 px-4 text-xs font-medium text-white border rounded-lg transition-all duration-200"
                            style={{
                                backgroundColor: 'rgba(192, 132, 252, 0.1)',
                                borderColor: '#C084FC',
                                color: '#C084FC'
                            }}
                            onMouseEnter={(e) => {
                                e.target.style.backgroundColor = '#C084FC';
                                e.target.style.color = 'white';
                            }}
                            onMouseLeave={(e) => {
                                e.target.style.backgroundColor = 'rgba(192, 132, 252, 0.1)';
                                e.target.style.color = '#C084FC';
                            }}
                        >
                            ← Back to Landing Page
                        </button>
                    </div>
                    {/* Footer */}
                    <div className="mt-3 pt-3 border-t border-slate-800">
                        <p className={`text-xs ${THEME.textMuted} text-center`}>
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
                </div>
            )}

          </div>

          {/* Visualization Panel */}
          <div className="md:col-span-8 space-y-4 sm:space-y-6">
            
            {/* Chart Area */}
            <div className={`${THEME.card} rounded-xl sm:rounded-2xl shadow-lg border ${THEME.border} p-4 sm:p-6 min-h-[300px] sm:min-h-[400px] flex flex-col relative overflow-hidden`}>
              <h2 className={`font-semibold text-base sm:text-lg mb-4 sm:mb-6 flex items-center gap-2 text-slate-200`}>
                <Calendar className="w-4 h-4 sm:w-5 sm:h-5 text-slate-500" />
                Projection Curve
              </h2>
              
              {results && results.isProfitable && results.dataPoints.length > 0 ? (
                <div className="flex-1 w-full relative z-10" key={`chart-${autoInvest}-${initialInvestment}-${targetAmount}`}>
                    <svg className="w-full h-48 sm:h-64 overflow-visible" viewBox="0 0 100 100" preserveAspectRatio="none">
                        
                        {/* Gradient Definition - Unique IDs for production */}
                        <defs>
                            <linearGradient id={gradientId} x1="0" x2="1" y1="0" y2="0">
                                <stop offset="0%" stopColor={THEME.blue} />
                                <stop offset="50%" stopColor={THEME.green} />
                                <stop offset="100%" stopColor={THEME.purple} />
                            </linearGradient>
                            <linearGradient id={fillGradientId} x1="0" x2="0" y1="0" y2="1">
                                <stop offset="0%" stopColor={THEME.purple} stopOpacity="0.2" />
                                <stop offset="100%" stopColor={THEME.blue} stopOpacity="0" />
                            </linearGradient>
                        </defs>

                        {/* Grid */}
                        {[0, 25, 50, 75, 100].map(y => (
                             <line key={y} x1="0" y1={y} x2="100" y2={y} stroke="#1e293b" strokeWidth="0.5" vectorEffect="non-scaling-stroke" />
                        ))}
                        
                        {/* Curve Stroke (Multi-color) - Single continuous path */}
                        <path
                            key={`path-${autoInvest}-${results.totalDays}`}
                            ref={pathRef}
                            d={(() => {
                              try {
                                if (!results.dataPoints || results.dataPoints.length === 0) return 'M 0,100';
                                
                                // Filter and validate all points first
                                const validPoints = results.dataPoints
                                  .map((pt, i) => {
                                    if (!pt || !isFinite(pt.amount) || pt.amount <= 0 || !isFinite(targetAmount) || targetAmount <= 0) return null;
                                    const maxIndex = results.dataPoints.length - 1;
                                    const x = maxIndex > 0 ? Math.max(0, Math.min(100, (i / maxIndex) * 100)) : 0;
                                    const yPercent = Math.max(0, Math.min(100, ((pt.amount / targetAmount) * 100)));
                                    const y = Math.max(0, Math.min(100, 100 - yPercent));
                                    if (!isFinite(x) || !isFinite(y)) return null;
                                    return { x, y };
                                  })
                                  .filter(p => p !== null);
                                
                                if (validPoints.length === 0) return 'M 0,100';
                                
                                // Build single continuous path string with proper formatting
                                let pathStr = `M 0,100`;
                                validPoints.forEach(point => {
                                  // Use toFixed to ensure consistent formatting in production
                                  pathStr += ` L ${point.x.toFixed(2)},${point.y.toFixed(2)}`;
                                });
                                
                                return pathStr;
                              } catch (error) {
                                console.error('Path generation error:', error);
                                return 'M 0,100 L 100,100';
                              }
                            })()}
                            fill="none"
                            stroke={`url(#${gradientId})`}
                            strokeWidth="4"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            vectorEffect="non-scaling-stroke"
                            style={{ 
                              filter: 'drop-shadow(0 0 6px rgba(192, 132, 252, 0.3))'
                            }}
                        />
                         
                         {/* Curve Fill - Single continuous path */}
                         <path
                            key={`fill-${autoInvest}-${results.totalDays}`}
                            ref={fillRef}
                            d={(() => {
                              try {
                                if (!results.dataPoints || results.dataPoints.length === 0) return 'M 0,100 L 0,100 L 100,100 Z';
                                
                                // Filter and validate all points first
                                const validPoints = results.dataPoints
                                  .map((pt, i) => {
                                    if (!pt || !isFinite(pt.amount) || pt.amount <= 0 || !isFinite(targetAmount) || targetAmount <= 0) return null;
                                    const maxIndex = results.dataPoints.length - 1;
                                    const x = maxIndex > 0 ? Math.max(0, Math.min(100, (i / maxIndex) * 100)) : 0;
                                    const yPercent = Math.max(0, Math.min(100, ((pt.amount / targetAmount) * 100)));
                                    const y = Math.max(0, Math.min(100, 100 - yPercent));
                                    if (!isFinite(x) || !isFinite(y)) return null;
                                    return { x, y };
                                  })
                                  .filter(p => p !== null);
                                
                                if (validPoints.length === 0) return 'M 0,100 L 0,100 L 100,100 Z';
                                
                                // Build single continuous path string for fill with proper formatting
                                let pathStr = `M 0,100`;
                                validPoints.forEach(point => {
                                  // Use toFixed to ensure consistent formatting in production
                                  pathStr += ` L ${point.x.toFixed(2)},${point.y.toFixed(2)}`;
                                });
                                pathStr += ' L 100,100 Z';
                                
                                return pathStr;
                              } catch (error) {
                                console.error('Fill path generation error:', error);
                                return 'M 0,100 L 0,100 L 100,100 Z';
                              }
                            })()}
                            fill={`url(#${fillGradientId})`}
                            style={{ opacity: 0 }}
                        />
                    </svg>

                    <div className={`flex justify-between text-xs ${THEME.textMuted} mt-3 sm:mt-4`}>
                        <span style={{ color: THEME.blue }}>Day 0</span>
                        <span style={{ color: THEME.green }}>Day {isFinite(results.totalDays) ? Math.round(results.totalDays / 2) : '—'}</span>
                        <span style={{ color: THEME.purple }}>Day {isFinite(results.totalDays) ? Math.ceil(results.totalDays) : '∞'}</span>
                    </div>

                    <div className={`absolute top-2 right-2 sm:top-0 sm:right-0 ${THEME.card} border ${THEME.border} p-2 sm:p-3 rounded-lg shadow-xl text-right`}>
                        <div className={`text-xs ${THEME.textMuted}`}>Final Wealth</div>
                        <div className="font-bold text-sm sm:text-lg" style={{ color: THEME.purple }}>{formatMoney(targetAmount)}</div>
                    </div>
                </div>
              ) : (
                 <div className="flex-1 flex flex-col items-center justify-center text-slate-400 bg-slate-950/50 rounded-xl border-2 border-dashed border-slate-800 p-4">
                    <AlertTriangle className="w-8 h-8 sm:w-10 sm:h-10 mb-2" style={{ color: THEME.pink }} />
                    <span className="font-semibold text-sm sm:text-base text-slate-300 text-center">Strategy Unprofitable</span>
                    <span className="text-xs text-slate-500 mt-1 max-w-xs text-center px-2">Your loss metrics (Pink) are outweighing your profit metrics (Green).</span>
                </div>
              )}
            </div>

            {/* Milestones Grid */}
             {results && results.isProfitable && results.milestones && results.milestones.length > 0 && (
                <div key={`milestones-container-${autoInvest}-${initialInvestment}-${targetAmount}-${hoursPerPeriod}`} className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
                    {results.milestones.map((milestone, idx) => (
                        <div key={`${milestone.label}-${autoInvest}-${milestone.days.toFixed(2)}-${idx}`} className={`${THEME.card} p-3 sm:p-4 rounded-xl border ${THEME.border} shadow-lg flex flex-col justify-between group hover:border-slate-700 transition-colors`}>
                            <div className={`text-xs font-bold uppercase tracking-wider mb-1`} style={{ color: milestone.color, opacity: 0.8 }}>
                                {milestone.label}
                            </div>
                            <div>
                                <div className="font-bold text-white text-base sm:text-lg break-words">
                                    {formatMoney(milestone.amount)}
                                </div>
                                <div className="text-xs sm:text-sm font-medium mt-1 flex items-center gap-1 text-slate-400">
                                    <Clock className="w-3 h-3" />
                                    Day {isFinite(milestone.days) && milestone.days >= 0 ? Math.ceil(milestone.days) : '—'}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
             )}

            {/* Calculation Details Panel - Always open */}
            {results && results.isProfitable && (
                <div className={`${THEME.card} rounded-xl sm:rounded-2xl border ${THEME.border} p-3 sm:p-4`}>
                    <div className="text-xs sm:text-sm font-semibold text-slate-300 mb-3 flex items-center gap-2">
                        <span>📊</span>
                        <span>Calculation Details</span>
                    </div>
                    <div className="mt-3 space-y-2.5 text-xs">
                        {/* Strategy Setup Values */}
                        <div className="pb-2 border-b border-slate-800">
                            <div className={`${THEME.textMuted} mb-1.5 text-[10px] font-semibold`}>Strategy Setup:</div>
                            <div className="grid grid-cols-2 gap-2 text-[10px]">
                                <div>
                                    <span className="text-slate-500">Start:</span>
                                    <span className="ml-1 font-mono font-bold text-white">{formatMoney(initialInvestment)}</span>
                                </div>
                                <div>
                                    <span className="text-slate-500">Target:</span>
                                    <span className="ml-1 font-mono font-bold text-white">{formatMoney(targetAmount)}</span>
                                </div>
                                <div>
                                    <span className="text-slate-500">Profit/Win:</span>
                                    <span className="ml-1 font-mono font-bold" style={{ color: THEME.green }}>+{profitPercent.toFixed(2)}%</span>
                                </div>
                                <div>
                                    <span className="text-slate-500">Loss/Loss:</span>
                                    <span className="ml-1 font-mono font-bold" style={{ color: THEME.pink }}>-{lossPercent.toFixed(2)}%</span>
                                </div>
                                <div>
                                    <span className="text-slate-500">Win Rate:</span>
                                    <span className="ml-1 font-mono font-bold" style={{ color: winRate >= 50 ? THEME.green : THEME.pink }}>{winRate}%</span>
                                </div>
                                <div>
                                    <span className="text-slate-500">Hours/Trade:</span>
                                    <span className="ml-1 font-mono font-bold text-white">{results.calculatedHoursPerPeriod ? results.calculatedHoursPerPeriod.toFixed(1) : hoursPerPeriod}h</span>
                                </div>
                                <div>
                                    <span className="text-slate-500">Trades/Day:</span>
                                    <span className="ml-1 font-mono font-bold text-white">{(results.tradesPerDay || tradesPerDay).toFixed(2)}</span>
                                </div>
                            </div>
                        </div>

                        {/* Key Metrics Grid */}
                        <div className="grid grid-cols-4 gap-2">
                            <div>
                                <div className={`${THEME.textMuted} mb-0.5 text-[10px]`}>Period Rate</div>
                                <div className="font-mono font-bold text-white text-xs">
                                    {(results.effectiveRatePerPeriod * 100).toFixed(2)}%
                                </div>
                            </div>
                            <div>
                                <div className={`${THEME.textMuted} mb-0.5 text-[10px]`}>Trades/Day</div>
                                <div className="font-mono font-bold text-white text-xs">
                                    {results.tradesPerDay ? results.tradesPerDay.toFixed(2) : tradesPerDay.toFixed(2)}
                                </div>
                            </div>
                            <div>
                                <div className={`${THEME.textMuted} mb-0.5 text-[10px]`}>Daily Rate</div>
                                <div className="font-mono font-bold text-white text-xs">
                                    {(results.effectiveDailyRate * 100).toFixed(2)}%
                                </div>
                            </div>
                            <div>
                                <div className={`${THEME.textMuted} mb-0.5 text-[10px]`}>Mode</div>
                                <div className="font-bold text-xs" style={{ color: autoInvest ? THEME.green : THEME.blue }}>
                                    {autoInvest ? 'Auto-Invest' : 'Standard'}
                                </div>
                            </div>
                        </div>

                        {/* Formula Section */}
                        {autoInvest && results.ratePerHour !== null && results.ratePerHour !== undefined ? (
                            <div className="pt-2 border-t border-slate-800">
                                <div className={`${THEME.textMuted} mb-1.5 text-[10px]`}>Auto-Invest Formula (Continuous Compounding):</div>
                                <div className="font-mono text-[10px] bg-slate-950 p-2 rounded border border-slate-800 leading-relaxed">
                                    Continuous Daily Rate = Period Rate × Trades/Day
                                    <br />
                                    = {(results.effectiveRatePerPeriod * 100).toFixed(2)}% × {(results.tradesPerDay || tradesPerDay).toFixed(2)}
                                    <br />
                                    = {((results.effectiveRatePerPeriod * (results.tradesPerDay || tradesPerDay)) * 100).toFixed(4)}% per day (continuous)
                                    <br />
                                    <br />
                                    Effective Daily Yield = e^(Continuous Rate) - 1
                                    <br />
                                    = e^{((results.effectiveRatePerPeriod * (results.tradesPerDay || tradesPerDay)) * 100).toFixed(4)}% - 1
                                    <br />
                                    = {(results.effectiveDailyRate * 100).toFixed(2)}% per day
                                    <br />
                                    <br />
                                    <span className="text-slate-400">With auto-invest, profits are reinvested continuously (e^rt), which is faster than discrete compounding.</span>
                                </div>
                                <div className="mt-1.5 text-[10px] text-slate-500">
                                    Amount after N days = Initial × e^(Continuous Rate × N)
                                </div>
                            </div>
                        ) : (
                            <div className="pt-2 border-t border-slate-800">
                                <div className={`${THEME.textMuted} mb-1.5 text-[10px]`}>Standard Mode:</div>
                                <div className="font-mono text-[10px] bg-slate-950 p-2 rounded border border-slate-800 leading-relaxed">
                                    Compounding at end of each {(results.calculatedHoursPerPeriod || hoursPerPeriod).toFixed(1)}h period
                                    <br />
                                    Periods: {isFinite(results.periodsRequired) ? results.periodsRequired.toFixed(1) : '∞'} | Days: {isFinite(results.totalDays) ? results.totalDays.toFixed(0) : '∞'}
                                </div>
                            </div>
                        )}

                        {/* Verification */}
                        <div className="pt-2 border-t border-slate-800">
                            <div className="font-mono text-[10px] bg-slate-950 p-1.5 rounded border border-slate-800 leading-relaxed">
                                <div className="mb-0.5 text-slate-400">Verification:</div>
                                {autoInvest ? (() => {
                                    const tradesPerDayValue = results.tradesPerDay || tradesPerDay;
                                    const continuousRate = results.effectiveRatePerPeriod * tradesPerDayValue;
                                    const exactDays = results.totalDays;
                                    const exactFinal = initialInvestment * Math.exp(continuousRate * exactDays);
                                    return (
                                        <>
                                            <div className="text-slate-300">
                                                Final = {formatMoney(initialInvestment)} × e^({(continuousRate * 100).toFixed(4)}% × {isFinite(exactDays) ? exactDays.toFixed(2) : 'N'})
                                            </div>
                                            <div className="mt-0.5" style={{ color: THEME.green }}>
                                                = {formatMoney(exactFinal)}
                                            </div>
                                            <div className="mt-1 text-[9px] text-slate-500">
                                                (Continuous compounding: e^({(continuousRate * 100).toFixed(4)}% × {isFinite(exactDays) ? exactDays.toFixed(2) : 'N'} days) ≈ {formatMoney(targetAmount)}
                                            </div>
                                        </>
                                    );
                                })() : (
                                    <>
                                        <div className="text-slate-300">
                                            Final = {formatMoney(initialInvestment)} × (1 + {(results.effectiveRatePerPeriod * 100).toFixed(2)}%)^{isFinite(results.periodsRequired) ? results.periodsRequired.toFixed(2) : 'N'}
                                        </div>
                                        <div className="mt-0.5" style={{ color: THEME.green }}>
                                            = {formatMoney(initialInvestment * Math.pow(1 + results.effectiveRatePerPeriod, isFinite(results.periodsRequired) ? results.periodsRequired : 0))}
                                        </div>
                                        <div className="mt-1 text-[9px] text-slate-500">
                                            (Period compounding: {(results.effectiveRatePerPeriod * 100).toFixed(2)}% per {(results.calculatedHoursPerPeriod || hoursPerPeriod).toFixed(1)}h period, {isFinite(results.periodsRequired) ? results.periodsRequired.toFixed(2) : 'N'} periods = {isFinite(results.totalDays) ? results.totalDays.toFixed(2) : 'N'} days) ≈ {formatMoney(targetAmount)}
                                        </div>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
};

export default CompoundingCalculator;
