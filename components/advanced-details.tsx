"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ChevronDown, ChevronUp, BarChart3, Zap, Clock } from "lucide-react"
import { Line, LineChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts"
import type { EarningsResult } from "@/lib/calculation-engine"

interface AdvancedDetailsProps {
  results: EarningsResult
}

export function AdvancedDetails({ results }: AdvancedDetailsProps) {
  const [isExpanded, setIsExpanded] = useState(false)

  // Generate sample hourly value data for visualization
  const hourlyData = Array.from({ length: 24 }, (_, hour) => ({
    hour,
    value: Math.sin(((hour - 6) * Math.PI) / 12) * 50 + 75 + Math.random() * 20,
    events: Math.random() > 0.7 ? 1 : 0,
  }))

  const marketEvents = {
    turnDown: Math.round((results.breakdown.turnDownRewards / 85) * 365), // Approximate events
    turnUp: Math.round((results.breakdown.turnUpRewards / 25) * 365),
    intraday: Math.round((results.breakdown.intradayArbitrage / 15) * 365),
  }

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
          {/* Hourly Value Chart */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Hourly Market Value Profile</CardTitle>
              <CardDescription>Energy market prices throughout a typical day.</CardDescription>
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
                      formatter={(value) => [`€${Math.round(value as number)}/MWh`, "Market Price"]}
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
                      dataKey="value"
                      stroke="#06b6d4"
                      strokeWidth={3}
                      dot={{ fill: "#06b6d4", strokeWidth: 2, r: 4 }}
                      activeDot={{ r: 6, fill: "#a855f7" }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <p className="mt-2 text-xs text-muted-foreground">
                Peak hours (morning & evening) offer higher earnings potential
              </p>
            </CardContent>
          </Card>

          {/* Market Event Counts */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Annual Market Event Participation</CardTitle>
              <CardDescription>Estimated number of grid service events you could participate in</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-chart-1">{marketEvents.turnDown}</div>
                  <div className="text-xs text-muted-foreground">Turn-Down Events</div>
                  <Badge variant="secondary" className="mt-1 text-xs">
                    Reduce charging
                  </Badge>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-chart-2">{marketEvents.turnUp}</div>
                  <div className="text-xs text-muted-foreground">Turn-Up Events</div>
                  <Badge variant="secondary" className="mt-1 text-xs">
                    Increase charging
                  </Badge>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-chart-3">{marketEvents.intraday}</div>
                  <div className="text-xs text-muted-foreground">Arbitrage Ops</div>
                  <Badge variant="secondary" className="mt-1 text-xs">
                    Price optimization
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Performance Metrics */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Performance Factors</CardTitle>
              <CardDescription>Real-world factors affecting your earnings potential</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Zap className="h-4 w-4 text-purple-400" />
                    <span className="text-sm">Market Participation Rate</span>
                  </div>
                  <Badge variant="outline">{results.marketParticipationRate * 100}%</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-purple-400" />
                    <span className="text-sm">Schedule Flexibility Score</span>
                  </div>
                  <Badge variant="outline">
                    {results.flexibilityScore}
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <BarChart3 className="h-4 w-4 text-purple-400" />
                    <span className="text-sm">Market Volatility Benefit</span>
                  </div>
                  <Badge variant="outline">{results.volatilityBenefit}</Badge>
                </div>
              </div>
              <p className="mt-4 text-xs text-muted-foreground">
                These factors account for communication delays, user overrides, and market conditions
              </p>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}