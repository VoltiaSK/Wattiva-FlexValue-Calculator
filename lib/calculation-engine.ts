export interface SimpleInputs {
  annual_km: number; // Annual driving distance in km
  consumption_rate: number; // Energy consumption rate in kWh/100km
  plugged_hours: number; // Daily plugged-in duration in hours
  charging_power: number; // Charger power rating in kW
}

export interface ValueFirstInputs {
  annual_km: number; // Annual driving distance in km
  consumption_rate: number; // Energy consumption rate in kWh/100km
  plugged_hours: number; // Daily plugged-in duration in hours (from parking pattern)
  charging_power: number; // Charger power rating in kW
}

export interface AdvancedInputs {
  annual_km: number; // Annual driving distance in km
  consumption_rate: number; // Energy consumption rate in kWh/100km
  plugged_hours: number; // Daily plugged-in duration in hours
  charging_power: number; // Charger power rating in kW
}

export interface EarningsResult {
  reward: number; // Annual reward in EUR
  energy_consumption: number; // Annual energy consumption in kWh
  flexibility_factor: number; // Flexibility factor (0-1)
  meets_energy_threshold: boolean; // Energy >= 100 kWh/year
  meets_availability_threshold: boolean; // Plugged hours >= 4 hours/day
  currency: string;
  range: {
    low: number;
    typical: number;
    high: number;
  };
  keyDrivers: string[];
}

/**
 * Calculates the annual energy consumption based on annual distance and consumption rate.
 */
function getAnnualEnergyConsumption(
  annual_km: number,
  consumption_rate: number
): number {
  return (annual_km * consumption_rate) / 100;
}

/**
 * Calculates the flexibility factor based on plugged hours and charging power.
 * Formula: (Plugged_Hours × Charging_Power) / (Plugged_Hours × Charging_Power + 84)
 */
function getFlexibilityFactor(
  plugged_hours: number,
  charging_power: number
): number {
  const hp_product = plugged_hours * charging_power;
  return hp_product / (hp_product + 84);
}

/**
 * Calculates the grid reward using the specified formula.
 * Formula: IF(OR(E < 100, Plugged_Hours < 4), 0,
 *          MAX(0, MIN(250, 0.096 * (E - 100) * Flexibility)))
 */
function calculateGridReward(
  energy_consumption: number,
  plugged_hours: number,
  flexibility_factor: number
): number {
  // Check threshold gates
  const meets_energy_threshold = energy_consumption >= 100;
  const meets_availability_threshold = plugged_hours >= 4;
  
  if (!meets_energy_threshold || !meets_availability_threshold) {
    return 0;
  }
  
  // Calculate base reward
  const base_reward = 0.096 * (energy_consumption - 100) * flexibility_factor;
  
  // Apply bounds and round
  return Math.max(0, Math.min(250, Math.round(base_reward)));
}

/**
 * Generates human-readable explanations of the key factors driving the reward.
 */
function generateKeyDrivers(
  energy_consumption: number,
  plugged_hours: number,
  charging_power: number,
  flexibility_factor: number,
  reward: number
): string[] {
  const drivers: string[] = [];

  // Energy consumption driver
  if (energy_consumption < 100) {
    drivers.push(`Energy consumption below threshold (${Math.round(energy_consumption)} kWh < 100 kWh)`);
  } else if (energy_consumption < 1000) {
    drivers.push(`Low energy consumption (${Math.round(energy_consumption)} kWh/year)`);
  } else if (energy_consumption < 3000) {
    drivers.push(`Moderate energy consumption (${Math.round(energy_consumption)} kWh/year)`);
  } else {
    drivers.push(`High energy consumption (${Math.round(energy_consumption)} kWh/year)`);
  }

  // Availability driver
  if (plugged_hours < 4) {
    drivers.push(`Insufficient plugged-in time (${plugged_hours}h < 4h daily)`);
  } else if (plugged_hours < 8) {
    drivers.push(`Basic availability (${plugged_hours}h daily)`);
  } else if (plugged_hours < 16) {
    drivers.push(`Good availability (${plugged_hours}h daily)`);
  } else {
    drivers.push(`Excellent availability (${plugged_hours}h daily)`);
  }

  // Charging power driver
  if (charging_power < 7) {
    drivers.push(`Standard charger (${charging_power} kW)`);
  } else if (charging_power < 11) {
    drivers.push(`Fast charger (${charging_power} kW)`);
  } else {
    drivers.push(`Rapid charger (${charging_power} kW)`);
  }

  // Flexibility driver
  if (flexibility_factor < 0.3) {
    drivers.push(`Low flexibility score (${Math.round(flexibility_factor * 100)}%)`);
  } else if (flexibility_factor < 0.7) {
    drivers.push(`Moderate flexibility score (${Math.round(flexibility_factor * 100)}%)`);
  } else {
    drivers.push(`High flexibility score (${Math.round(flexibility_factor * 100)}%)`);
  }

  // Reward driver
  if (reward === 0) {
    drivers.push("No reward - thresholds not met");
  } else if (reward < 50) {
    drivers.push(`Low reward potential (${reward} EUR/year)`);
  } else if (reward < 150) {
    drivers.push(`Moderate reward potential (${reward} EUR/year)`);
  } else if (reward < 250) {
    drivers.push(`High reward potential (${reward} EUR/year)`);
  } else {
    drivers.push("Maximum reward (250 EUR/year cap)");
  }

  return drivers;
}

/**
 * Core calculation function that processes the inputs and returns the result.
 */
function runCalculation(
  annual_km: number,
  consumption_rate: number,
  plugged_hours: number,
  charging_power: number
): EarningsResult {
  const energy_consumption = getAnnualEnergyConsumption(annual_km, consumption_rate);
  const flexibility_factor = getFlexibilityFactor(plugged_hours, charging_power);
  const reward = calculateGridReward(energy_consumption, plugged_hours, flexibility_factor);
  
  const meets_energy_threshold = energy_consumption >= 100;
  const meets_availability_threshold = plugged_hours >= 4;

  // Calculate range with some variance for uncertainty
  const variance = reward * 0.1; // ±10% variance
  const low = Math.max(0, Math.round(reward - variance));
  const high = Math.min(250, Math.round(reward + variance));

  return {
    reward,
    energy_consumption,
    flexibility_factor,
    meets_energy_threshold,
    meets_availability_threshold,
    currency: "EUR",
    range: {
      low,
      typical: reward,
      high,
    },
    keyDrivers: generateKeyDrivers(
      energy_consumption,
      plugged_hours,
      charging_power,
      flexibility_factor,
      reward
    ),
  };
}

export function calculateEarningsSimple(
  inputs: SimpleInputs
): EarningsResult | null {
  // Validate inputs
  if (
    inputs.annual_km < 1000 || inputs.annual_km > 50000 ||
    inputs.consumption_rate < 10 || inputs.consumption_rate > 25 ||
    inputs.plugged_hours < 4 || inputs.plugged_hours > 24 ||
    inputs.charging_power < 3 || inputs.charging_power > 11
  ) {
    return null;
  }

  return runCalculation(
    inputs.annual_km,
    inputs.consumption_rate,
    inputs.plugged_hours,
    inputs.charging_power
  );
}

export function calculateEarningsValueFirst(
  inputs: ValueFirstInputs
): EarningsResult | null {
  // More lenient validation for user-friendly experience
  if (
    inputs.annual_km < 1000 || inputs.annual_km > 100000 ||
    inputs.consumption_rate < 8 || inputs.consumption_rate > 35 ||
    inputs.plugged_hours < 0 || inputs.plugged_hours > 24 ||
    inputs.charging_power < 2 || inputs.charging_power > 22
  ) {
    return null;
  }

  return runCalculation(
    inputs.annual_km,
    inputs.consumption_rate,
    inputs.plugged_hours,
    inputs.charging_power
  );
}

export function calculateEarningsAdvanced(
  inputs: AdvancedInputs
): EarningsResult | null {
  // Validate inputs
  if (
    inputs.annual_km < 1000 || inputs.annual_km > 50000 ||
    inputs.consumption_rate < 10 || inputs.consumption_rate > 25 ||
    inputs.plugged_hours < 4 || inputs.plugged_hours > 24 ||
    inputs.charging_power < 3 || inputs.charging_power > 11
  ) {
    return null;
  }

  return runCalculation(
    inputs.annual_km,
    inputs.consumption_rate,
    inputs.plugged_hours,
    inputs.charging_power
  );
}
