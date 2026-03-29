# Growth & Risk Simulator

A React-based compounding calculator that simulates investment growth with variable win/loss rates. Built with Vite and designed for Netlify deployment.

![Growth & Risk Simulator](https://img.shields.io/badge/React-18.2.0-61DAFB?logo=react)
![Vite](https://img.shields.io/badge/Vite-5.0.8-646CFF?logo=vite)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.3.6-38B2AC?logo=tailwind-css)

## 🚀 Features

- **Interactive Compounding Calculator**: Calculate growth with customizable profit/loss percentages and win rates
- **Auto-Invest Mode**: Continuous compounding (e^rt) for faster growth visualization
- **Standard Mode**: Discrete period-based compounding for realistic trading scenarios
- **Real-Time Projections**: Animated SVG graph showing wealth accumulation over time
- **Milestone Tracking**: Monitor progress toward 2x, 10x, halfway point, and final goal
- **Calculation Transparency**: Detailed breakdown of all formulas and intermediate values
- **Mobile Responsive**: Fully optimized for mobile, tablet, and desktop devices
- **Beautiful UI**: Dark theme with vibrant color accents matching modern dashboard designs

## 📊 Mathematical Foundation

The simulator uses **geometric mean** to calculate effective period rates, accounting for the volatility of wins and losses:

- **Geometric Mean**: `(1 + profit%)^winRate × (1 - loss%)^(1-winRate) - 1`
- **Auto-Invest Mode**: Uses continuous compounding `A = P × e^(rt)` for faster growth
- **Standard Mode**: Uses discrete compounding `A = P × (1+r)^n` for period-based growth

See [Mathematical Specifications](docs/MATHEMATICAL_SPECIFICATIONS.md) for complete formulas and theory.

## 🛠️ Technology Stack

- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first styling
- **Lucide React** - Icon library
- **Netlify** - Hosting platform

## 📦 Installation

```bash
# Clone the repository
git clone https://github.com/zerwiz/GrowthCalculator.git
cd GrowthCalculator

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🚀 Deployment

### Option 1: Netlify Drag & Drop (Quickest)

1. Build the project:
   ```bash
   npm run build
   ```
2. Drag and drop the `dist` folder to [Netlify Drop](https://app.netlify.com/drop)

### Option 2: Netlify Git Integration (Recommended)

1. Push your code to GitHub
2. Connect your repository to Netlify
3. Netlify will automatically build and deploy using `netlify.toml`

### Option 3: Netlify CLI

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login to Netlify
netlify login

# Deploy
netlify deploy --prod
```

## 🎨 Color Theme

The app uses a vibrant color palette:

- **Blue** (#B7D3FF): Time / Initial investment
- **Purple** (#C084FC): Target / Wealth goals
- **Dark Purple** (#7C3AED): Logo accent
- **Green** (#4ADE80): Profit / Success
- **Pink** (#F472B6): Loss / Risk
- **Background**: slate-950, slate-900
- **Borders**: slate-800

## 📁 Project Structure

```
/
├── src/
│   ├── App.jsx          # Main React component
│   ├── calculations.js  # Calculation engine (isolated logic)
│   ├── main.jsx         # Entry point
│   └── index.css        # Global styles + Tailwind
├── docs/
│   ├── CALCULATION_THEORY.md           # Financial concepts
│   ├── MATHEMATICAL_SPECIFICATIONS.md  # Complete formulas
│   ├── PRODUCT_DOCUMENTATION.md        # Product overview
│   └── UI_CALCULATION_MAP.md           # UI element mapping
├── index.html           # HTML template
├── package.json         # Dependencies
├── vite.config.js       # Vite configuration
├── netlify.toml         # Netlify deployment config
├── tailwind.config.js   # Tailwind configuration
└── .cursorrules         # Cursor IDE rules
```

## 🔬 Calculation Modes

### Auto-Invest Mode (Continuous Compounding)

- **Formula**: `A = P × e^(rt)` where `r = Period Rate × Trades per Day`
- **Time**: `t = ln(Target/Initial) / Continuous Daily Rate`
- **Why Faster**: Continuous compounding (e^rt) is mathematically faster than discrete compounding ((1+r)^t)
- **Use Case**: Theoretical maximum growth with immediate profit reinvestment

### Standard Mode (Discrete Compounding)

- **Formula**: `A = P × (1+r)^n` where `n = Periods`
- **Time**: `t = n × (Hours per Period / 24)`
- **Why Slower**: Must wait for each full period to complete before reinvesting
- **Use Case**: Realistic trading scenarios with period-based compounding

## 📚 Documentation

- **[Mathematical Specifications](docs/MATHEMATICAL_SPECIFICATIONS.md)** - Complete formulas and mathematical foundation
- **[Calculation Theory](docs/CALCULATION_THEORY.md)** - Financial concepts and compounding theory
- **[Product Documentation](docs/PRODUCT_DOCUMENTATION.md)** - Product overview and user guide
- **[UI Calculation Map](docs/UI_CALCULATION_MAP.md)** - UI element mapping and requirements

## ✅ Validation & Safety

All calculations include comprehensive validation:

- Input validation (positive numbers, finite values)
- Intermediate validation (rate calculations, division by zero checks)
- Output validation (finite results, reasonable bounds)
- Display validation (shows "∞" or "—" for invalid results)

**No mock data** - All displayed values come from actual validated calculations.

## 🧪 Testing

The application has been tested for:

- ✅ Calculation accuracy with known values
- ✅ Edge cases (zero, negative, very large numbers)
- ✅ Auto-invest showing faster growth than standard
- ✅ UI elements updating when auto-invest toggles
- ✅ Mobile responsiveness
- ✅ Graph animation
- ✅ Milestone calculations

## 🤝 Contributing

Contributions are welcome! Please ensure:

1. All calculations follow the [Mathematical Specifications](docs/MATHEMATICAL_SPECIFICATIONS.md)
2. UI elements show differences between auto-invest ON/OFF modes
3. All calculations are validated (no mock data)
4. Code follows the patterns in `.cursorrules`

## 📄 License

This project is open source and available under the MIT License.

## 🔗 Links

- **Repository**: [https://github.com/zerwiz/GrowthCalculator](https://github.com/zerwiz/GrowthCalculator)
- **Live Demo**: (Add your Netlify URL here)

---

Built with ❤️ using React, Vite, and Tailwind CSS
