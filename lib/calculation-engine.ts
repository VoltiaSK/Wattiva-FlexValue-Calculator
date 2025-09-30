import { type CountryData, getCountryData } from "./market-data";

export interface SimpleInputs {
  country: string;
  mileage: number; // Annual mileage in km
  consumption: number; // kWh per 100km
}

export interface AdvancedInputs {
  country: string;
  chargerPower: string; // "3.7" | "7.4" | "11" | "22"
  weeklySchedule: boolean[][]; // 7x24 grid
  hasPV: boolean;
  pvCapacity: string;
  hasWorkCharging: boolean;
  mileage: number; // Annual mileage in km
  consumption: number; // kWh per 100km
}

export interface EarningsResult {
  netEarnings: number;
  billSavings: number;
  marketRewards: number;
  co2Savings: number;
  annualEnergyConsumption: number; // kWh per year
  currency: string;
  breakdown: {
    intradayArbitrage: number;
  };
  range: {
    low: number;
    typical: number;
    high: number;
  };
  keyDrivers: string[];
  marketParticipationRate: number;
  flexibilityScore: string;
  volatilityBenefit: string;
}

// A new interface for normalized parameters, used by the core calculation logic
interface CalculationParameters {
  countryData: CountryData;
  chargerPowerKw: number;
  availabilityHours: number;
  flexibilityFactor: number;
  mileage: number;
  consumption: number;
  hasPV: boolean;
  hasWorkCharging: boolean;
  weeklySchedule: boolean[][];
}

/**
 * Calculates the annual energy consumption based on mileage and consumption rate.
 */
function getAnnualEnergyConsumption(
  mileage: number,
  consumption: number
): number {
  return (mileage * consumption) / 100;
}

/**
 * Normalizes advanced inputs and derives key calculation parameters.
 */
function getAdvancedParameters(inputs: AdvancedInputs): CalculationParameters {
  const countryData = getCountryData(inputs.country)!;
  const chargerPowerKw = Number.parseFloat(inputs.chargerPower);
  const totalHours = inputs.weeklySchedule.flat().filter(Boolean).length;
  const availabilityHours = totalHours / 7; // Average per day
  const flexibilityFactor = Math.min(1.0, availabilityHours / 12);

  return {
    countryData,
    chargerPowerKw,
    availabilityHours,
    flexibilityFactor,
    mileage: inputs.mileage,
    consumption: inputs.consumption,
    hasPV: inputs.hasPV,
    hasWorkCharging: inputs.hasWorkCharging,
    weeklySchedule: inputs.weeklySchedule,
  };
}

/**
 * Creates a set of parameters for the simple calculation based on user inputs and sensible defaults.
 */
function getSimpleParameters(inputs: SimpleInputs): CalculationParameters {
  const countryData = getCountryData(inputs.country)!;
  // Assume an average home charger and overnight availability
  const chargerPowerKw = 7.4;
  const availabilityHours = 10;
  const flexibilityFactor = 0.8;

  // Create a default weekly schedule for overnight charging (10 PM to 8 AM)
  const weeklySchedule = Array(7)
    .fill(null)
    .map(() =>
      Array(24)
        .fill(false)
        .map((_, hour) => hour >= 22 || hour < 8)
    );

  return {
    countryData,
    chargerPowerKw,
    availabilityHours,
    flexibilityFactor,
    mileage: inputs.mileage,
    consumption: inputs.consumption,
    hasPV: false,
    hasWorkCharging: false,
    weeklySchedule,
  };
}

/**
 * Calculates potential bill savings.
 * It prioritizes the detailed hourly savings, but falls back to a simpler peak/off-peak calculation if detailed data isn't available.
 */
function calculateBillSavings(params: CalculationParameters): number {
  // If we have detailed hourly savings, use them
  if (params.countryData.hourlySavings.length > 0) {
    const weeklySavingsKWh = params.weeklySchedule
      .map((dailySchedule, dayIndex) => {
        const dayOfWeek = [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ][dayIndex];
        return dailySchedule
          .map((isAvailable, hour) => {
            if (isAvailable) {
              const saving = params.countryData.hourlySavings.find(
                (s) => s.day_of_week === dayOfWeek && s.hour === hour
              );
              return saving ? saving.hourly_savings_kWh : 0;
            }
            return 0;
          })
          .reduce((sum, hourlySaving) => sum + hourlySaving, 0);
      })
      .reduce((sum, dailySaving) => sum + dailySaving, 0);
    return weeklySavingsKWh * 52 * params.countryData.offPeakTariff; // Using offPeakTariff as an average price for kWh saved
  }

  // Fallback to the old calculation method if no detailed data is available
  const annualEnergyConsumption = getAnnualEnergyConsumption(
    params.mileage,
    params.consumption
  );
  const dailyEnergyNeed = annualEnergyConsumption / 365;
  const naiveCostPerDay = dailyEnergyNeed * params.countryData.peakTariff;
  const optimizedCostPerDay = dailyEnergyNeed * params.countryData.offPeakTariff;
  const dailySavings =
    (naiveCostPerDay - optimizedCostPerDay) * params.flexibilityFactor;
  return dailySavings * 365;
}

/**
 * Calculates potential rewards from participating in grid services.
 */
function calculateMarketRewards(
  params: CalculationParameters
): EarningsResult["breakdown"] {
  const annualEnergyConsumption = getAnnualEnergyConsumption(
    params.mileage,
    params.consumption
  );
  const dailyEnergyNeed = annualEnergyConsumption / 365;
  const shiftableEnergy = Math.min(
    dailyEnergyNeed,
    params.chargerPowerKw * params.availabilityHours
  );
  const intradayArbitrage =
    (shiftableEnergy *
      params.countryData.avgIntradaySpread *
      365 *
      params.flexibilityFactor) /
    1000;

  return {
    intradayArbitrage: intradayArbitrage * params.countryData.performanceFactor,
  };
}

/**
 * Calculates CO2 savings from smart charging.
 */
function calculateCO2Savings(params: CalculationParameters): number {
  const dailyEnergyShift = 15 * params.flexibilityFactor; // kWh
  const co2IntensityDiff = 0.2; // kg CO2/kWh
  const dailyCO2Savings = dailyEnergyShift * co2IntensityDiff;
  return dailyCO2Savings * 365;
}

/**
 * Generates human-readable explanations of the key factors driving the earnings potential.
 */
function generateKeyDrivers(
  params: CalculationParameters,
  mode: "simple" | "advanced"
): string[] {
  const drivers: string[] = [];

  if (mode === "simple") {
    drivers.push(
      `Based on your mileage of ${params.mileage.toLocaleString()} km`
    );
    drivers.push(`Using an average ${params.chargerPowerKw} kW charger`);
    drivers.push("Assuming 10 hours of overnight flexibility");
  } else {
    if (params.chargerPowerKw >= 11) {
      drivers.push(`Your ${params.chargerPowerKw} kW charger provides excellent flexibility`);
    } else if (params.chargerPowerKw >= 22) {
      drivers.push(`Your ${params.chargerPowerKw} kW charger provides perfect flexibility`);
    } else if (params.chargerPowerKw >= 7.4) {
      drivers.push(`Your ${params.chargerPowerKw} kW charger provides great flexibility`);
    } else if (params.chargerPowerKw >= 3.7) {
      drivers.push(`Your ${params.chargerPowerKw} kW charger provides good flexibility`);
    } else {
      drivers.push("Your charger provides basic flexibility");
    }

    if (params.availabilityHours >= 10) {
      drivers.push(
        `You are available ${Math.round(params.availabilityHours)} hours daily`
      );
    } else if (params.availabilityHours >= 6) {
      drivers.push(
        `Moderate availability of ${Math.round(
          params.availabilityHours
        )} hours daily`
      );
    } else {
      drivers.push(
        `Limited availability of ${Math.round(
          params.availabilityHours
        )} hours daily`
      );
    }

    if (params.countryData.volatilityFactor > 0.25) {
      drivers.push("Your region has high price volatility");
    } else {
      drivers.push("Your region has moderate price volatility");
    }
  }

  return drivers;
}

/**
 * Core calculation function that processes the normalized parameters.
 */
function runCalculation(
  params: CalculationParameters,
  mode: "simple" | "advanced"
): EarningsResult {
  const billSavings = calculateBillSavings(params);
  const marketRewardsBreakdown = calculateMarketRewards(params);
  const totalMarketRewards = Object.values(marketRewardsBreakdown).reduce(
    (sum, val) => sum + val,
    0
  );
  const co2Savings = calculateCO2Savings(params);
  const annualEnergyConsumption = getAnnualEnergyConsumption(
    params.mileage,
    params.consumption
  );

  let bonusMultiplier = 1.0;
  if (params.hasPV) bonusMultiplier += 0.15;
  if (params.hasWorkCharging) bonusMultiplier += 0.1;

  const grossEarnings = (billSavings + totalMarketRewards) * bonusMultiplier;
  const wattivaFee = 0.3;
  const netEarnings = grossEarnings * (1 - wattivaFee);

  const volatility = params.countryData.volatilityFactor;
  const low = netEarnings * (1 - volatility);
  const high = netEarnings * (1 + volatility);

  const flexibilityScore =
    params.availabilityHours >= 12
      ? "High"
      : params.availabilityHours >= 6
      ? "Medium"
      : "Basic";

  const volatilityBenefit =
    params.countryData.volatilityFactor > 0.25 ? "High" : "Medium";

  return {
    netEarnings,
    billSavings: billSavings * bonusMultiplier * (1 - wattivaFee),
    marketRewards: totalMarketRewards * bonusMultiplier * (1 - wattivaFee),
    co2Savings,
    annualEnergyConsumption,
    currency: params.countryData.currency,
    breakdown: {
      intradayArbitrage:
        marketRewardsBreakdown.intradayArbitrage *
        bonusMultiplier *
        (1 - wattivaFee),
    },
    range: {
      low: Math.round(low),
      typical: Math.round(netEarnings),
      high: Math.round(high),
    },
    keyDrivers: generateKeyDrivers(params, mode),
    marketParticipationRate: 0.75, // 75%
    flexibilityScore,
    volatilityBenefit,
  };
}

export function calculateEarningsSimple(
  inputs: SimpleInputs
): EarningsResult | null {
  const countryData = getCountryData(inputs.country);
  if (!countryData) return null;
  const params = getSimpleParameters(inputs);
  return runCalculation(params, "simple");
}

export function calculateEarningsAdvanced(
  inputs: AdvancedInputs
): EarningsResult | null {
  const countryData = getCountryData(inputs.country);
  if (!countryData) return null;
  const params = getAdvancedParameters(inputs);
  return runCalculation(params, "advanced");
}