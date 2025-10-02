"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { SimpleAvailabilityPicker, getPluggedHoursFromPattern, type ParkingPattern } from "@/components/simple-availability-picker"
import { ValueFirstResults } from "@/components/value-first-results"
import {
  calculateEarningsValueFirst,
  type ValueFirstInputs,
  type EarningsResult,
} from "@/lib/calculation-engine"
import {
  Zap,
  Car,
  Fuel,
  Plug,
  HelpCircle,
  Calculator,
} from "lucide-react"

// Common charger power options
const CHARGER_POWER_OPTIONS = [
  { value: "3.7", label: "3.7 kW (Standard home)" },
  { value: "7.4", label: "7.4 kW (Fast home)" },
  { value: "11", label: "11 kW (Three-phase)" },
  { value: "22", label: "22 kW (Rapid)" },
]

export default function WattivaCalculator() {
  const [results, setResults] = useState<EarningsResult | null>(null)
  const [isCalculating, setIsCalculating] = useState(false)
  const [wattivaSignupUrl, setWattivaSignupUrl] = useState("https://wattiva.sk")
  const [showAdvanced, setShowAdvanced] = useState(false)

  // Value-first inputs with smart defaults
  const [inputs, setInputs] = useState<ValueFirstInputs>({
    annual_km: 15000, // Reasonable European average
    consumption_rate: 18, // Typical EV consumption
    plugged_hours: 12, // Typical commuter pattern
    charging_power: 7.4, // Most common home charger
  })

  const [parkingPattern, setParkingPattern] = useState<ParkingPattern>("typical-commuter")

  const handleInputChange = (field: keyof ValueFirstInputs, value: number) => {
    setInputs((prev) => ({ ...prev, [field]: value }))
    setResults(null)
  }

  const handleParkingPatternChange = (pattern: ParkingPattern) => {
    setParkingPattern(pattern)
    const pluggedHours = getPluggedHoursFromPattern(pattern)
    setInputs((prev) => ({ ...prev, plugged_hours: pluggedHours }))
    setResults(null)
  }

  const handleCalculate = async () => {
    if (isCalculating) return

    setIsCalculating(true)
    
    // Add a small delay for better UX
    await new Promise((resolve) => setTimeout(resolve, 800))

    const result = calculateEarningsValueFirst(inputs)
    setResults(result)
    setIsCalculating(false)
  }

  const handleSignup = () => {
    console.log('Opening Wattiva signup:', wattivaSignupUrl)
    window.open(wattivaSignupUrl, "_blank", "noopener,noreferrer")
  }

  // Auto-calculate when inputs change
  useEffect(() => {
    const timeout = setTimeout(() => {
      handleCalculate()
    }, 500) // Debounce for better UX

    return () => clearTimeout(timeout)
  }, [inputs])

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-lg">
                <Zap className="h-5 w-5" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-foreground">Wattiva</h1>
                <p className="text-sm text-muted-foreground">Turn your EV into a revenue stream</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Value-First Hero */}
        <div className="mb-12 text-center animate-in fade-in duration-1000">
          <h2 className="mb-4 text-4xl font-bold text-foreground bg-gradient-to-r from-green-600 to-primary bg-clip-text text-transparent">
            Earn €50-250/year While You Sleep
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Your parked EV can generate passive income by helping balance the electricity grid.
            Find out exactly how much you could earn.
          </p>
        </div>

        {/* Calculator Layout - Results First */}
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Results Section - Left Column */}
          <div>
            <ValueFirstResults 
              results={results}
              isCalculating={isCalculating}
              onSignup={handleSignup}
            />
          </div>
          {/* Input Section - Right Column */}
          <div className="space-y-6">
            <Card className="transition-all duration-300 hover:shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <HelpCircle className="h-5 w-5 text-primary" />
                  Tell us about your EV
                </CardTitle>
                <CardDescription>
                  Answer a few quick questions to calculate your earning potential
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-8">
                {/* 1. Annual Driving */}
                <div className="space-y-4">
                  <Label className="flex items-center gap-2 text-base font-medium">
                    <Car className="h-5 w-5 text-primary" />
                    How much do you drive per year?
                  </Label>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">5,000 km</span>
                      <span className="text-lg font-semibold text-primary">{inputs.annual_km.toLocaleString()} km/year</span>
                      <span className="text-sm text-muted-foreground">50,000 km</span>
                    </div>
                    <Slider
                      value={[inputs.annual_km]}
                      onValueChange={(value) => handleInputChange("annual_km", value[0])}
                      max={50000}
                      min={5000}
                      step={1000}
                      className="w-full"
                    />
                    <p className="text-sm text-muted-foreground">Average European driver: ~15,000 km/year</p>
                  </div>
                </div>

                {/* 2. Energy Consumption */}
                <div className="space-y-4">
                  <Label className="flex items-center gap-2 text-base font-medium">
                    <Fuel className="h-5 w-5 text-primary" />
                    What's your EV's energy consumption?
                  </Label>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">10 kWh/100km</span>
                      <span className="text-lg font-semibold text-primary">{inputs.consumption_rate} kWh/100km</span>
                      <span className="text-sm text-muted-foreground">30 kWh/100km</span>
                    </div>
                    <Slider
                      value={[inputs.consumption_rate]}
                      onValueChange={(value) => handleInputChange("consumption_rate", value[0])}
                      max={30}
                      min={10}
                      step={1}
                      className="w-full"
                    />
                    <p className="text-sm text-muted-foreground">Most EVs: 15-22 kWh/100km</p>
                  </div>
                </div>
                {/* 3. Parking Pattern */}
                <SimpleAvailabilityPicker 
                  value={parkingPattern}
                  onChange={handleParkingPatternChange}
                />

                {/* Advanced Options */}
                <div className="space-y-4">
                  <Button
                    variant="ghost"
                    onClick={() => setShowAdvanced(!showAdvanced)}
                    className="w-full justify-between"
                  >
                    <span>Advanced options</span>
                    <span className="text-xs">{showAdvanced ? '▼' : '▶'}</span>
                  </Button>
                  
                  {showAdvanced && (
                    <div className="space-y-6 p-4 bg-muted/30 rounded-lg animate-in slide-in-from-top duration-300">
                      {/* Charger Power */}
                      <div className="space-y-3">
                        <Label className="text-sm font-medium">Home Charger Power</Label>
                        <Select
                          value={inputs.charging_power.toString()}
                          onValueChange={(value) => handleInputChange("charging_power", parseFloat(value))}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {CHARGER_POWER_OPTIONS.map((option) => (
                              <SelectItem key={option.value} value={option.value}>
                                {option.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <p className="text-xs text-muted-foreground">Higher power = more flexibility = better earnings</p>
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-muted/30 py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm text-muted-foreground">
            Calculations based on European energy market data. Results are estimates and may vary.
          </p>
        </div>
      </footer>
    </div>
  )
}
