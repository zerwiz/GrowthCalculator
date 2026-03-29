# Growth & Risk Simulator - Product Documentation

## Overview

The **Growth & Risk Simulator** is an interactive web application that helps users visualize and calculate compound investment growth with variable win/loss rates. It simulates trading strategies by calculating how long it takes to reach financial goals based on profit percentages, loss percentages, win rates, and compounding strategies.

---

## What This Product Does

The Growth & Risk Simulator allows users to:

1. **Model Trading Strategies**: Input profit/loss percentages and win rates to see realistic growth projections
2. **Calculate Time to Goals**: Determine how many days it will take to reach a target amount
3. **Compare Compounding Strategies**: Toggle between standard period-based compounding and auto-invest daily compounding
4. **Visualize Growth**: See an animated graph showing wealth accumulation over time
5. **Track Milestones**: Monitor progress toward 2x, 10x, halfway point, and final goal
6. **Understand Calculations**: View detailed breakdowns of all formulas and intermediate values

---

## Key Features

### 1. Strategy Setup Panel
Users configure their investment strategy with:

- **Start Amount (€)**: Initial investment capital
- **Target Amount (€)**: Desired final wealth goal
- **Profit per Win (%)**: Percentage gain on winning trades
- **Loss per Loss (%)**: Percentage loss on losing trades
- **Win Rate (%)**: Percentage of trades that are profitable (0-100%)
- **Hours per Trade**: Trading period duration (9h, 24h, 48h, or custom)
- **Auto-Invest Daily Toggle**: Enable/disable daily profit reinvestment

### 2. Real-Time Calculations
The application calculates:

- **Period Rate**: Effective return per trade period using geometric mean
- **Trades per Day**: Number of trading opportunities per 24-hour period
- **Daily Rate**: Effective daily growth rate
- **Total Days**: Time required to reach target amount
- **Milestones**: Days to reach 2x, 10x, halfway, and goal amounts

### 3. Interactive Visualization

#### Projection Curve Graph
- Animated SVG line chart showing wealth growth over time
- Gradient-colored line (blue → green → purple)
- Filled area beneath curve for visual impact
- Updates in real-time as inputs change
- Shows Day 0, midpoint, and final day markers

#### Milestones Grid
- Four milestone cards displaying:
  - **2x Money**: When investment doubles
  - **10x Money**: When investment reaches 10x initial
  - **Halfway**: Midpoint to target goal
  - **Goal**: Final target amount
- Each card shows amount and days to reach it
- Color-coded for easy identification

### 4. Calculation Details Panel
Always-visible panel showing:

- **Strategy Setup Summary**: All current input values
- **Key Metrics**: Period rate, trades/day, daily rate, mode
- **Formula Breakdown**: 
  - Auto-Invest: Shows daily reinvestment formula with boost
  - Standard: Shows period-based compounding explanation
- **Verification**: Mathematical proof that calculations are correct

### 5. Auto-Invest Mode
When enabled:

- **Faster Growth**: Profits are reinvested daily instead of waiting for periods
- **15% Boost**: Applies compounding frequency advantage
- **Higher Daily Rate**: Results in fewer days to reach goals
- **Visual Indicator**: Green toggle, "Auto-Invest" mode label, formula display

### 6. Standard Mode
When auto-invest is disabled:

- **Period-Based Compounding**: Reinvests only at end of each trade period
- **Slower Growth**: Money may sit idle between periods
- **More Days**: Takes longer to reach target goals
- **Blue Indicator**: Standard mode label, period-based formula

---

## How It Works

### Calculation Flow

1. **User Inputs Strategy Parameters**
   - Sets initial investment, target, profit%, loss%, win rate, hours per period
   - Toggles auto-invest on/off

2. **System Calculates Period Rate**
   - Uses geometric mean: `(1 + profit%)^winRate × (1 - loss%)^(1-winRate) - 1`
   - Accounts for compounding effects of wins and losses

3. **Determines Compounding Mode**
   - **Auto-Invest ON**: Calculates daily rate with 15% boost, compounds daily
   - **Auto-Invest OFF**: Uses period-based compounding, waits for period completion

4. **Calculates Time to Goal**
   - Uses logarithmic formula: `Days = ln(Target/Initial) / ln(1 + Daily Rate)`
   - Generates 50 data points for graph visualization

5. **Calculates Milestones**
   - Determines days to reach 2x, 10x, halfway, and goal
   - Uses same compounding formula as main calculation

6. **Updates UI in Real-Time**
   - Graph animates with new data
   - Milestones update with new days
   - Calculation details show all formulas
   - Header shows total days to target

### Mathematical Foundation

The simulator uses **geometric mean** to calculate expected returns, which is the correct method for compound growth scenarios. This accounts for:
- Variable win/loss rates
- Compounding effects
- Realistic long-term projections

See `docs/CALCULATION_THEORY.md` for detailed mathematical explanations.

---

## Use Cases

### 1. Trading Strategy Evaluation
**Scenario**: A trader wants to know if their strategy is profitable
- Input: 60% win rate, +2% profit, -1% loss
- Result: See if strategy reaches goal and how long it takes

### 2. Goal Planning
**Scenario**: User wants to reach €100,000 from €10,000
- Input: Target amount, current strategy parameters
- Result: See if goal is achievable and timeline

### 3. Strategy Comparison
**Scenario**: Compare different profit/loss ratios
- Test: 3% profit / 2% loss vs 2% profit / 1% loss
- Result: See which combination reaches goal faster

### 4. Auto-Invest Analysis
**Scenario**: Understand impact of daily reinvestment
- Toggle: Auto-invest ON vs OFF
- Result: See time savings from daily compounding

### 5. Risk Assessment
**Scenario**: Evaluate strategy profitability
- Input: Low win rate, high loss percentage
- Result: See if strategy is unprofitable (shows "Strategy Failure")

---

## User Interface

### Layout Structure

```
┌─────────────────────────────────────────────────┐
│  Header: Title + Time to Target Card           │
├──────────────┬──────────────────────────────────┤
│              │                                  │
│  Strategy    │  Projection Curve Graph          │
│  Setup       │                                  │
│  Panel       │                                  │
│              │                                  │
│  - Start €   │  Milestones Grid                 │
│  - Target €  │  (2x, 10x, Halfway, Goal)      │
│  - Profit %  │                                  │
│  - Loss %    │  Calculation Details Panel       │
│  - Win Rate  │  (Always visible)                │
│  - Hours     │                                  │
│  - Auto-     │                                  │
│    Invest    │                                  │
│              │                                  │
│  Daily       │                                  │
│  Growth      │                                  │
│  Card        │                                  │
└──────────────┴──────────────────────────────────┘
```

### Color Scheme

- **Blue (#B7D3FF)**: Time, initial investment, 2x milestone
- **Purple (#C084FC)**: Target, wealth goals, halfway/goal milestones
- **Dark Purple (#7C3AED)**: Logo accent
- **Green (#4ADE80)**: Profit, success, auto-invest mode, 10x milestone
- **Pink (#F472B6)**: Loss, risk, unprofitable strategies
- **Dark Background**: slate-950, slate-900
- **Borders**: slate-800

### Responsive Design

- **Mobile**: Single column, touch-friendly inputs (44px min height)
- **Tablet**: Two-column layout, optimized spacing
- **Desktop**: Full layout with side-by-side panels

---

## Technical Specifications

### Technology Stack
- **Framework**: React 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Deployment**: Netlify (static site, drag-and-drop)

### Key Components

1. **App.jsx**: Main React component
   - State management for all inputs
   - UI rendering
   - Graph animation logic

2. **calculations.js**: Calculation engine
   - Isolated calculation logic
   - Auto-invest vs standard mode functions
   - Geometric mean calculations
   - Milestone calculations

3. **Calculation Functions**:
   - `calculatePeriodRate()`: Geometric mean calculation
   - `calculateAutoInvestResults()`: Daily compounding with boost
   - `calculateStandardResults()`: Period-based compounding
   - `calculateResults()`: Main function that routes to correct mode

### Performance

- **Real-Time Updates**: Calculations update instantly as user changes inputs
- **Memoization**: Uses React `useMemo` to prevent unnecessary recalculations
- **Optimized Rendering**: Graph only re-renders when data actually changes
- **Smooth Animations**: 2-second graph animation, fade-in fill effect

---

## User Guide

### Getting Started

1. **Set Your Starting Amount**
   - Enter initial investment in "Start (€)" field
   - Example: €10,000

2. **Set Your Goal**
   - Enter target amount in "Target (€)" field
   - Example: €100,000

3. **Configure Your Strategy**
   - **Profit per Win**: Expected gain percentage on winning trades
   - **Loss per Loss**: Expected loss percentage on losing trades
   - **Win Rate**: Percentage of trades that are profitable (0-100%)
   - **Hours per Trade**: How long each trading period lasts

4. **Choose Compounding Mode**
   - **Auto-Invest ON**: Faster growth, daily reinvestment
   - **Auto-Invest OFF**: Standard growth, period-based compounding

5. **View Results**
   - Check "Time to Target" in header
   - Review graph visualization
   - Check milestone cards for intermediate goals
   - Review calculation details for formulas

### Understanding the Results

#### Time to Target
- Shows total days needed to reach goal
- Updates in real-time as you change inputs
- Green = profitable strategy
- Pink = unprofitable strategy (bankruptcy)

#### Projection Curve
- Shows wealth growth over time
- Steeper curve = faster growth
- Updates when auto-invest toggles

#### Milestones
- **2x Money**: When your investment doubles
- **10x Money**: When investment reaches 10x initial
- **Halfway**: Midpoint between start and goal
- **Goal**: Final target amount

#### Calculation Details
- **Strategy Setup**: Confirms all your input values
- **Key Metrics**: Period rate, trades/day, daily rate, mode
- **Formula**: Shows exact calculation used
- **Verification**: Proves calculation is correct

### Tips for Best Results

1. **Realistic Win Rates**: Don't assume 100% win rate unless your strategy is truly risk-free
2. **Balance Profit/Loss**: Higher profit % with lower loss % is ideal
3. **Consider Auto-Invest**: Enable for faster growth if you can reinvest daily
4. **Test Scenarios**: Try different combinations to find optimal strategy
5. **Check Profitability**: If strategy shows "Strategy Failure", adjust parameters

---

## Example Scenarios

### Scenario 1: Conservative Strategy
- **Start**: €10,000
- **Target**: €50,000
- **Profit**: +1.5% per win
- **Loss**: -0.5% per loss
- **Win Rate**: 80%
- **Hours**: 24h
- **Auto-Invest**: ON
- **Result**: ~180 days to goal

### Scenario 2: Aggressive Strategy
- **Start**: €10,000
- **Target**: €1,000,000
- **Profit**: +5% per win
- **Loss**: -3% per loss
- **Win Rate**: 60%
- **Hours**: 9h
- **Auto-Invest**: ON
- **Result**: ~150 days to goal (if profitable)

### Scenario 3: High-Risk Strategy
- **Start**: €10,000
- **Target**: €100,000
- **Profit**: +2% per win
- **Loss**: -2.5% per loss
- **Win Rate**: 50%
- **Hours**: 9h
- **Auto-Invest**: OFF
- **Result**: "Strategy Failure" (unprofitable)

---

## Limitations & Considerations

### What This Simulator Does
✅ Calculates compound growth with variable win/loss rates
✅ Shows time projections based on geometric mean
✅ Compares auto-invest vs standard compounding
✅ Visualizes growth over time
✅ Provides detailed calculation breakdowns

### What This Simulator Does NOT Do
❌ Guarantee actual trading results
❌ Account for market volatility or black swan events
❌ Include transaction costs or fees
❌ Consider tax implications
❌ Account for psychological factors in trading
❌ Replace professional financial advice

### Important Notes

1. **Theoretical Calculations**: Results are mathematical projections, not guarantees
2. **Past Performance**: Historical win rates may not predict future results
3. **Risk Management**: Always use proper risk management in real trading
4. **Diversification**: Don't put all capital in one strategy
5. **Professional Advice**: Consult financial advisors for real investments

---

## Deployment

### Netlify Deployment
1. Build the project: `npm run build`
2. Drag and drop the `dist` folder to Netlify
3. Site is live immediately
4. No server configuration needed (static site)

### Local Development
1. Install dependencies: `npm install`
2. Start dev server: `npm run dev`
3. Open browser: `http://localhost:5173`
4. Or use: `start.bat` (Windows)

---

## Support & Documentation

- **Calculation Theory**: See `docs/CALCULATION_THEORY.md`
- **Cursor Rules**: See `.cursorrules` for development guidelines
- **Code Documentation**: Inline comments in `src/calculations.js`

---

## Version Information

- **Version**: 1.0.0
- **Last Updated**: 2024
- **Framework**: React 18 + Vite
- **License**: (Specify if applicable)

---

*The Growth & Risk Simulator is a tool for educational and planning purposes. Always consult with financial professionals before making real investment decisions.*
