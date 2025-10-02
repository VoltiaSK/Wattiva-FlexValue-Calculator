"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { 
  TrendingUp, 
  Battery, 
  CheckCircle, 
  AlertTriangle, 
  XCircle, 
  Zap,
  Euro,
  Info,
  Leaf
} from "lucide-react"
import type { EarningsResult } from "@/lib/calculation-engine"

interface ValueFirstResultsProps {
  results: EarningsResult | null
  isCalculating: boolean
  onSignup: () => void
}

export function ValueFirstResults({ results, isCalculating, onSignup }: ValueFirstResultsProps) {
  if (isCalculating) {
    return (
      <Card className="text-center">
        <CardContent className="p-8">
          <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-muted-foreground">Calculating your earning potential...</p>
        </CardContent>
      </Card>
    )
  }

  if (!results) {
    return (
      <Card className="border-dashed border-2 border-muted-foreground/25">
        <CardContent className="p-8 text-center">
          <Euro className="h-12 w-12 text-muted-foreground/40 mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">Ready to calculate</h3>
          <p className="text-muted-foreground">
            Complete the questions above to see your earning potential
          </p>
        </CardContent>
      </Card>
    )
  }

  const hasEarnings = results.reward > 0
  const meetsThresholds = results.meets_energy_threshold && results.meets_availability_threshold

  return (
    <div className="space-y-6">
      {/* Hero Earnings Display */}
      <Card className={`${
        hasEarnings 
          ? "bg-gradient-to-br from-green-50 to-primary/5 border-green-200" 
          : "bg-gradient-to-br from-red-50 to-destructive/5 border-red-200"
      }`}>
        <CardContent className="p-8 text-center">
          <div className="mb-4">
            {hasEarnings ? (
              <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-4" />
            ) : (
              <XCircle className="h-16 w-16 text-red-600 mx-auto mb-4" />
            )}
          </div>
          
          <h2 className="text-3xl font-bold mb-2">
            {hasEarnings ? (
              <>
                <span className="text-green-700">€{results.reward}</span>
                <span className="text-lg text-muted-foreground font-normal">/year</span>
              </>
            ) : (
              <span className="text-red-700">€0/year</span>
            )}
          </h2>
          
          <p className="text-lg text-muted-foreground mb-6">
            {hasEarnings 
              ? "Your estimated annual earnings with Wattiva"
              : "Currently not eligible for earnings"
            }
          </p>

          {hasEarnings && (
            <div className="flex justify-center gap-4 text-sm">
              <div className="text-center">
                <div className="font-semibold text-foreground">€{results.range.low}</div>
                <div className="text-muted-foreground">Low estimate</div>
              </div>
              <div className="text-center">
                <div className="font-semibold text-primary">€{results.range.typical}</div>
                <div className="text-muted-foreground">Most likely</div>
              </div>
              <div className="text-center">
                <div className="font-semibold text-foreground">€{results.range.high}</div>
                <div className="text-muted-foreground">High estimate</div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Threshold Status */}
      <Card>
        <CardContent className="p-6">
          <h3 className="font-semibold mb-4 flex items-center gap-2">
            <Info className="h-4 w-4 text-primary" />
            Eligibility Status
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center gap-3">
              {results.meets_energy_threshold ? (
                <CheckCircle className="h-5 w-5 text-green-600" />
              ) : (
                <XCircle className="h-5 w-5 text-red-600" />
              )}
              <div>
                <div className="font-medium">
                  Energy: {Math.round(results.energy_consumption)} kWh/year
                </div>
                <div className="text-sm text-muted-foreground">
                  {results.meets_energy_threshold 
                    ? "✅ Above 100 kWh minimum" 
                    : "❌ Need 100+ kWh/year"}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              {results.meets_availability_threshold ? (
                <CheckCircle className="h-5 w-5 text-green-600" />
              ) : (
                <XCircle className="h-5 w-5 text-red-600" />
              )}
              <div>
                <div className="font-medium">
                  Availability: {Math.round(results.flexibility_factor * 100)}% flexibility
                </div>
                <div className="text-sm text-muted-foreground">
                  {results.meets_availability_threshold 
                    ? "✅ Sufficient home parking" 
                    : "❌ Need 4+ hours/day plugged in"}
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Key Insights */}
      {results.keyDrivers.length > 0 && (
        <Card>
          <CardContent className="p-6">
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-primary" />
              What affects your earnings
            </h3>
            <div className="space-y-3">
              {results.keyDrivers.slice(0, 3).map((driver, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="h-2 w-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                  <p className="text-sm text-muted-foreground">{driver}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Environmental Impact */}
      <Card className="bg-green-50/50 border-green-200">
        <CardContent className="p-6">
          <div className="flex items-center gap-3 mb-3">
            <Leaf className="h-5 w-5 text-green-600" />
            <h3 className="font-semibold text-green-800">Environmental Impact</h3>
          </div>
          <p className="text-green-700">
            By participating in grid flexibility, you're helping integrate more renewable energy 
            and reduce carbon emissions from the electricity grid.
          </p>
        </CardContent>
      </Card>

      {/* Call to Action */}
      {hasEarnings && (
        <div className="text-center space-y-4">
          <Button 
            size="lg" 
            onClick={onSignup}
            className="bg-green-600 hover:bg-green-700 text-white px-8 py-3"
          >
            <Zap className="h-5 w-5 mr-2" />
            Start Earning €{results.reward}/year
          </Button>
          <p className="text-sm text-muted-foreground">
            Join Wattiva to turn your parked EV into a revenue stream
          </p>
        </div>
      )}

      {/* Improvement Suggestions for No Earnings */}
      {!hasEarnings && (
        <Card className="bg-amber-50 border-amber-200">
          <CardContent className="p-6">
            <h3 className="font-semibold mb-3 flex items-center gap-2 text-amber-800">
              <AlertTriangle className="h-4 w-4" />
              How to become eligible
            </h3>
            <div className="space-y-2 text-amber-700">
              {!results.meets_energy_threshold && (
                <p className="text-sm">• Drive more or get a less efficient EV to reach 100+ kWh/year</p>
              )}
              {!results.meets_availability_threshold && (
                <p className="text-sm">• Install home charging to be plugged in 4+ hours daily</p>
              )}
              <p className="text-sm">• Consider these changes and recalculate your potential</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}