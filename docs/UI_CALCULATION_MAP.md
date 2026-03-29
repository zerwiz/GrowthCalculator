# UI Calculation Modals Map

## Overview
This document maps all UI elements that display calculation results. **MANDATORY: ALL calculation modals MUST show differences between auto-invest ON and auto-invest OFF modes.**

---

## Complete UI Element Map

### 1. Header - "Time to Target" Card
**Location**: Top right of header  
**Code Reference**: `src/App.jsx` lines 104-127  
**Displays**: `results.totalDays`  
**Must Show Difference**: ✅ **MANDATORY**  
- **Auto-Invest ON**: Must show FEWER days (faster growth)
- **Auto-Invest OFF**: Must show MORE days (slower growth)  
**Update Trigger**: `autoInvest` state change via `useMemo` dependency

### 2. Daily Growth Card
**Location**: Left column, below Strategy Setup  
**Code Reference**: `src/App.jsx` lines 368-393  
**Displays**: 
- Label: `autoInvest ? 'Daily Compounding Rate' : 'Effective Daily Growth'`
- Value: `results.effectiveDailyRate * 100`
- Description: Shows "Profits reinvested daily" when auto-invest ON  
**Must Show Difference**: ✅ **MANDATORY**  
- **Auto-Invest ON**: Higher daily rate, different label
- **Auto-Invest OFF**: Lower daily rate, different label  
**Update Trigger**: `autoInvest` state change

### 3. Projection Curve Graph
**Location**: Right column, top section  
**Code Reference**: `src/App.jsx` lines 400-522  
**Displays**: 
- Graph line: `results.dataPoints` (array of {day, amount})
- X-axis labels: Day 0, Day (midpoint), Day (totalDays)  
**Must Show Difference**: ✅ **MANDATORY**  
- **Auto-Invest ON**: Steeper curve (faster growth), different dataPoints
- **Auto-Invest OFF**: Less steep curve (slower growth), different dataPoints  
**Update Trigger**: `key={chart-${autoInvest}-${initialInvestment}-${targetAmount}}` forces re-render

### 4. Milestones Grid (4 Cards)
**Location**: Right column, below graph  
**Code Reference**: `src/App.jsx` lines 524-544  
**Displays**: `results.milestones[].days` for each milestone  
**Must Show Difference**: ✅ **MANDATORY**  
- **2x Money**: `milestones[0].days` - Must show fewer days when auto-invest ON
- **10x Money**: `milestones[1].days` - Must show fewer days when auto-invest ON
- **Halfway**: `milestones[2].days` - Must show fewer days when auto-invest ON
- **Goal**: `milestones[3].days` - Must show fewer days when auto-invest ON  
**Update Trigger**: `key={milestones-container-${autoInvest}-...}` forces re-render

### 5. Calculation Details Panel
**Location**: Right column, bottom (always visible)  
**Code Reference**: `src/App.jsx` lines 546-664  
**Must Show Difference**: ✅ **MANDATORY** - All subsections

#### 5.1 Strategy Setup Section
**Displays**: Input values (Start, Target, Profit/Win, Loss/Loss, Win Rate, Hours/Trade)  
**Difference Required**: ❌ No (these are user inputs)

#### 5.2 Key Metrics Grid
**Code Reference**: `src/App.jsx` lines 583-611  
**Displays**:
- **Period Rate**: `results.effectiveRatePerPeriod` - Same for both modes ✅
- **Trades/Day**: `24 / hoursPerPeriod` - Same for both modes ✅
- **Daily Rate**: `results.effectiveDailyRate` - **MUST SHOW DIFFERENCE** ⚠️
- **Mode**: `autoInvest ? 'Auto-Invest' : 'Standard'` - **MUST SHOW DIFFERENCE** ✅

#### 5.3 Formula Section
**Code Reference**: `src/App.jsx` lines 613-648  
**Must Show Difference**: ✅ **MANDATORY**  
- **Auto-Invest ON**: Shows daily compounding formula
  - Formula: `Daily Rate = (1 + Period Rate)^(Trades/Day) - 1`
  - Then: `Amount = Initial × (1 + Daily Rate)^Days`
- **Auto-Invest OFF**: Shows standard mode formula
  - Formula: Period-based compounding
  - Shows: `Periods: X | Days: Y`

#### 5.4 Verification Section
**Code Reference**: `src/App.jsx` lines 650-661  
**Displays**: `Final = Initial × (1 + Daily Rate)^Days = Target`  
**Must Show Difference**: ✅ **MANDATORY**  
- **Auto-Invest ON**: Uses auto-invest daily rate and days (fewer days)
- **Auto-Invest OFF**: Uses standard daily rate and days (more days)
- The days value MUST be different between modes

---

## Current Problem Analysis

### Issue: Both Modes Show Same Results
**Root Cause**: Both calculate the same daily rate:
- Auto-Invest: `(1 + periodRate)^tradesPerDay - 1`
- Standard: `(1 + periodRate)^tradesPerDay - 1` (for display)

**Mathematical Equivalence**: 
- If both use the same daily rate formula, they produce identical results
- The difference should come from compounding FREQUENCY, not the rate calculation

### Expected Behavior

| Element | Auto-Invest ON | Auto-Invest OFF | Status |
|---------|---------------|-----------------|--------|
| Total Days | Fewer | More | ❌ Currently same |
| Daily Rate | Higher | Lower | ❌ Currently same |
| Milestone Days | Fewer | More | ❌ Currently same |
| Graph Curve | Steeper | Less steep | ❌ Currently same |
| Formula Display | Daily compounding | Period-based | ✅ Shows different |
| Mode Label | "Auto-Invest" | "Standard" | ✅ Shows different |

---

## Required Fixes

### 1. Calculation Logic Fix
The calculation must produce DIFFERENT results:
- **Auto-Invest**: Should compound more frequently (hourly or continuously)
- **Standard**: Compounds only at period intervals

### 2. UI Update Verification
All elements must include `autoInvest` in their update triggers:
- ✅ Header: Uses `results.totalDays` from `useMemo` (includes `autoInvest`)
- ✅ Daily Growth Card: Uses `results.effectiveDailyRate` and `autoInvest` for label
- ✅ Graph: Has `key` with `autoInvest` to force re-render
- ✅ Milestones: Has `key` with `autoInvest` to force re-render
- ✅ Calculation Details: Uses `autoInvest` for conditional rendering

### 3. Formula Display Fix
- Remove reference to "15% boost" (no longer used)
- Show actual daily compounding formula for auto-invest
- Show period-based formula for standard

---

## Testing Checklist

When toggling auto-invest ON/OFF, verify ALL of these change:

- [ ] Header "Time to Target" shows different days
- [ ] Daily Growth Card shows different rate and label
- [ ] Graph curve changes shape (steeper/less steep)
- [ ] Graph X-axis labels show different midpoint and final day
- [ ] All 4 milestone cards show different days
- [ ] Calculation Details - Daily Rate shows different value
- [ ] Calculation Details - Mode shows correct label
- [ ] Calculation Details - Formula section shows correct formula
- [ ] Calculation Details - Verification shows different days

**If ANY element shows the same value for both modes, the calculation is WRONG.**

---

*This document ensures all calculation modals properly reflect differences between auto-invest and standard modes.*
