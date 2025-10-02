import { useState } from 'react';
import { Zap, Clock, TrendingUp, Leaf, Plug } from 'lucide-react';

interface AvailabilityOption {
  id: string;
  label: string;
  hours: number;
  description: string;
}

const availabilityOptions: AvailabilityOption[] = [
  { id: 'excellent', label: 'Mostly at home', hours: 20, description: 'Excellent' },
  { id: 'good', label: 'Regular commuter', hours: 14, description: 'Good' },
  { id: 'basic', label: 'Often away', hours: 6, description: 'Basic' },
  { id: 'insufficient', label: 'Rarely home', hours: 3, description: 'Insufficient' },
];

const chargingPowerOptions = [
  { value: 3.7, label: '3.7 kW', description: 'Standard' },
  { value: 7.4, label: '7.4 kW', description: 'Fast' },
  { value: 11, label: '11 kW', description: 'Rapid' },
];

function App() {
  const [annualKm, setAnnualKm] = useState(20000);
  const [consumption, setConsumption] = useState(18);
  const [pluggedHours, setPluggedHours] = useState(14);
  const [chargingPower, setChargingPower] = useState(7.4);

  const calculateEarnings = (): number => {
    const annualEnergy = (annualKm * consumption) / 100;

    const meetsEnergyThreshold = annualEnergy >= 100;
    const meetsAvailabilityThreshold = pluggedHours >= 4;

    if (!meetsEnergyThreshold || !meetsAvailabilityThreshold) {
      return 0;
    }

    const hpProduct = pluggedHours * chargingPower;
    const flexibilityFactor = hpProduct / (hpProduct + 84);

    const baseReward = 0.096 * (annualEnergy - 100) * flexibilityFactor;

    const finalReward = Math.max(0, Math.min(250, Math.round(baseReward)));

    return finalReward;
  };

  const earnings = calculateEarnings();
  const annualEnergy = (annualKm * consumption) / 100;
  const meetsThresholds = annualEnergy >= 100 && pluggedHours >= 4;

  return (
    <div className="min-h-screen bg-white py-6 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-5">
          <h1 className="text-4xl font-bold text-secondary-dark mb-2">
            Calculate Your EV Earnings
          </h1>
          <p className="text-base text-gray-600">
            Find out how much you could earn annually with Wattiva
          </p>
        </div>

        <div className="bg-gradient-to-br from-primary-purple to-secondary-light rounded-2xl p-5 mb-5 text-center shadow-lg">
          <div className="flex items-center justify-center gap-2 mb-1">
            <TrendingUp className="w-6 h-6 text-white" />
            <span className="text-5xl font-bold text-white">€{earnings}</span>
          </div>
          <p className="text-xl text-white font-semibold">/year</p>
          <p className="text-sm text-white/90 mt-1">Your estimated annual earnings with Wattiva</p>
          {!meetsThresholds && earnings === 0 && (
            <p className="text-xs text-white/80 mt-2 bg-white/10 rounded-lg px-3 py-1.5 inline-block">
              {annualEnergy < 100 && pluggedHours < 4
                ? 'Minimum 100 kWh/year and 4h/day needed'
                : annualEnergy < 100
                ? 'Minimum 100 kWh/year needed'
                : 'Minimum 4 hours/day plugged needed'}
            </p>
          )}
        </div>

        <div className="bg-white rounded-2xl shadow-md p-5 mb-5">
          <div className="space-y-5">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Zap className="w-5 h-5 text-primary-purple" />
                <label className="text-sm font-semibold text-secondary-dark">
                  Annual Driving Distance
                </label>
              </div>
              <input
                type="range"
                min="1000"
                max="50000"
                step="1000"
                value={annualKm}
                onChange={(e) => setAnnualKm(Number(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary-purple"
              />
              <div className="flex justify-between items-center mt-1.5">
                <span className="text-xs text-gray-500">1,000 km</span>
                <span className="text-lg font-semibold text-primary-purple">
                  {annualKm.toLocaleString()} km/year
                </span>
                <span className="text-xs text-gray-500">50,000 km</span>
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2 mb-2">
                <Zap className="w-5 h-5 text-primary-purple" />
                <label className="text-sm font-semibold text-secondary-dark">
                  Energy Consumption
                </label>
              </div>
              <input
                type="range"
                min="10"
                max="25"
                step="1"
                value={consumption}
                onChange={(e) => setConsumption(Number(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary-purple"
              />
              <div className="flex justify-between items-center mt-1.5">
                <span className="text-xs text-gray-500">10 kWh/100km</span>
                <span className="text-lg font-semibold text-primary-purple">
                  {consumption} kWh/100km
                </span>
                <span className="text-xs text-gray-500">25 kWh/100km</span>
              </div>
              <p className="text-xs text-gray-500 text-center mt-1">
                Annual: {Math.round(annualEnergy).toLocaleString()} kWh/year
              </p>
            </div>

            <div>
              <div className="flex items-center gap-2 mb-2">
                <Clock className="w-5 h-5 text-primary-purple" />
                <label className="text-sm font-semibold text-secondary-dark">
                  Daily Plugged Hours
                </label>
              </div>
              <input
                type="range"
                min="4"
                max="24"
                step="1"
                value={pluggedHours}
                onChange={(e) => setPluggedHours(Number(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary-purple"
              />
              <div className="flex justify-between items-center mt-1.5">
                <span className="text-xs text-gray-500">4h</span>
                <span className="text-lg font-semibold text-primary-purple">
                  {pluggedHours}h/day
                </span>
                <span className="text-xs text-gray-500">24h</span>
              </div>
              <div className="grid grid-cols-4 gap-2 mt-3">
                {availabilityOptions.map((option) => (
                  <button
                    key={option.id}
                    onClick={() => setPluggedHours(option.hours)}
                    className={`p-2 rounded-lg border transition-all text-center ${
                      pluggedHours === option.hours
                        ? 'border-primary-purple bg-primary-purple/5'
                        : 'border-gray-200 hover:border-primary-purple/50'
                    }`}
                  >
                    <div className="text-xs font-semibold text-secondary-dark">
                      {option.label}
                    </div>
                    <div className="text-xs text-gray-500 mt-0.5">
                      {option.hours}h
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2 mb-2">
                <Plug className="w-5 h-5 text-primary-purple" />
                <label className="text-sm font-semibold text-secondary-dark">
                  Charging Power
                </label>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {chargingPowerOptions.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => setChargingPower(option.value)}
                    className={`p-1.5 rounded-lg border transition-all text-center ${
                      chargingPower === option.value
                        ? 'border-primary-purple bg-primary-purple/5'
                        : 'border-gray-200 hover:border-primary-purple/50'
                    }`}
                  >
                    <div className="text-xs font-semibold text-secondary-dark">
                      {option.label}
                    </div>
                    <div className="text-xs text-gray-500 mt-0.5">
                      {option.description}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-center gap-2 text-sm text-gray-600 mb-5">
          <Leaf className="w-4 h-4 text-green-600" />
          <p>Help integrate renewable energy and reduce grid emissions</p>
        </div>

        <button className="w-full bg-primary-purple hover:opacity-90 text-white font-semibold text-lg py-4 px-8 rounded-full transition-opacity shadow-lg">
          Start Earning €{earnings}/year
        </button>
      </div>
    </div>
  );
}

export default App;
