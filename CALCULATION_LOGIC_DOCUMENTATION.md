# FlexValue Calculator - Calculation Logic Documentation

## Overview

The FlexValue Calculator determines the annual earnings potential for electric vehicle (EV) owners participating in Wattiva's grid flexibility program. The calculation engine uses a sophisticated formula that considers energy consumption, charging behavior, and grid flexibility factors to estimate annual rewards.

## Core Calculation Formula

The final reward calculation follows this logic:

```
IF (Energy_Consumption < 100 kWh/year OR Plugged_Hours < 4 hours/day)
  THEN Reward = 0
ELSE
  Base_Reward = 0.096 × (Energy_Consumption - 100) × Flexibility_Factor
  Final_Reward = MAX(0, MIN(250, ROUND(Base_Reward)))
```

## Input Parameters

All calculator modes use the same core input parameters:

| Parameter | Description | Units | Validation Range |
|-----------|-------------|-------|------------------|
| `annual_km` | Annual driving distance | kilometers | 1,000 - 100,000 km |
| `consumption_rate` | Vehicle energy efficiency | kWh per 100km | 8 - 35 kWh/100km |
| `plugged_hours` | Daily plugged-in duration | hours per day | 0 - 24 hours |
| `charging_power` | Charger power rating | kilowatts | 2 - 22 kW |

### Validation Differences by Mode:

- **Simple Mode**: More restrictive ranges (1,000-50,000 km, 10-25 kWh/100km, 4-24h, 3-11kW)
- **Value-First Mode**: More lenient ranges to accommodate diverse users
- **Advanced Mode**: Same as Simple Mode

## Step-by-Step Calculation Process

### 1. Annual Energy Consumption

```typescript
Annual_Energy_Consumption = (annual_km × consumption_rate) / 100
```

**Example:**
- Annual km: 15,000 km
- Consumption rate: 18 kWh/100km
- Result: (15,000 × 18) / 100 = 2,700 kWh/year

### 2. Flexibility Factor

The flexibility factor represents the EV's capacity to provide grid services based on charging infrastructure and availability:

```typescript
HP_Product = plugged_hours × charging_power
Flexibility_Factor = HP_Product / (HP_Product + 84)
```

The constant `84` is a calibration factor that normalizes the flexibility score.

**Example:**
- Plugged hours: 12 hours/day
- Charging power: 7.4 kW
- HP Product: 12 × 7.4 = 88.8
- Flexibility Factor: 88.8 / (88.8 + 84) = 0.514 (51.4%)

### 3. Threshold Validation

Two mandatory thresholds must be met:

#### Energy Threshold
```typescript
meets_energy_threshold = energy_consumption >= 100 kWh/year
```

#### Availability Threshold
```typescript
meets_availability_threshold = plugged_hours >= 4 hours/day
```

If either threshold fails, the reward is automatically 0.

### 4. Grid Reward Calculation

```typescript
if (!meets_energy_threshold || !meets_availability_threshold) {
  return 0
}

base_reward = 0.096 × (energy_consumption - 100) × flexibility_factor
final_reward = Math.max(0, Math.min(250, Math.round(base_reward)))
```

**Example with all components:**
- Energy consumption: 2,700 kWh/year ✅ (> 100)
- Plugged hours: 12 hours/day ✅ (≥ 4)
- Flexibility factor: 0.514
- Base reward: 0.096 × (2,700 - 100) × 0.514 = 128.2
- Final reward: €128/year (within 0-250 cap)

## Constants and Coefficients

| Constant | Value | Purpose |
|----------|-------|---------|
| Minimum energy threshold | 100 kWh/year | Ensures minimum grid value |
| Minimum availability | 4 hours/day | Ensures adequate flexibility |
| Reward coefficient | 0.096 €/kWh | Converts energy to monetary value |
| Flexibility calibration | 84 | Normalizes flexibility calculation |
| Maximum reward cap | 250 €/year | Prevents excessive payouts |

## Range Estimation

The calculator provides uncertainty ranges:

```typescript
variance = reward × 0.1  // ±10% variance
range = {
  low: Math.max(0, Math.round(reward - variance)),
  typical: reward,
  high: Math.min(250, Math.round(reward + variance))
}
```

## Key Performance Drivers

The system generates human-readable explanations based on input values:

### Energy Consumption Categories:
- Below threshold: < 100 kWh/year
- Low: 100-999 kWh/year  
- Moderate: 1,000-2,999 kWh/year
- High: 3,000+ kWh/year

### Availability Categories:
- Insufficient: < 4 hours/day
- Basic: 4-7 hours/day
- Good: 8-15 hours/day
- Excellent: 16+ hours/day

### Charging Power Categories:
- Standard: < 7 kW
- Fast: 7-10 kW
- Rapid: 11+ kW

### Flexibility Score Categories:
- Low: < 30%
- Moderate: 30-69%
- High: 70%+

### Reward Categories:
- No reward: €0
- Low: €1-49
- Moderate: €50-149
- High: €150-249
- Maximum: €250 (capped)

## Formula Rationale

### Why These Specific Values?

1. **100 kWh minimum**: Ensures participants provide meaningful grid value
2. **4-hour minimum**: Adequate time window for grid flexibility services
3. **0.096 coefficient**: Calibrated to market rates for grid flexibility services
4. **84 calibration constant**: Normalizes flexibility across different charging scenarios
5. **250 EUR cap**: Prevents unrealistic earnings expectations and manages program costs

### Grid Services Context

The flexibility factor represents the EV's ability to:
- Shift charging to off-peak hours
- Provide frequency regulation
- Participate in demand response programs
- Support renewable energy integration

Higher flexibility (longer plugged-in time + higher charging power) enables more valuable grid services, hence higher rewards.

## Calculation Examples

### Example 1: Typical Urban Commuter
```
Inputs:
- Annual km: 12,000
- Consumption: 16 kWh/100km  
- Plugged hours: 10 hours/day
- Charging power: 7.4 kW

Calculations:
- Energy consumption: 1,920 kWh/year ✅
- Flexibility factor: (10 × 7.4) / (74 + 84) = 0.468 ✅
- Base reward: 0.096 × (1,920 - 100) × 0.468 = 81.7
- Final reward: €82/year
```

### Example 2: High-Mileage Fleet Vehicle
```
Inputs:
- Annual km: 40,000
- Consumption: 20 kWh/100km
- Plugged hours: 14 hours/day  
- Charging power: 11 kW

Calculations:
- Energy consumption: 8,000 kWh/year ✅
- Flexibility factor: (14 × 11) / (154 + 84) = 0.647 ✅
- Base reward: 0.096 × (8,000 - 100) × 0.647 = 491.2
- Final reward: €250/year (capped at maximum)
```

### Example 3: Ineligible Vehicle
```
Inputs:
- Annual km: 5,000
- Consumption: 15 kWh/100km
- Plugged hours: 2 hours/day
- Charging power: 3.7 kW

Calculations:
- Energy consumption: 750 kWh/year ❌ (< 100)
- Plugged hours: 2 hours/day ❌ (< 4)
- Final reward: €0/year (thresholds not met)
```

## Technical Implementation

The calculation engine is implemented in TypeScript with:

- **Type safety**: Strict interfaces for inputs and outputs
- **Validation**: Input range checking for all parameters  
- **Error handling**: Graceful handling of invalid inputs
- **Consistency**: Same core logic across all calculator modes
- **Maintainability**: Modular functions for each calculation step

The engine supports three calculator modes with different UX approaches but identical calculation logic:
- **Simple**: Straightforward input collection
- **Value-First**: Question-based progressive disclosure
- **Advanced**: Detailed inputs with analytics

## Testing and Validation

Key test cases should cover:
- Boundary conditions (exactly 100 kWh, 4 hours, etc.)
- Maximum reward scenarios 
- Zero reward scenarios (threshold failures)
- Input validation edge cases
- Floating point precision in calculations
- Rounding behavior consistency

This documentation ensures the calculation logic is transparent, maintainable, and can be accurately implemented across different platforms and interfaces.