# Wattiva EV Earnings Calculator

**Live App:** [https://new-chat-lpdr.bolt.host/](https://new-chat-lpdr.bolt.host/)

Calculate your potential annual earnings with Wattiva's smart EV charging platform.

## How the Earnings Calculator Works

The calculator determines your potential annual earnings based on how you use your EV. Here's what it considers:

### Basic Requirements
To qualify for earnings, you need to meet two minimum thresholds:
- **Annual Energy Usage**: At least 100 kWh per year (based on your driving distance and vehicle efficiency)
- **Daily Availability**: Your EV must be plugged in at least 4 hours per day on average

### The Calculation Process

1. **Calculate Your Annual Energy**
   - Takes your yearly driving distance (e.g., 20,000 km)
   - Multiplies by your vehicle's energy consumption (e.g., 18 kWh per 100 km)
   - Result: Your total annual energy usage (e.g., 3,600 kWh/year)

2. **Determine Your Flexibility Factor**
   - Multiplies your daily plugged hours by your charging power (e.g., 14 hours × 7.4 kW = 103.6)
   - Calculates flexibility: 103.6 ÷ (103.6 + 84) = 0.55 (55%)
   - Higher flexibility means Wattiva can better optimize when to charge your vehicle

3. **Calculate Base Reward**
   - Takes your annual energy minus the 100 kWh threshold (e.g., 3,600 - 100 = 3,500 kWh)
   - Multiplies by €0.096 per kWh reward rate (e.g., 3,500 × €0.096 = €336)
   - Applies your flexibility factor (e.g., €336 × 0.55 = €185)

4. **Apply Maximum Cap**
   - The final reward is capped at €250/year maximum
   - In this example, your earnings would be €185/year

### Why This Matters
The more flexible you are with charging times and the more energy you use, the more value you provide to the grid. Wattiva rewards you for allowing smart charging that helps balance renewable energy supply and demand.

## Features

- Calculate annual earnings based on driving distance and charging habits
- Adjust energy consumption, daily plugged hours, and charging power
- Real-time earnings calculation with flexibility factor
- Responsive design optimized for all devices

## Tech Stack

- React 18
- TypeScript
- Vite
- Tailwind CSS
- Lucide React Icons
