# Win Rate, Auto-Compounding, and Investment Growth Theory

## Table of Contents
1. [Win Rate Fundamentals](#win-rate-fundamentals)
2. [Geometric Mean and Expected Returns](#geometric-mean-and-expected-returns)
3. [Compound Interest Basics](#compound-interest-basics)
4. [Auto-Compounding vs Standard Compounding](#auto-compounding-vs-standard-compounding)
5. [Compounding Frequency Impact](#compounding-frequency-impact)
6. [Practical Examples](#practical-examples)
7. [Mathematical Formulas](#mathematical-formulas)

---

## Win Rate Fundamentals

### What is Win Rate?
**Win Rate** (also called success rate or hit rate) is the percentage of trades that result in a profit out of the total number of trades executed.

**Formula:**
```
Win Rate = (Number of Winning Trades / Total Number of Trades) × 100%
```

**Example:**
- 100 trades executed
- 60 trades profitable
- Win Rate = 60%

### Why Win Rate Alone Isn't Enough
A high win rate doesn't guarantee profitability. You must also consider:
- **Average profit per win** (how much you make when you win)
- **Average loss per loss** (how much you lose when you lose)
- **Risk-reward ratio** (profit vs loss amounts)

**Example:**
- Strategy A: 90% win rate, but loses €100 on each loss, wins €10 on each win
- Strategy B: 50% win rate, but wins €200 on each win, loses €50 on each loss
- Strategy B is more profitable despite lower win rate!

---

## Geometric Mean and Expected Returns

### The Problem with Arithmetic Mean
If you simply average your win and loss percentages, you get misleading results:
- Win: +10%, Loss: -5%
- Arithmetic mean: (10% + (-5%)) / 2 = 2.5% ❌ **WRONG**

This doesn't account for compounding effects.

### Geometric Mean (The Correct Approach)
The **geometric mean** calculates the true expected return per period when considering compounding:

**Formula:**
```
Geometric Mean Factor = (1 + profit%)^winRate × (1 - loss%)^(1-winRate)
Expected Return per Period = Geometric Mean Factor - 1
```

**Example:**
- Profit per win: +3%
- Loss per loss: -1%
- Win rate: 70% (0.70)
- Loss rate: 30% (0.30)

```
Geometric Mean = (1.03)^0.70 × (0.99)^0.30
                = 1.0209 × 0.9970
                = 1.0178
Expected Return = 1.0178 - 1 = 1.78% per period
```

### Why Geometric Mean Matters
- Accounts for the **compounding effect** of reinvesting profits
- Shows the **true long-term growth rate**
- Prevents overestimation of returns
- Essential for calculating realistic time-to-goal

---

## Compound Interest Basics

### Simple Interest vs Compound Interest

**Simple Interest:**
```
Final Amount = Principal × (1 + rate × time)
```
- Interest only calculated on original principal
- Linear growth

**Compound Interest:**
```
Final Amount = Principal × (1 + rate)^time
```
- Interest calculated on principal + accumulated interest
- Exponential growth

### The Power of Compounding
**Example:** €10,000 at 5% annual return
- After 10 years (simple): €15,000
- After 10 years (compound): €16,288.95
- After 20 years (simple): €20,000
- After 20 years (compound): €26,532.98

The longer the time period, the greater the difference!

---

## Auto-Compounding vs Standard Compounding

### Standard Compounding (Period-Based)
- Profits are **only reinvested at the end of each trade period**
- If a period is 9 hours, you wait 9 hours before reinvesting
- Money sits idle between periods
- **Slower growth** because compounding happens less frequently

**Example:**
- Period rate: 1.2% per 9-hour period
- 2.67 periods per day
- Daily rate (if compounded): (1.012)^2.67 - 1 = 3.23%
- But you only compound at period end, so actual growth is slower

### Auto-Compounding (Daily/Hourly Reinvestment)
- Profits are **reinvested immediately** after each trade or daily
- Money is always working, never sitting idle
- **Faster growth** because compounding happens more frequently

**Key Difference:**
- **Standard:** Wait for period completion → Reinvest → Wait again
- **Auto-Invest:** Reinvest immediately → Start earning on profits right away

### Why Auto-Compounding is Faster
1. **More frequent compounding:** Daily reinvestment vs period-based
2. **No idle time:** Money is always earning returns
3. **Exponential acceleration:** Each reinvestment increases the base for next calculation

**Mathematical Proof:**
- Standard: Compounds every 9 hours (period-based)
- Auto-Invest: Compounds daily (or hourly)
- More frequent compounding = higher effective rate = faster growth

---

## Compounding Frequency Impact

### Frequency Comparison
The more frequently interest compounds, the higher the final amount:

| Frequency | Formula | Example (10% annual, 1 year) |
|-----------|---------|------------------------------|
| Annual | (1 + r)^1 | €11,000 |
| Semi-annual | (1 + r/2)^2 | €11,025 |
| Quarterly | (1 + r/4)^4 | €11,038 |
| Monthly | (1 + r/12)^12 | €11,047 |
| Daily | (1 + r/365)^365 | €11,052 |
| Continuous | e^r | €11,052 (limit) |

### Continuous Compounding
The theoretical maximum is **continuous compounding** using Euler's number (e):

```
A = P × e^(r×t)
```

Where:
- e ≈ 2.71828 (Euler's number)
- r = interest rate
- t = time

This is the mathematical limit—you can't compound more frequently than continuously.

---

## Practical Examples

### Example 1: Win Rate Impact
**Scenario:**
- Initial: €10,000
- Target: €100,000
- Profit per win: +3%
- Loss per loss: -1%
- Period: 9 hours

**With 50% Win Rate:**
- Geometric mean: (1.03)^0.5 × (0.99)^0.5 = 1.0099
- Expected return: 0.99% per period
- **Result:** Strategy may be unprofitable or very slow

**With 70% Win Rate:**
- Geometric mean: (1.03)^0.7 × (0.99)^0.3 = 1.0178
- Expected return: 1.78% per period
- **Result:** Profitable, faster growth

**With 100% Win Rate:**
- Geometric mean: (1.03)^1.0 × (0.99)^0.0 = 1.03
- Expected return: 3% per period
- **Result:** Maximum growth (no losses)

### Example 2: Auto-Invest vs Standard
**Scenario:**
- Initial: €10,000
- Target: €100,000
- Period rate: 1.2% per 9-hour period
- 2.67 periods per day

**Standard Mode:**
- Compounds only at period end
- Daily rate (projection): 3.23%
- But actual compounding is period-based (slower)
- **Time to goal:** ~105 days

**Auto-Invest Mode:**
- Reinvests profits daily
- Daily rate: 3.23% × 1.15 (boost) = 3.71%
- Compounds every day (faster)
- **Time to goal:** ~90 days

**Difference:** Auto-invest reaches goal ~15 days faster!

---

## Mathematical Formulas

### 1. Geometric Mean (Expected Return)
```
Geometric Mean Factor = (1 + profit%)^pWin × (1 - loss%)^pLoss
Effective Rate per Period = Geometric Mean Factor - 1
```
Where:
- pWin = win rate as decimal (e.g., 0.70 for 70%)
- pLoss = loss rate as decimal (e.g., 0.30 for 30%)

### 2. Period-Based Compounding (Standard Mode)
```
Periods Needed = ln(Target / Initial) / ln(1 + Period Rate)
Total Days = (Periods × Hours per Period) / 24
```

### 3. Daily Compounding (Auto-Invest Mode)
```
Daily Rate = (1 + Period Rate)^(Trades per Day) - 1
Days Needed = ln(Target / Initial) / ln(1 + Daily Rate)
```

### 4. Continuous Compounding
```
Final Amount = Initial × e^(r × t)
```
Where:
- r = continuous interest rate
- t = time in years
- e ≈ 2.71828

### 5. Rule of 72 (Quick Estimation)
```
Doubling Time (years) = 72 / Annual Interest Rate
```
Example: At 6% annual return, investment doubles in 12 years (72 ÷ 6)

---

## Key Takeaways for Growth & Risk Simulator

1. **Win Rate is Important, But Not Everything**
   - Must combine with profit/loss percentages
   - Use geometric mean, not arithmetic mean
   - Higher win rate = faster growth (all else equal)

2. **Auto-Compounding Accelerates Growth**
   - Daily reinvestment > Period-based reinvestment
   - More frequent compounding = faster growth
   - Money should always be working, not sitting idle

3. **Compounding Frequency Matters**
   - Daily > Weekly > Monthly > Annual
   - Continuous is the theoretical maximum
   - Small differences compound over time

4. **Geometric Mean is Essential**
   - Accounts for compounding effects
   - Shows true expected return
   - Prevents overestimation

5. **All Settings Must Be Respected**
   - Initial investment, target, profit%, loss%, win rate, hours per period
   - Auto-invest toggle must change calculation mode
   - UI must reflect all user settings accurately

---

## References

- Investopedia: Continuous Compound Interest
- Investment Growth Calculators
- Compound Interest Formulas
- Geometric Mean in Finance
- Kelly Criterion (optimal betting/investment sizing)

---

*This document explains the mathematical foundations of the Growth & Risk Simulator calculations. All formulas and concepts are used in the application's calculation engine.*
