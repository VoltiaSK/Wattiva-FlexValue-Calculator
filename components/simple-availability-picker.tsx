"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Home, Car, Clock, MapPin } from "lucide-react"

export type ParkingPattern = "always-home" | "typical-commuter" | "frequent-traveler" | "minimal-home"

interface AvailabilityOption {
  id: ParkingPattern
  plugged_hours: number
  label: string
  description: string
  icon: React.ReactNode
  badge?: string
  badgeVariant?: "default" | "secondary" | "destructive" | "outline"
}

const PARKING_PRESETS: AvailabilityOption[] = [
  {
    id: "always-home",
    plugged_hours: 20,
    label: "Mostly at home",
    description: "Work from home, retired, or flexible schedule",
    icon: <Home className="h-5 w-5" />,
    badge: "Best earnings",
    badgeVariant: "default"
  },
  {
    id: "typical-commuter",
    plugged_hours: 12,
    label: "Regular commuter",
    description: "Parked at home evenings, nights, and weekends",
    icon: <Car className="h-5 w-5" />,
    badge: "Good earnings",
    badgeVariant: "secondary"
  },
  {
    id: "frequent-traveler",
    plugged_hours: 6,
    label: "Often away",
    description: "Business travel, long commutes, or weekend trips",
    icon: <MapPin className="h-5 w-5" />,
    badge: "Limited earnings",
    badgeVariant: "outline"
  },
  {
    id: "minimal-home",
    plugged_hours: 3,
    label: "Rarely home",
    description: "Apartment without home charging, street parking",
    icon: <Clock className="h-5 w-5" />,
    badge: "No earnings",
    badgeVariant: "destructive"
  }
]

interface SimpleAvailabilityPickerProps {
  value: ParkingPattern
  onChange: (pattern: ParkingPattern) => void
}

export function SimpleAvailabilityPicker({ value, onChange }: SimpleAvailabilityPickerProps) {
  return (
    <div className="space-y-4">
      <Label className="text-sm font-medium">
        How often is your EV parked at home and plugged in?
      </Label>
      <div className="grid gap-3">
        {PARKING_PRESETS.map((option) => (
          <Card
            key={option.id}
            className={`cursor-pointer transition-all duration-200 hover:shadow-md ${
              value === option.id
                ? "ring-2 ring-primary bg-primary/5"
                : "hover:bg-muted/30"
            }`}
            onClick={() => onChange(option.id)}
          >
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <div className={`p-2 rounded-lg ${
                  value === option.id 
                    ? "bg-primary text-primary-foreground" 
                    : "bg-muted text-muted-foreground"
                }`}>
                  {option.icon}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="font-medium">{option.label}</h4>
                    {option.badge && (
                      <Badge variant={option.badgeVariant} className="text-xs">
                        {option.badge}
                      </Badge>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">
                    {option.description}
                  </p>
                  <div className="text-xs text-primary font-medium">
                    ~{option.plugged_hours} hours/day plugged in
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      <p className="text-xs text-muted-foreground">
        💡 Tip: Higher availability = more flexibility = better earnings potential
      </p>
    </div>
  )
}

export function getPluggedHoursFromPattern(pattern: ParkingPattern): number {
  const preset = PARKING_PRESETS.find(p => p.id === pattern)
  return preset?.plugged_hours || 8
}