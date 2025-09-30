"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Switch } from "@/components/ui/switch"
import { Slider } from "@/components/ui/slider"
import { WeeklyScheduleGrid } from "@/components/weekly-schedule-grid"
import { EarningsChart } from "@/components/earnings-chart"
import { AdvancedDetails } from "@/components/advanced-details"
import {
  calculateEarningsSimple,
  calculateEarningsAdvanced,
  type SimpleInputs,
  type AdvancedInputs,
  type EarningsResult,
} from "@/lib/calculation-engine"
import {
  Zap,
  Calculator,
  TrendingUp,
  Leaf,
  MapPin,
  Plug,
  Clock,
  Home,
  Settings,
  Battery,
  Fuel,
  Sun,
  Briefcase,
  Loader2,
  CheckCircle,
  AlertCircle,
  Car,
} from "lucide-react"

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]

export default function WattivaCalculator() {
  const [mode, setMode] = useState<"simple" | "advanced">("simple")
  const [results, setResults] = useState<EarningsResult | null>(null)
  const [isCalculating, setIsCalculating] = useState(false)
  const [showResults, setShowResults] = useState(false)
  const [validationErrors, setValidationErrors] = useState<string[]>([])
  const [wattivaSignupUrl, setWattivaSignupUrl] = useState("https://wattiva.sk")

  const [simpleInputs, setSimpleInputs] = useState<SimpleInputs>({
    country: "slovakia",
    mileage: 15000,
    consumption: 20,
  })

  const [advancedInputs, setAdvancedInputs] = useState<AdvancedInputs>({
    country: "slovakia", // Set Slovakia as pre-selected
    chargerPower: "7.4",
    weeklySchedule: Array(7)
      .fill(null)
      .map(() => Array(24).fill(false)),
    hasPV: false,
    pvCapacity: "5",
    hasWorkCharging: false,
    mileage: 15000,
    consumption: 20,
  })

  const validateInputs = () => {
    const errors: string[] = []

    if (mode === "simple") {
      if (!simpleInputs.mileage) errors.push("Please enter your mileage")
      if (!simpleInputs.consumption) errors.push("Please enter your average consumption")
    }

    setValidationErrors(errors)
    return errors.length === 0
  }

  const handleSimpleInputChange = (field: keyof SimpleInputs, value: string | number) => {
    setSimpleInputs((prev) => ({ ...prev, [field]: value }))
  }

  const handleAdvancedInputChange = (field: keyof AdvancedInputs, value: any) => {
    setAdvancedInputs((prev) => ({ ...prev, [field]: value }))
    setResults(null)
    setShowResults(false)
    setValidationErrors([])
  }

  const handleScheduleChange = (schedule: boolean[][]) => {
    setAdvancedInputs((prev) => ({
      ...prev,
      weeklySchedule: schedule,
    }));
    setResults(null);
    setShowResults(false);
    setValidationErrors([]);
  };

  const handleModeChange = (newMode: "simple" | "advanced") => {
    setMode(newMode)
    setResults(null)
    setShowResults(false)
    setValidationErrors([])
  }

  const handleCalculate = async () => {
    if (!validateInputs() || isCalculating) {
      return
    }

    setIsCalculating(true)
    setShowResults(false)

    await new Promise((resolve) => setTimeout(resolve, 1500))

    let result: EarningsResult | null = null

    if (mode === "simple") {
      result = calculateEarningsSimple(simpleInputs as SimpleInputs)
    } else {
      result = calculateEarningsAdvanced(advancedInputs as AdvancedInputs)
    }

    setResults(result)
    setIsCalculating(false)

    setTimeout(() => setShowResults(true), 100)
  }

  const isSimpleFormValid = simpleInputs.mileage && simpleInputs.consumption
  const isAdvancedFormValid = true

  const getFormProgress = () => {
    if (mode === "simple") {
      const fields = [simpleInputs.mileage, simpleInputs.consumption]
      return (fields.filter(Boolean).length / fields.length) * 100
    } else {
      const optionalFields = [
        advancedInputs.chargerPower,
        advancedInputs.weeklySchedule.some((day) => day.some(Boolean)) ? "schedule" : "",
        advancedInputs.consumption,
      ]
      const completedOptional = optionalFields.filter(Boolean).length
      return (
        ((completedOptional * 0.5) / (optionalFields.length * 0.5)) * 100
      )
    }
  }

  useEffect(() => {
    if (mode === 'simple' && isSimpleFormValid) {
      const timeout = setTimeout(() => {
        handleCalculate()
      }, 300)

      return () => clearTimeout(timeout)
    } else if (mode === 'advanced' && isAdvancedFormValid) {
      const timeout = setTimeout(() => {
        handleCalculate()
      }, 300)

      return () => clearTimeout(timeout)
    } else {
      setResults(null)
      setShowResults(false)
    }
  }, [mode, simpleInputs, advancedInputs, isSimpleFormValid, isAdvancedFormValid])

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
                <p className="text-sm text-muted-foreground">EV Flexibility Earnings Calculator</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="mb-12 text-center animate-in fade-in duration-1000">
          <h2 className="mb-4 text-4xl font-bold text-foreground bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Turn Your EV Into a Revenue Stream
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Discover how much you could earn annually by letting Wattiva's energy brain intelligently manage your
            vehicle's charging to participate in energy markets.
          </p>
        </div>

        {/* Mode Toggle */}
        <div className="mb-8 flex justify-center">
          <div className="flex rounded-lg border border-border bg-muted p-1 shadow-sm">
            <Button
              variant={mode === "simple" ? "default" : "ghost"}
              size="sm"
              onClick={() => handleModeChange("simple")}
              className="rounded-md transition-all duration-200 hover:scale-105"
            >
              <Calculator className="mr-2 h-4 w-4" />
              Simple Mode
            </Button>
            <Button
              variant={mode === "advanced" ? "default" : "ghost"}
              size="sm"
              onClick={() => handleModeChange("advanced")}
              className="rounded-md transition-all duration-200 hover:scale-105"
            >
              <TrendingUp className="mr-2 h-4 w-4" />
              Advanced Mode
            </Button>
          </div>
        </div>

        {/* Calculator Layout */}
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Input Section */}
          <Card className="transition-all duration-300 hover:shadow-lg">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <Calculator className="h-5 w-5 text-primary" />
                  {mode === "simple" ? "Quick Setup" : "Detailed Configuration"}
                </CardTitle>
                <div className="flex items-center gap-2">
                  <div className="h-2 w-16 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary transition-all duration-500 ease-out"
                      style={{ width: `${getFormProgress()}%` }}
                    />
                  </div>
                  <span className="text-xs text-muted-foreground">{Math.round(getFormProgress())}%</span>
                </div>
              </div>
              <CardDescription>
                {mode === "simple"
                  ? "Answer a few simple questions to get your earnings estimate"
                  : "Fine-tune your settings for a precise calculation"}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {validationErrors.length > 0 && (
                <div className="mb-4 p-3 rounded-lg bg-destructive/10 border border-destructive/20 animate-in slide-in-from-top duration-300">
                  <div className="flex items-center gap-2 text-destructive text-sm font-medium mb-2">
                    <AlertCircle className="h-4 w-4" />
                    Please fix the following issues:
                  </div>
                  <ul className="text-sm text-destructive space-y-1">
                    {validationErrors.map((error, index) => (
                      <li key={index} className="flex items-center gap-2">
                        <div className="h-1 w-1 rounded-full bg-destructive" />
                        {error}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="space-y-6">
                {mode === "simple" ? (
                  <div className="space-y-6 animate-in fade-in duration-500">
                    {/* Annual Mileage */}
                    <div className="space-y-3">
                      <Label className="flex items-center gap-2 text-sm font-medium">
                        <TrendingUp className="h-4 w-4 text-primary" />
                        Annual Mileage
                      </Label>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-muted-foreground">1000 km</span>
                          <span className="text-sm font-medium">{simpleInputs.mileage.toLocaleString()} km</span>
                          <span className="text-sm text-muted-foreground">100,000 km</span>
                        </div>
                        <Slider
                          value={[simpleInputs.mileage]}
                          onValueChange={(value) => handleSimpleInputChange("mileage", value[0])}
                          max={100000}
                          min={1000}
                          step={1000}
                          className="w-full"
                        />
                      </div>
                    </div>

                    {/* Average Fuel Consumption */}
                    <div className="space-y-3">
                      <Label className="flex items-center gap-2 text-sm font-medium">
                        <Fuel className="h-4 w-4 text-primary" />
                        Average Fuel Consumption (kWh/100km)
                      </Label>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-muted-foreground">1 kWh/100km</span>
                          <span className="text-sm font-medium">{simpleInputs.consumption} kWh/100km</span>
                          <span className="text-sm text-muted-foreground">100 kWh/100km</span>
                        </div>
                        <Slider
                          value={[simpleInputs.consumption]}
                          onValueChange={(value) => handleSimpleInputChange("consumption", value[0])}
                          max={100}
                          min={1}
                          step={1}
                          className="w-full"
                        />
                      </div>
                    </div>
                    {isCalculating ? (
                      <div className="flex items-center justify-center gap-2 p-3 text-sm text-muted-foreground">
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Calculating...
                      </div>
                    ) : null}
                  </div>
                ) : (
                  <div className="space-y-8 animate-in fade-in duration-500">
                    {/* Annual Mileage */}
                    <div className="space-y-3">
                      <Label className="flex items-center gap-2 text-sm font-medium">
                        <TrendingUp className="h-4 w-4 text-primary" />
                        Annual Mileage
                      </Label>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-muted-foreground">1000 km</span>
                          <span className="text-sm font-medium">{advancedInputs.mileage.toLocaleString()} km</span>
                          <span className="text-sm text-muted-foreground">100,000 km</span>
                        </div>
                        <Slider
                          value={[advancedInputs.mileage]}
                          onValueChange={(value) => handleAdvancedInputChange("mileage", value[0])}
                          max={100000}
                          min={1000}
                          step={1000}
                          className="w-full"
                        />
                      </div>
                    </div>

                    {/* Average Fuel Consumption */}
                    <div className="space-y-3">
                      <Label className="flex items-center gap-2 text-sm font-medium">
                        <Fuel className="h-4 w-4 text-primary" />
                        Average Fuel Consumption (kWh/100km)
                      </Label>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-muted-foreground">1 kWh/100km</span>
                          <span className="text-sm font-medium">{advancedInputs.consumption} kWh/100km</span>
                          <span className="text-sm text-muted-foreground">100 kWh/100km</span>
                        </div>
                        <Slider
                          value={[advancedInputs.consumption]}
                          onValueChange={(value) => handleAdvancedInputChange("consumption", value[0])}
                          max={100}
                          min={1}
                          step={1}
                          className="w-full"
                        />
                      </div>
                    </div>

                    <div className="rounded-lg border border-border bg-muted/30 p-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Battery className="h-4 w-4 text-primary" />
                          <span className="text-sm font-medium">Annual Energy Need</span>
                        </div>
                        <span className="text-sm font-bold text-primary">
                          {Math.round((advancedInputs.mileage * advancedInputs.consumption) / 100).toLocaleString()}{" "}
                          kWh/year
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-muted-foreground">
                        Calculated from your mileage and consumption rate.
                      </p>
                    </div>

                    {/* Charger & Connection */}
                    <div className="space-y-4">
                      <Label className="flex items-center gap-2 text-sm font-medium">
                        <Plug className="h-4 w-4 text-primary" />
                        Charger
                      </Label>
                      <div className="grid grid-cols-1 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="charger-power" className="text-xs text-muted-foreground">
                            Charger Power (kW)
                          </Label>
                          <Select
                            value={advancedInputs.chargerPower}
                            onValueChange={(value) => handleAdvancedInputChange("chargerPower", value)}
                          >
                            <SelectTrigger className="transition-all duration-200 hover:border-primary/50 focus:border-primary">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="3.7">3.7 kW</SelectItem>
                              <SelectItem value="7.4">7.4 kW</SelectItem>
                              <SelectItem value="11">11 kW</SelectItem>
                              <SelectItem value="22">22 kW</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </div>

                    <WeeklyScheduleGrid schedule={advancedInputs.weeklySchedule} onChange={handleScheduleChange} />

                    {/* Home Energy Context */}
                    <div className="hidden space-y-4">
                      <Label className="flex items-center gap-2 text-sm font-medium">
                        <Settings className="h-4 w-4 text-primary" />
                        Home Energy Context (Optional)
                      </Label>

                      {/* PV System */}
                      <div className="flex items-center justify-between rounded-lg border border-primary/50 p-3 hover:bg-muted/30 transition-all duration-200">
                        <div className="flex items-center gap-3">
                          <Sun className="h-4 w-4 text-amber-500" />
                          <div>
                            <div className="font-medium">Home PV System</div>
                            <div className="text-sm text-muted-foreground">Solar panels for self-consumption</div>
                          </div>
                        </div>
                        <Switch
                          checked={advancedInputs.hasPV}
                          onCheckedChange={(checked) => handleAdvancedInputChange("hasPV", checked)}
                        />
                      </div>

                      {advancedInputs.hasPV && (
                        <div className="ml-7 space-y-2 animate-in slide-in-from-top duration-300">
                          <Label htmlFor="pv-capacity" className="text-xs text-muted-foreground">
                            PV Capacity (kWp)
                          </Label>
                          <Input
                            id="pv-capacity"
                            type="number"
                            value={advancedInputs.pvCapacity}
                            onChange={(e) => handleAdvancedInputChange("pvCapacity", e.target.value)}
                            min="1"
                            max="50"
                            step="0.5"
                            className="w-32 transition-all duration-200 hover:border-primary/50 focus:border-primary"
                          />
                        </div>
                      )}

                      {/* Work Charging */}
                      <div className="flex items-center justify-between rounded-lg border border-primary/50 p-3 hover:bg-muted/30 transition-all duration-200">
                        <div className="flex items-center gap-3">
                          <Briefcase className="h-4 w-4 text-blue-500" />
                          <div>
                            <div className="font-medium">Work Charging Available</div>
                            <div className="text-sm text-muted-foreground">Can charge at workplace</div>
                          </div>
                        </div>
                        <Switch
                          checked={advancedInputs.hasWorkCharging}
                          onCheckedChange={(checked) => handleAdvancedInputChange("hasWorkCharging", checked)}
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Results Section */}
          <Card className="transition-all duration-300 hover:shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-accent" />
                Your Earnings Potential
              </CardTitle>
              <CardDescription>Estimated annual earnings from energy market participation</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {results && showResults ? (
                  <div className="space-y-6 animate-in fade-in slide-in-from-bottom duration-700">
                    {/* Primary Earnings Display */}
                    <div className="rounded-lg border border-border bg-gradient-to-r from-accent/5 to-primary/5 p-6 shadow-sm">
                      <div className="mb-4 text-center">
                        <div className="text-sm text-muted-foreground mb-2">
                          Annual Net Earnings 
                        </div>
                        {mode === "simple" ? (
                          <div className="flex justify-center">
                            <div className="w-full rounded-md bg-accent/10 p-3 ring-2 ring-accent/20 hover:shadow-md transition-all duration-200 transform hover:scale-105">
                              <div className="text-xs text-muted-foreground">Typical (P50)</div>
                              <div className="text-xl font-bold text-accent">
                                {results.currency === "EUR" ? "€" : "£"}
                                {results.range.typical}
                              </div>
                            </div>
                          </div>
                        ) : (
                          <div className="grid grid-cols-3 gap-4">
                            <div className="rounded-md bg-background p-3 hover:shadow-md transition-all duration-200">
                              <div className="text-xs text-muted-foreground">Low (P10)</div>
                              <div className="text-lg font-bold text-foreground">
                                {results.currency === "EUR" ? "€" : "£"}
                                {results.range.low}
                              </div>
                            </div>
                            <div className="rounded-md bg-accent/10 p-3 ring-2 ring-accent/20 hover:shadow-md transition-all duration-200 transform hover:scale-105">
                              <div className="text-xs text-muted-foreground">Typical (P50)</div>
                              <div className="text-xl font-bold text-accent">
                                {results.currency === "EUR" ? "€" : "£"}
                                {results.range.typical}
                              </div>
                            </div>
                            <div className="rounded-md bg-background p-3 hover:shadow-md transition-all duration-200">
                              <div className="text-xs text-muted-foreground">High (P90)</div>
                              <div className="text-lg font-bold text-foreground">
                                {results.currency === "EUR" ? "€" : "£"}
                                {results.range.high}
                              </div>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Key Drivers */}
                      <div className="space-y-2">
                        <div className="text-sm font-medium text-foreground">Key Value Drivers:</div>
                        {results.keyDrivers.map((driver, index) => (
                          <div
                            key={index}
                            className="flex items-center gap-2 text-sm text-muted-foreground animate-in slide-in-from-left duration-300"
                            style={{ animationDelay: `${index * 100}ms` }}
                          >
                            <div className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse"></div>
                            {driver}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Energy Consumption */}
                    <div className="space-y-3">
                      <div className="text-sm font-medium text-foreground">Energy Consumption</div>
                      <div className="rounded-lg border border-border bg-card p-4 hover:shadow-md transition-all duration-200">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <Battery className="h-5 w-5 text-primary" />
                            <div>
                              <div className="font-medium text-foreground">Annual Energy Need</div>
                              <div className="text-sm text-muted-foreground">
                                Based on{" "}
                                {mode === "simple"
                                  ? simpleInputs.mileage.toLocaleString()
                                  : advancedInputs.mileage.toLocaleString()}{" "}
                                km/year at {mode === 'simple' ? simpleInputs.consumption : advancedInputs.consumption} kWh/100km
                              </div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-lg font-bold text-foreground">
                              {Math.round(results.annualEnergyConsumption).toLocaleString()} kWh
                            </div>
                            <div className="text-xs text-muted-foreground">per year</div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Advanced Details (for Advanced Mode) */}
                    {mode === "advanced" && <AdvancedDetails results={results} />}
                  </div>
                ) : (
                  <div className="rounded-lg border border-border bg-muted/50 p-6 text-center">
                    <div className="mb-4 text-sm text-muted-foreground">
                      {isCalculating
                        ? "Calculating your earnings potential..."
                        : "Complete the form to see your potential earnings"}
                    </div>
                    {mode === "simple" ? (
                      <div className="flex justify-center">
                        <div className="w-full rounded-md bg-accent/10 p-3">
                          <div className="text-xs text-muted-foreground">Typical (P50)</div>
                          <div className="text-lg font-bold text-accent">
                            {isCalculating ? <Loader2 className="h-5 w-5 animate-spin mx-auto" /> : "€--"}
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="grid grid-cols-3 gap-4">
                        <div className="rounded-md bg-background p-3">
                          <div className="text-xs text-muted-foreground">Low (P10)</div>
                          <div className="text-lg font-bold text-foreground">
                            {isCalculating ? <Loader2 className="h-5 w-5 animate-spin mx-auto" /> : "€--"}
                          </div>
                        </div>
                        <div className="rounded-md bg-accent/10 p-3">
                          <div className="text-xs text-muted-foreground">Typical (P50)</div>
                          <div className="text-lg font-bold text-accent">
                            {isCalculating ? <Loader2 className="h-5 w-5 animate-spin mx-auto" /> : "€--"}
                          </div>
                        </div>
                        <div className="rounded-md bg-background p-3">
                          <div className="text-xs text-muted-foreground">High (P90)</div>
                          <div className="text-lg font-bold text-foreground">
                            {isCalculating ? <Loader2 className="h-5 w-5 animate-spin mx-auto" /> : "€--"}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Environmental Impact */}
                <div className="flex items-center gap-3 rounded-lg bg-card p-4 hover:shadow-md transition-all duration-200">
                  <Leaf className="h-5 w-5 text-green-600" />
                  <div>
                    <div className="font-medium text-foreground">Environmental Impact</div>
                    <div className="text-sm text-muted-foreground">
                      {results && showResults
                        ? `${Math.round(results.co2Savings)} kg CO₂ saved annually`
                        : "CO₂ savings will be calculated based on your inputs"}
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Call to Action */}
        <div className="mt-12 text-center space-y-4">
          {/* Wattiva Signup URL Input Field */}
          <div className="max-w-md mx-auto space-y-2 hidden">
            <Label htmlFor="signup-url" className="text-sm font-medium text-muted-foreground">
              Wattiva Signup URL (configurable)
            </Label>
            <Input
              id="signup-url"
              type="url"
              value={wattivaSignupUrl}
              onChange={(e) => setWattivaSignupUrl(e.target.value)}
              placeholder="https://wattiva.sk"
              className="text-center transition-all duration-200 hover:border-primary/50 focus:border-primary"
            />
          </div>

          {/* Functional Button with Configurable URL */}
          <Button
            size="lg"
            className="bg-primary hover:bg-primary/90 transition-all duration-200 hover:scale-105 hover:shadow-lg"
            onClick={() => {
              console.log('Opening URL:', wattivaSignupUrl);
              window.open(wattivaSignupUrl, "_blank", "noopener,noreferrer");
            }}
          >
            Start Earning with Wattiva
          </Button>
          <p className="mt-2 text-sm text-muted-foreground">
            Join thousands of EV owners maximizing their vehicle's potential
          </p>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-muted/30 py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm text-muted-foreground">
            <button className="underline hover:text-foreground transition-colors duration-200">
              View calculation assumptions and methodology
            </button>
          </p>
        </div>
      </footer>
    </div>
  )
}