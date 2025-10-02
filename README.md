# Wattiva FlexValue Calculator

![Wattiva Logo](https://via.placeholder.com/150x50?text=Wattiva+Logo)

A modern, interactive web application that helps electric vehicle owners estimate their potential earnings from participating in energy markets through Wattiva's smart charging platform.

## 🌟 Features

### Dual Mode Operation
- **Simple Mode**: Quick 2-step estimation for users who want immediate results
- **Advanced Mode**: Detailed configuration with weekly charging schedules and precise calculations

### Smart Calculations
- Real-time earnings estimation based on:
  - Annual mileage
  - Energy consumption rate
  - Charging power capacity
  - Weekly charging availability
- Probabilistic results showing P10, P50, and P90 scenarios
- CO₂ savings calculations

### Interactive UI Components
- Responsive design built with Next.js and Tailwind CSS
- Animated sliders for intuitive input
- Weekly schedule grid for charging patterns
- Real-time calculation updates
- Progress indicators and validation

## 🚀 Getting Started

### Prerequisites
- Node.js 18.0 or later
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/Wattiva-FlexValue-Calculator.git
   cd Wattiva-FlexValue-Calculator
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000` to see the application in action.

### Building for Production

```bash
npm run build
npm start
```

## 📊 How It Works

### Simple Mode Flow
1. User enters annual mileage (1,000 - 100,000 km)
2. User enters average consumption (1 - 100 kWh/100km)
3. Automatic calculation displays typical earnings (P50)

### Advanced Mode Features
- **Charger Configuration**: Select from common power ratings (3.7kW, 7.4kW, 11kW, 22kW)
- **Weekly Schedule**: 7x24 grid to set charging availability
- **Energy Context**: Optional PV system and workplace charging settings
- **Detailed Results**: Low, typical, and high earnings scenarios

### Calculation Methodology

The calculator uses a sophisticated algorithm that considers:

```typescript
interface SimpleInputs {
  annual_km: number;
  consumption_rate: number;
  plugged_hours: number;
  charging_power: number;
}

interface AdvancedInputs {
  country: string;
  chargerPower: string;
  weeklySchedule: boolean[][];
  hasPV: boolean;
  pvCapacity: string;
  hasWorkCharging: boolean;
  mileage: number;
  consumption: number;
}
```

#### Key Calculations

1. **Annual Energy Consumption**
   ```
   Energy (kWh/year) = (Mileage × Consumption Rate) / 100
   ```

2. **Flexibility Potential**
   Based on plugged hours, charging power, and weekly schedule patterns

3. **Market Earnings Estimation**
   - P10 (10th percentile): Conservative estimate
   - P50 (50th percentile): Most likely scenario
   - P90 (90th percentile): Optimistic scenario

## 🎨 Design System

### Color Palette
- **Primary**: Blue (#3b82f6) for main actions and highlights
- **Accent**: Emerald (#10b981) for earnings and positive values
- **Background**: Neutral grays for clean, modern look
- **Cards**: Subtle borders and shadows for depth

### Typography
- **Headings**: Bold, gradient text for visual impact
- **Body**: Clean, readable sans-serif font
- **Labels**: Small, muted for hierarchy

### Animations
- Fade-in effects on page load
- Slide-in animations for results
- Smooth transitions on interactive elements
- Loading spinners for async operations

## 🔧 Technical Stack

### Frontend
- **Next.js 14**: React framework with App Router
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first styling
- **Lucide React**: Consistent icon library
- **Shadcn/ui**: High-quality component library

### Development Tools
- **ESLint**: Code quality and consistency
- **Prettier**: Code formatting
- **Git**: Version control

## 📁 Project Structure

```
Wattiva-FlexValue-Calculator/
├── app/
│   ├── page.tsx                 # Main application page
│   ├── layout.tsx               # Root layout
│   └── globals.css             # Global styles
├── components/
│   ├── ui/                     # Shadcn UI components
│   ├── weekly-schedule-grid.tsx # Charging schedule component
│   ├── advanced-details.tsx    # Advanced results display
│   └── earnings-chart.tsx      # Chart visualization (optional)
├── lib/
│   ├── calculation-engine.ts    # Core calculation logic
│   └── types.ts                # TypeScript type definitions
├── public/                     # Static assets
├── README.md                   # This file
├── package.json               # Project dependencies
├── tailwind.config.js         # Tailwind configuration
├── tsconfig.json              # TypeScript configuration
└── next.config.js             # Next.js configuration
```

## 🧪 Testing

### Running Tests
```bash
npm run test
# or
yarn test
```

### Test Coverage
- Component unit tests
- Calculation logic tests
- User interaction tests
- Responsive design tests

## 📈 Performance

### Optimization Features
- Lazy loading of components
- Optimized images and assets
- Efficient state management
- Minimal bundle size through tree-shaking

### Lighthouse Scores (Target)
- Performance: 95+
- Accessibility: 100
- Best Practices: 90+
- SEO: 90+

## 🔒 Security

### Measures Taken
- Input validation and sanitization
- XSS protection through React's built-in features
- HTTPS enforcement in production
- Secure dependency management

## 🌍 Accessibility

### Features
- Full keyboard navigation support
- Screen reader compatibility
- ARIA labels and roles
- High contrast mode support
- Focus management

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. **Fork the repository**
2. **Create a feature branch**
   ```bash
   git checkout -b feature/amazing-feature
   ```
3. **Commit your changes**
   ```bash
   git commit -m 'Add amazing feature'
   ```
4. **Push to the branch**
   ```bash
   git push origin feature/amazing-feature
   ```
5. **Open a Pull Request**

### Development Guidelines
- Follow the existing code style
- Write tests for new features
- Update documentation as needed
- Ensure accessibility compliance

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Wattiva Team**: For providing the domain expertise and requirements
- **Shadcn UI**: For the excellent component library
- **Tailwind CSS**: For the utility-first CSS framework
- **Next.js Team**: For the amazing React framework

## 📞 Support

For support, please:

1. Check the [documentation](docs/)
2. Search existing [issues](issues)
3. Create a new issue if needed

### Contact
- **Email**: support@wattiva.sk
- **Website**: [wattiva.sk](https://wattiva.sk)
- **GitHub Issues**: [Create an issue](issues/new)

## 🗺️ Roadmap

### Phase 1 (Current)
- ✅ Simple and Advanced modes
- ✅ Real-time calculations
- ✅ Responsive design
- ✅ TypeScript integration

### Phase 2 (Planned)
- 🔄 User account system
- 🔄 Historical data tracking
- 🔄 Mobile app companion
- 🔄 API integration

### Phase 3 (Future)
- 🔄 Machine learning optimization
- 🔄 Multi-language support
- 🔄 Advanced analytics dashboard
- 🔄 Integration with EV manufacturers

---

**Built with ❤️ by the Wattiva team**
