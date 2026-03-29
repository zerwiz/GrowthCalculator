/**
 * Growth & Risk Simulator - Calculation Engine
 * Handles all compounding calculations for standard and auto-invest modes
 */

/**
 * Calculate effective rate per period using geometric mean
 */
export function calculatePeriodRate(profitPercent, lossPercent, winRate) {
  const pWin = Math.max(0, Math.min(100, winRate)) / 100;
  const pLoss = 1 - pWin;
  const gainFactor = 1 + (profitPercent / 100);
  const lossFactor = Math.max(0.0001, 1 - (lossPercent / 100));
  
  const geometricMeanFactor = Math.pow(gainFactor, pWin) * Math.pow(lossFactor, pLoss);
  return geometricMeanFactor - 1;
}

/**
 * Calculate results for AUTO-INVEST mode (Continuous Compounding)
 * Formula: A = P * e^(rt)
 * This models immediate reinvestment, which is mathematically faster than discrete period-based compounding.
 */
export function calculateAutoInvestResults(initialInvestment, targetAmount, effectiveRatePerPeriod, hoursPerPeriod, tradesPerDay) {
  // Use provided tradesPerDay or calculate from hoursPerPeriod if not provided
  const tradesPerDayValue = tradesPerDay !== undefined && tradesPerDay > 0 ? tradesPerDay : (24 / hoursPerPeriod);
  const ratio = targetAmount / initialInvestment;
  
  if (ratio <= 1 || !isFinite(ratio)) return null;

  // 1. Calculate the Continuous Daily Rate (Linear Extrapolation)
  // Standard discrete uses (1+r)^t. Continuous uses e^(r*t).
  // Since e^x > 1+x, this ensures Auto-Invest is always faster.
  const continuousDailyRate = effectiveRatePerPeriod * tradesPerDayValue;

  if (continuousDailyRate <= 0) return null;
  
  // 2. Calculate Time (t) in days
  // Formula: Days = ln(A/P) / r_daily
  const totalDays = Math.log(ratio) / continuousDailyRate;

  if (!isFinite(totalDays) || totalDays <= 0) return null;

  // 3. Generate Data Points
  const dataPoints = [];
  const steps = 50;
  const daysPerStep = totalDays / steps;

  for (let i = 0; i <= steps; i++) {
    const days = i * daysPerStep;
    // Continuous Growth Formula: A = P * e^(r * days)
    const currentAmount = initialInvestment * Math.exp(continuousDailyRate * days);
    
    if (isFinite(currentAmount)) {
      dataPoints.push({ day: days, amount: currentAmount });
    }
  }

  // 4. Calculate Milestones
  const calculateDaysForAmount = (amt) => {
    if (amt <= initialInvestment) return 0;
    const r = amt / initialInvestment;
    // Days = ln(ratio) / r_daily
    return Math.log(r) / continuousDailyRate;
  };
  
  // Calculate equivalent hours per period from trades per day for display
  const calculatedHoursPerPeriod = 24 / tradesPerDayValue;
  
  const milestones = [
    { label: '2x Money', amount: initialInvestment * 2, color: '#B7D3FF' },
    { label: '10x Money', amount: initialInvestment * 10, color: '#4ADE80' },
    { label: 'Halfway', amount: targetAmount / 2, color: '#C084FC' },
    { label: 'Goal', amount: targetAmount, color: '#C084FC' }
  ].map(m => ({
    ...m,
    days: calculateDaysForAmount(m.amount)
  }));

  // Calculate equivalent effective daily yield for display comparisons
  // Compares apples-to-apples with Standard mode's APY
  const effectiveDailyRate = Math.exp(continuousDailyRate) - 1;
  const ratePerHour = Math.exp(continuousDailyRate / 24) - 1;

  return {
    effectiveDailyRate, // Display value (Yield)
    totalDays,
    dataPoints,
    milestones,
    ratePerHour,
    periodsRequired: Infinity, // Not applicable in continuous
    tradesPerDay: tradesPerDayValue,
    calculatedHoursPerPeriod
  };
}

/**
 * Calculate results for STANDARD mode (Discrete Compounding)
 * Formula: A = P * (1+r)^n
 */
export function calculateStandardResults(initialInvestment, targetAmount, effectiveRatePerPeriod, hoursPerPeriod, tradesPerDay) {
  if (effectiveRatePerPeriod <= 0 || !isFinite(effectiveRatePerPeriod)) return null;
  
  const ratio = targetAmount / initialInvestment;
  if (ratio <= 1) return null;

  // Use provided tradesPerDay or calculate from hoursPerPeriod if not provided
  const tradesPerDayValue = tradesPerDay !== undefined && tradesPerDay > 0 ? tradesPerDay : (24 / hoursPerPeriod);

  // Discrete Compounding Logic
  // n = ln(A/P) / ln(1+r)
  const periodsRequired = Math.log(ratio) / Math.log(1 + effectiveRatePerPeriod);
  
  if (!isFinite(periodsRequired) || periodsRequired <= 0) return null;
  
  // Calculate hours per period from trades per day
  const calculatedHoursPerPeriod = 24 / tradesPerDayValue;
  const totalHours = periodsRequired * calculatedHoursPerPeriod;
  const totalDays = totalHours / 24;

  // Generate data points
  const dataPoints = [];
  const steps = 50;
  const periodsPerStep = periodsRequired / steps;
  
  for (let i = 0; i <= steps; i++) {
    const p = i * periodsPerStep;
    // Discrete Growth Formula
    const currentAmount = initialInvestment * Math.pow(1 + effectiveRatePerPeriod, p);
    const currentDay = (p * calculatedHoursPerPeriod) / 24;
    
    if (isFinite(currentAmount)) {
      dataPoints.push({ day: currentDay, amount: currentAmount });
    }
  }
  
  // Calculate milestones
  const milestones = [
    { label: '2x Money', amount: initialInvestment * 2, color: '#B7D3FF' },
    { label: '10x Money', amount: initialInvestment * 10, color: '#4ADE80' },
    { label: 'Halfway', amount: targetAmount / 2, color: '#C084FC' },
    { label: 'Goal', amount: targetAmount, color: '#C084FC' }
  ].map(m => {
    if (m.amount <= initialInvestment) return { ...m, days: 0 };
    const p = Math.log(m.amount / initialInvestment) / Math.log(1 + effectiveRatePerPeriod);
    const days = (p * calculatedHoursPerPeriod) / 24;
    return { ...m, days: isFinite(days) ? days : 0 };
  });
  
  // Effective Daily Rate for Standard Mode (Discrete)
  const effectiveDailyRate = Math.pow(1 + effectiveRatePerPeriod, tradesPerDayValue) - 1;
  
  return {
    effectiveDailyRate,
    totalDays,
    dataPoints,
    milestones,
    periodsRequired,
    ratePerHour: null,
    tradesPerDay: tradesPerDayValue,
    calculatedHoursPerPeriod
  };
}

/**
 * Main calculation router
 */
export function calculateResults(params) {
  const {
    initialInvestment,
    targetAmount,
    profitPercent,
    lossPercent,
    winRate,
    hoursPerPeriod,
    tradesPerDay,
    autoInvest
  } = params;
  
  if (initialInvestment <= 0 || profitPercent <= 0 || lossPercent <= 0 || 
      targetAmount <= initialInvestment || hoursPerPeriod <= 0) {
    return null;
  }
  
  const effectiveRatePerPeriod = calculatePeriodRate(profitPercent, lossPercent, winRate);
  
  if (effectiveRatePerPeriod <= 0 || !isFinite(effectiveRatePerPeriod)) {
    return {
      isProfitable: false,
      effectiveRatePerPeriod,
      effectiveDailyRate: 0,
      periodsRequired: Infinity,
      totalDays: Infinity,
      dataPoints: [],
      milestones: [],
      autoInvest
    };
  }
  
  let results;
  if (autoInvest === true) {
    results = calculateAutoInvestResults(initialInvestment, targetAmount, effectiveRatePerPeriod, hoursPerPeriod, tradesPerDay);
  } else {
    results = calculateStandardResults(initialInvestment, targetAmount, effectiveRatePerPeriod, hoursPerPeriod, tradesPerDay);
  }
  
  if (!results) {
    return {
      isProfitable: true,
      effectiveRatePerPeriod,
      effectiveDailyRate: 0,
      periodsRequired: Infinity,
      totalDays: Infinity,
      dataPoints: [],
      milestones: [],
      autoInvest
    };
  }
  
  return {
    isProfitable: true,
    effectiveRatePerPeriod,
    effectiveDailyRate: results.effectiveDailyRate,
    periodsRequired: results.periodsRequired || Infinity,
    totalDays: results.totalDays,
    dataPoints: results.dataPoints,
    milestones: results.milestones,
    autoInvest,
    ratePerHour: results.ratePerHour,
    tradesPerDay: results.tradesPerDay,
    calculatedHoursPerPeriod: results.calculatedHoursPerPeriod
  };
}
