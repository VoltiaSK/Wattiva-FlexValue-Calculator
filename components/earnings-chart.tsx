"use client"

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts"

interface EarningsChartProps {
  billSavings: number
  marketRewards: number
  currency: string
}

export function EarningsChart({ billSavings, marketRewards, currency }: EarningsChartProps) {
  const data = [
    {
      name: "Bill Savings",
      value: Math.round(billSavings),
      fill: "#06b6d4",
    },
    {
      name: "Market Rewards",
      value: Math.round(marketRewards),
      fill: "#a855f7",
    },
  ]

  return (
    <div className="h-32 bg-card/50 border border-border rounded-lg p-2">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 5, right: 5, left: 5, bottom: 5 }}>
          <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "#a855f7" }} />
          <YAxis hide />
          <Tooltip
            formatter={(value) => [`${currency === "EUR" ? "€" : "£"}${value}`, ""]}
            labelStyle={{ color: "#a855f7" }}
            contentStyle={{
              backgroundColor: "#3b193fff",
              border: "1px solid #a855f7",
              borderRadius: "6px",
              color: "#e5e7eb",
            }}
          />
          <Bar dataKey="value" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
