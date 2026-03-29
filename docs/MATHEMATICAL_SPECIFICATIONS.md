# Growth & Risk Simulator - Mathematical Specifications

## Overview

This document outlines the core mathematical formulas and logic used in the calculation engine. The system is designed to be fully modular, meaning all downstream calculations (rates, time, curves) are dynamic functions of the user-defined inputs.

---

## 1. User Input Parameters (Independent Variables)

The user has full control over these six variables. All subsequent calculations correspond to changes in these values.

| Variable | Symbol | Description | Modularity Note |
|----------|--------|-------------|-----------------|
| **Initial Investment** | $P_0$ | Starting capital | Base scaling factor for all curves |
| **Target Amount** | $P_{target}$ | Financial goal | Determines the endpoint ($t_{goal}$) of the calculation |
| **Profit per Win** | $g_{\%}$ | Gain % on win | Drives the positive component of the geometric mean |
| **Loss per Loss** | $l_{\%}$ | Loss % on loss | Drives the negative drag on the geometric mean |
| **Win Rate** | $w_{\%}$ | Win probability (0-100%) | Weights the geometric mean between gain and loss factors |
| **Hours per Period** | $H$ | Trade duration | Determines the compounding frequency ($f$) |

**Constraints:**
- $P_0 > 0$
- $P_{target} > P_0$
- $g_{\%} > 0$
- $l_{\%} > 0$
- $0 \leq w_{\%} \leq 100$
- $H > 0$

---

## 2. Derived Constants (Intermediate Calculations)

These values are calculated immediately from the user inputs and serve as the foundation for the simulation modes.

### A. Frequency ($f$)

Normalizes the trade duration to a daily timeline.

$$f = \frac{24}{H}$$

**Interpretation:** Number of trade periods that occur in a 24-hour day.

**Examples:**
- $H = 9$ hours → $f = 2.67$ trades/day
- $H = 24$ hours → $f = 1.00$ trades/day
- $H = 48$ hours → $f = 0.50$ trades/day

### B. Effective Rate per Period ($r_{period}$)

Calculated using the **Geometric Mean** to account for the volatility of wins and losses. This ensures the rate reflects the true expected growth of the user's specific strategy.

**Step 1: Convert win rate to probability**
$$w = \frac{w_{\%}}{100}$$

**Step 2: Calculate gain and loss factors**
$$GainFactor = 1 + \frac{g_{\%}}{100}$$

$$LossFactor = \max(0.0001, 1 - \frac{l_{\%}}{100})$$

**Note:** The $\max(0.0001, ...)$ ensures the loss factor never becomes zero or negative, preventing mathematical errors.

**Step 3: Calculate geometric mean factor**
$$GeometricMeanFactor = GainFactor^w \times LossFactor^{(1-w)}$$

**Step 4: Calculate effective rate per period**
$$r_{period} = GeometricMeanFactor - 1$$

**Why Geometric Mean?**
- Arithmetic mean would overestimate returns
- Geometric mean accounts for compounding effects
- Reflects the true long-term growth rate when wins and losses compound

**Example:**
- $g_{\%} = 3\%$, $l_{\%} = 1\%$, $w_{\%} = 70\%$
- $GainFactor = 1.03$, $LossFactor = 0.99$
- $GeometricMeanFactor = 1.03^{0.7} \times 0.99^{0.3} = 1.0178$
- $r_{period} = 0.0178 = 1.78\%$ per period

---

## 3. Mode A: Auto-Invest (Continuous Compounding)

**Definition:** A modular function that projects growth assuming profits are reinvested efficiently (mathematically modeled as continuous growth).

### A. Continuous Daily Rate ($r_{cont}$)

The period rate is scaled by the daily frequency to create a continuous compounding rate.

$$r_{cont} = r_{period} \times f$$

Where:
- $r_{period}$ = Effective rate per period (from geometric mean)
- $f$ = Trades per day (24 / H)

**Interpretation:** This represents the continuous growth rate per day when profits are reinvested immediately.

### B. Growth Function ($A_{auto}$)

Calculates the asset value at any given time $t$ (in days).

$$A_{auto}(t) = P_0 \times e^{(r_{cont} \times t)}$$

Where:
- $P_0$ = Initial investment
- $e$ ≈ 2.71828 (Euler's number)
- $r_{cont}$ = Continuous daily rate
- $t$ = Time in days

**Key Property:** Since $e^x > 1 + x$ for all $x > 0$, continuous compounding always produces faster growth than discrete compounding.

### C. Time to Target ($t_{goal}$)

Derived by inverting the growth function for $P_{target}$.

$$A_{auto}(t_{goal}) = P_{target}$$

$$P_0 \times e^{(r_{cont} \times t_{goal})} = P_{target}$$

$$e^{(r_{cont} \times t_{goal})} = \frac{P_{target}}{P_0}$$

$$r_{cont} \times t_{goal} = \ln\left(\frac{P_{target}}{P_0}\right)$$

$$t_{goal} = \frac{\ln(P_{target} / P_0)}{r_{cont}}$$

**Validation:** $t_{goal} > 0$ and finite only if $P_{target} > P_0$ and $r_{cont} > 0$.

### D. Milestone Calculations

For any milestone amount $P_{milestone}$:

$$t_{milestone} = \frac{\ln(P_{milestone} / P_0)}{r_{cont}}$$

**Common Milestones:**
- 2x Money: $P_{milestone} = 2 \times P_0$
- 10x Money: $P_{milestone} = 10 \times P_0$
- Halfway: $P_{milestone} = P_{target} / 2$
- Goal: $P_{milestone} = P_{target}$

### E. Effective Daily Yield (Display Rate)

To compare with Standard mode, we convert the continuous rate to an equivalent discrete daily yield:

$$EffectiveDailyRate_{auto} = e^{r_{cont}} - 1$$

This represents the daily percentage yield that would produce the same result if compounded discretely.

---

## 4. Mode B: Standard (Discrete Compounding)

**Definition:** A modular function that projects growth assuming profits are "locked" until the end of each specific trade period ($H$).

### A. Growth Function ($A_{std}$)

Calculates value based on discrete period steps $n$ (number of completed periods).

$$A_{std}(n) = P_0 \times (1 + r_{period})^n$$

Where:
- $P_0$ = Initial investment
- $r_{period}$ = Effective rate per period
- $n$ = Number of completed periods

**Key Property:** Growth only occurs at the end of each period. Money sits idle between periods.

### B. Time to Target

**Step 1: Calculate required periods ($n$)**
$$A_{std}(n) = P_{target}$$

$$P_0 \times (1 + r_{period})^n = P_{target}$$

$$(1 + r_{period})^n = \frac{P_{target}}{P_0}$$

$$n \times \ln(1 + r_{period}) = \ln\left(\frac{P_{target}}{P_0}\right)$$

$$n = \frac{\ln(P_{target} / P_0)}{\ln(1 + r_{period})}$$

**Step 2: Convert periods to days**
$$t_{goal} = n \times \frac{H}{24}$$

Where $H$ is hours per period.

**Validation:** $n > 0$ and finite only if $P_{target} > P_0$ and $r_{period} > 0$.

### C. Milestone Calculations

For any milestone amount $P_{milestone}$:

**Step 1: Calculate periods needed**
$$n_{milestone} = \frac{\ln(P_{milestone} / P_0)}{\ln(1 + r_{period})}$$

**Step 2: Convert to days**
$$t_{milestone} = n_{milestone} \times \frac{H}{24}$$

### D. Effective Daily Rate (Display Rate)

For comparison purposes, we calculate what the daily rate would be if all trades in a day compounded:

$$EffectiveDailyRate_{std} = (1 + r_{period})^f - 1$$

**Note:** This is a projection rate for display only. Actual compounding still occurs at period intervals, not daily.

---

## 5. Comparative Yields

To allow the user to compare the efficiency of their specific inputs across modes, we calculate equivalent daily yields.

| Mode | Equivalent Daily Yield Formula | Dependence |
|------|-------------------------------|------------|
| **Auto-Invest** | $e^{r_{cont}} - 1$ | Function of $r_{period}$ and $f$ |
| **Standard** | $(1 + r_{period})^f - 1$ | Function of $r_{period}$ and discrete steps $f$ |

**Mathematical Relationship:**
$$e^{r_{cont}} - 1 = e^{r_{period} \times f} - 1$$

$$(1 + r_{period})^f - 1$$

Since $e^x > 1 + x$ for $x > 0$, and $r_{cont} = r_{period} \times f$:

$$e^{r_{period} \times f} > (1 + r_{period})^f$$

Therefore: **Auto-Invest always produces a higher daily yield than Standard mode.**

---

## 6. UI Calculation Modals Map

This section maps mathematical outputs to specific UI elements. **MANDATORY: ALL calculation modals MUST show differences between auto-invest ON and auto-invest OFF modes.**

### A. Header - "Time to Target" Card

**Location:** Top right of header  
**Code Reference:** `src/App.jsx`  
**Displays:** `results.totalDays`  
**Must Show Difference:** ✅ **MANDATORY**

- **Auto-Invest ON:** Must show **FEWER days** (faster growth due to continuous compounding).
- **Auto-Invest OFF:** Must show **MORE days** (slower growth due to discrete steps).
- **Update Trigger:** `autoInvest` state change.

### B. Daily Growth Card

**Location:** Left column, below Strategy Setup  
**Code Reference:** `src/App.jsx`  
**Displays:**
- **Label:** `autoInvest ? 'Daily Compounding Rate' : 'Effective Daily Growth'`
- **Value:** `results.effectiveDailyRate * 100`
- **Description:** Shows "Profits reinvested daily" when auto-invest ON.

**Must Show Difference:** ✅ **MANDATORY**

- **Auto-Invest ON:** Higher daily rate (Continuous Yield: $e^{r_{cont}} - 1$).
- **Auto-Invest OFF:** Lower daily rate (Discrete Yield: $(1 + r_{period})^f - 1$).
- **Update Trigger:** `autoInvest` state change.

### C. Projection Curve Graph

**Location:** Right column, top section  
**Code Reference:** `src/App.jsx`  
**Displays:**
- **Graph line:** `results.dataPoints` (array of `{day, amount}`)
- **X-axis labels:** Day 0, Day (midpoint), Day (totalDays)

**Must Show Difference:** ✅ **MANDATORY**

- **Auto-Invest ON:** Steeper curve (exponential $e^{rt}$), different set of `dataPoints`.
- **Auto-Invest OFF:** Less steep curve (geometric $(1+r)^n$), different set of `dataPoints`.
- **Update Trigger:** `autoInvest` prop change forces re-render.

### D. Milestones Grid (4 Cards)

**Location:** Right column, below graph  
**Code Reference:** `src/App.jsx`  
**Displays:** `results.milestones[].days` for each milestone.

**Must Show Difference:** ✅ **MANDATORY**

1. **2x Money:** `milestones[0].days` - Must show fewer days when auto-invest ON.
2. **10x Money:** `milestones[1].days` - Must show fewer days when auto-invest ON.
3. **Halfway:** `milestones[2].days` - Must show fewer days when auto-invest ON.
4. **Goal:** `milestones[3].days` - Must show fewer days when auto-invest ON.

**Update Trigger:** `autoInvest` prop change forces re-render.

### E. Calculation Details Panel

**Location:** Right column, bottom (always visible)  
**Code Reference:** `src/App.jsx`  
**Must Show Difference:** ✅ **MANDATORY** - All subsections.

#### 1. Key Metrics Grid

**Displays:**
- **Period Rate:** `results.effectiveRatePerPeriod` - Same for both modes ✅ (Base geometric mean).
- **Trades/Day:** `24 / hoursPerPeriod` - Same for both modes ✅.
- **Daily Rate:** `results.effectiveDailyRate` - **MUST SHOW DIFFERENCE** ⚠️ (Continuous vs Discrete yield).
- **Mode:** `autoInvest ? 'Auto-Invest' : 'Standard'` - **MUST SHOW DIFFERENCE** ✅.

#### 2. Formula Section

**Must Show Difference:** ✅ **MANDATORY**

**Auto-Invest ON:** Shows continuous compounding formula.
- Formula: `Continuous Rate = Period Rate × Trades/Day`
- Then: `Amount = Initial × e^(Continuous Rate × Days)`

**Auto-Invest OFF:** Shows standard mode formula.
- Formula: Period-based compounding
- Shows: `Periods: X | Days: Y`

#### 3. Verification Section

**Displays:** `Final = Initial × GrowthFactor^Days = Target`  
**Must Show Difference:** ✅ **MANDATORY**

- **Auto-Invest ON:** Uses continuous factor ($e^{rt}$) and fewer days.
- **Auto-Invest OFF:** Uses discrete factor ($(1+r)^n$) and more days.

**Note:** The calculated final amount must equal the Target in both cases, but the time to get there differs.

---

## 7. Data Point Generation

Both modes generate 50 data points for graph visualization.

### Auto-Invest Mode

For $i = 0, 1, 2, ..., 50$:

$$t_i = i \times \frac{t_{goal}}{50}$$

$$A_i = P_0 \times e^{(r_{cont} \times t_i)}$$

### Standard Mode

For $i = 0, 1, 2, ..., 50$:

$$n_i = i \times \frac{n}{50}$$

$$A_i = P_0 \times (1 + r_{period})^{n_i}$$

$$t_i = n_i \times \frac{H}{24}$$

---

## 8. Mathematical Properties

### A. Why Auto-Invest is Faster

**Theorem:** For any positive rate $r$ and time $t$:
$$e^{rt} > (1 + r)^t$$

**Proof:** Using Taylor series expansion:
$$e^x = 1 + x + \frac{x^2}{2!} + \frac{x^3}{3!} + ...$$

$$(1 + x)^t = 1 + tx + \frac{t(t-1)}{2!}x^2 + ...$$

For small $x$ and $t > 1$, the exponential series has more positive terms, making $e^{rt} > (1 + r)^t$.

**Practical Implication:** Continuous compounding (auto-invest) always produces faster growth than discrete compounding (standard), given the same underlying rate.

### B. Geometric Mean Property

The geometric mean ensures that:
- High win rates with small losses → Positive $r_{period}$
- Low win rates with large losses → Negative $r_{period}$ (unprofitable)
- Balanced strategies → Moderate $r_{period}$

**Validation:** $r_{period} > 0$ if and only if the strategy is profitable.

---

## 9. Validation Rules

All calculations must pass these validation checks:

### Input Validation
- $P_0 > 0$ and finite
- $P_{target} > P_0$ and finite
- $g_{\%} > 0$ and finite
- $l_{\%} > 0$ and finite
- $0 \leq w_{\%} \leq 100$ and finite
- $H > 0$ and finite

### Intermediate Validation
- $f > 0$ and finite
- $r_{period}$ is finite (can be negative if unprofitable)
- $LossFactor \geq 0.0001$ (prevents division by zero)

### Output Validation
- $r_{cont} > 0$ (for auto-invest) or return null
- $t_{goal} > 0$ and finite or return null
- All data points: $A_i > 0$ and finite
- All milestone days: $t_{milestone} \geq 0$ and finite

### Display Validation
- All displayed percentages: $0 \leq rate \leq 1000$ (reasonable bounds)
- All displayed days: $0 \leq days \leq 10000$ (reasonable bounds)
- Invalid values show as "∞" or "—"

---

## 10. Code Implementation Notes

### Function Structure

```javascript
calculatePeriodRate(g%, l%, w%) → r_period
calculateAutoInvestResults(P0, Ptarget, r_period, H) → {totalDays, dataPoints, milestones, ...}
calculateStandardResults(P0, Ptarget, r_period, H) → {totalDays, dataPoints, milestones, ...}
```

### Key Implementation Details

1. **No Mock Data:** All values come from actual calculations
2. **Full Validation:** Every calculation result is validated before use
3. **Modular Design:** Changing inputs automatically recalculates all dependent values
4. **Mode Switching:** Toggling auto-invest recalculates using the appropriate formula

### Mathematical Consistency

- Auto-invest uses: $A = P_0 \times e^{(r_{cont} \times t)}$
- Standard uses: $A = P_0 \times (1 + r_{period})^n$ where $t = n \times H/24$
- Both respect user inputs: $P_0$, $P_{target}$, $g_{\%}$, $l_{\%}$, $w_{\%}$, $H$
- Both validate all intermediate and final results

---

## 11. Example Calculation

### Inputs
- $P_0 = €10,000$
- $P_{target} = €100,000$
- $g_{\%} = 1.76\%$
- $l_{\%} = 1.76\%$
- $w_{\%} = 100\%$
- $H = 9$ hours

### Step 1: Calculate Frequency
$$f = \frac{24}{9} = 2.67 \text{ trades/day}$$

### Step 2: Calculate Period Rate
$$w = 1.0$$
$$GainFactor = 1.0176$$
$$LossFactor = 0.9824$$
$$r_{period} = 1.0176^1 \times 0.9824^0 - 1 = 0.0176 = 1.76\%$$

### Step 3A: Auto-Invest Mode
$$r_{cont} = 0.0176 \times 2.67 = 0.0469 = 4.69\% \text{ per day (continuous)}$$
$$t_{goal} = \frac{\ln(100000 / 10000)}{0.0469} = \frac{\ln(10)}{0.0469} = 49.1 \text{ days}$$
$$EffectiveDailyRate = e^{0.0469} - 1 = 4.80\%$$

### Step 3B: Standard Mode
$$n = \frac{\ln(100000 / 10000)}{\ln(1.0176)} = \frac{\ln(10)}{\ln(1.0176)} = 131.4 \text{ periods}$$
$$t_{goal} = 131.4 \times \frac{9}{24} = 49.3 \text{ days}$$
$$EffectiveDailyRate = (1.0176)^{2.67} - 1 = 4.76\%$$

**Result:** Auto-invest reaches goal in 49.1 days vs Standard's 49.3 days (slightly faster due to continuous compounding).

---

## 12. Mathematical Guarantees

1. **Auto-Invest is Always Faster:** $t_{goal,auto} \leq t_{goal,std}$ for the same inputs
2. **Geometric Mean Accuracy:** $r_{period}$ reflects true expected growth
3. **Validation Safety:** All calculations are validated before display
4. **Modularity:** Changing any input recalculates all dependent values
5. **No Mock Data:** All displayed values come from actual calculations

---

*This document serves as the mathematical foundation for the Growth & Risk Simulator. All calculations in the codebase must follow these specifications.*
