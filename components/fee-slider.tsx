"use client"

import { useState } from "react"
import { Slider } from "@/components/ui/slider"
import { Label } from "@/components/ui/label"
import { Info } from "lucide-react"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

interface FeeSliderProps {
  grossEarnings: number
  currency: string
}

export function FeeSlider({ grossEarnings, currency }: FeeSliderProps) {
  const [fee, setFee] = useState([30]) // Default 30% fee

  const feeAmount = grossEarnings * (fee[0] / 100)
  const netEarnings = grossEarnings - feeAmount

  return (
    <div className="space-y-4 rounded-lg border border-border bg-muted/30 p-4">
      <div className="flex items-center gap-2">
        <Label className="text-sm font-medium">Revenue Share Model</Label>
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger>
              <Info className="h-4 w-4 text-muted-foreground" />
            </TooltipTrigger>
            <TooltipContent>
              <p className="max-w-xs text-sm">
                Wattiva takes a percentage of your gross earnings to cover platform costs, market participation, and
                technology development.
              </p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Wattiva Fee</span>
          <span className="text-sm font-medium">{fee[0]}%</span>
        </div>

        <Slider value={fee} onValueChange={setFee} max={50} min={15} step={5} className="w-full" />

        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Gross Earnings:</span>
            <span className="font-medium">
              {currency === "EUR" ? "€" : "£"}
              {Math.round(grossEarnings)}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Wattiva Fee:</span>
            <span className="text-red-600">
              -{currency === "EUR" ? "€" : "£"}
              {Math.round(feeAmount)}
            </span>
          </div>
          <div className="flex justify-between border-t border-border pt-2">
            <span className="font-medium">Net to You:</span>
            <span className="font-bold text-accent">
              {currency === "EUR" ? "€" : "£"}
              {Math.round(netEarnings)}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
