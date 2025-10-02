"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ChevronDown, ChevronUp, BarChart3, Zap, Clock, Battery, TrendingUp } from "lucide-react"
import { Line, LineChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts"
import type { EarningsResult } from "@/lib/calculation-engine"

interface AdvancedDetailsProps {
  results: EarningsResult
}

export function AdvancedDetails({ results }: AdvancedDetailsProps) {
  const [isExpanded, setIsExpanded] = useState(false)

  // Generate sample hourly flexibility profile for visualization
  const hourlyData = Array.from({ length: 24 }, (_, hour) => ({
    hour,
    flexibility: Math.sin(((hour - 12) * Math.PI) / 12) * 0.3 + 0.5 + Math.random() * 0.2,
    value: Math.sin(((hour - 18) * Math.PI) / 12) * 30 + 50 + Math.random() * 10,
  }))

  return (
    <div className="space-y-4">
      <Button variant="outline" onClick={() => setIsExpanded(!isExpanded)} className="w-full justify-between">
        <span className="flex items-center gap-2">
          <BarChart3 className="h-4 w-4" />
          Advanced Details & Analytics
        </span>
        {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
      </Button>

      {isExpanded && (
        <div className="space-y-6">
          {/* Flexibility Profile Chart */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Daily Flexibility Profile</CardTitle>
              <CardDescription>Your grid-shifting capacity throughout a typical day.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-48 bg-purple-950/30 border border-purple-500/30 rounded-lg p-3">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={hourlyData}>
                    <XAxis
                      dataKey="hour"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fontSize: 12, fill: "#a855f7" }}
                      tickFormatter={(hour) => `${hour}:00`}
                    />
                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: "#a855f7" }} />
                    <Tooltip
                      formatter={(value, name) => [
                        name === "flexibility" 
                          ? `${Math.round((value as number) * 100)}%` 
                          : `€${Math.round(value as number)}/MWh`,
                        name === "flexibility" ? "Flexibility" : "Market Value"
                      ]}
                      labelFormatter={(hour) => `${hour}:00`}
                      contentStyle={{
                        backgroundColor: "#1e1b4b",
                        border: "1px solid #a855f7",
                        borderRadius: "6px",
                        color: "#e5e7eb",
                      }}
                    />
                    <Line
                      type="monotone"
                      dataKey="flexibility"
                      stroke="#06b6d4"
                      strokeWidth={3}
                      dot={{ fill: "#06b6d4", strokeWidth: 2, r: 4 }}
                      activeDot={{ r: 6, fill: "#a855f7" }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <p className="mt-2 text-xs text-muted-foreground">
                Higher flexibility during off-peak hours increases grid value
              </p>
            </CardContent>
          </Card>

          {/* Threshold Analysis */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Threshold Analysis</CardTitle>
              <CardDescription>How your inputs compare to minimum requirements</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <div className={`text-2xl font-bold ${results.meets_energy_threshold ? 'text-green-600' : 'text-red-600'}`}>
                    {Math.round(results.energy_consumption)} kWh
                  </div>
                  <div className="text-xs text-muted-foreground">Annual Energy</div>
                  <Badge 
                    variant={results.meets_energy_threshold ? "default" : "destructive"} 
                    className="mt-1 text-xs"
                  >
                    {results.meets_energy_threshold ? "Above 100 kWh threshold" : "Below 100 kWh threshold"}
                  </Badge>
                </div>
                <div className="text-center">
                  <div className={`text-2xl font-bold ${results.meets_availability_threshold ? 'text-green-600' : 'text-red-600'}`}>
                    {/* This would need to be passed as a parameter - showing placeholder */}
                    {results.meets_availability_threshold ? "✓" : "✗"}
                  </div>
                  <div className="text-xs text-muted-foreground">Availability (4h+)</div>
                  <Badge 
                    variant={results.meets_availability_threshold ? "default" : "destructive"} 
                    className="mt-1 text-xs"
                  >
                    {results.meets_availability_threshold ? "Meets 4h minimum" : "Below 4h minimum"}
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Performance Metrics */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Performance Factors</CardTitle>
              <CardDescription>Key metrics affecting your earnings potential</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Battery className="h-4 w-4 text-purple-400" />
                    <span className="text-sm">Energy Consumption</span>
                  </div>
                  <Badge variant="outline">{Math.round(results.energy_consumption)} kWh/year</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Zap className="h-4 w-4 text-purple-400" />
                    <span className="text-sm">Flexibility Factor</span>
                  </div>
                  <Badge variant="outline">{Math.round(results.flexibility_factor * 100)}%</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="h-4 w-4 text-purple-400" />
                    <span className="text-sm">Reward Efficiency</span>
                  </div>
                  <Badge variant="outline">
                    {results.energy_consumption > 100 
                      ? `${Math.round(results.reward / (results.energy_consumption - 100) * 1000)} €/MWh` 
                      : "N/A"}
                  </Badge>
                </div>
              </div>
              <p className="mt-4 text-xs text-muted-foreground">
                Flexibility factor combines plugged-in duration and charging power to determine grid-shifting capacity
              </p>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}