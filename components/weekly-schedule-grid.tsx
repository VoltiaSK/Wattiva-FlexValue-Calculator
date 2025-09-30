"use client"

import type React from "react"
import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Calendar, Briefcase, Home, Car } from "lucide-react" // Changed Sun to Car

interface WeeklyScheduleGridProps {
  schedule: boolean[][]
  onChange: (schedule: boolean[][]) => void
}

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
const HOURS = Array.from({ length: 24 }, (_, i) => i)

export function WeeklyScheduleGrid({ schedule, onChange }: WeeklyScheduleGridProps) {
  const [isDragging, setIsDragging] = useState(false)
  const [dragValue, setDragValue] = useState(false)

  const handleMouseDown = (dayIndex: number, hourIndex: number, event: React.MouseEvent) => {
    const newValue = !schedule[dayIndex][hourIndex]
    setIsDragging(true)
    setDragValue(newValue)

    if (event.ctrlKey || event.metaKey) {
      const newSchedule = schedule.map((day, dIndex) =>
        day.map((hour, hIndex) => {
          if (dIndex === dayIndex && hIndex <= hourIndex) {
            return newValue
          }
          return hour
        }),
      )
      onChange(newSchedule)
    } else {
      const newSchedule = schedule.map((day, dIndex) =>
        day.map((hour, hIndex) => (dIndex === dayIndex && hIndex === hourIndex ? newValue : hour)),
      )
      onChange(newSchedule)
    }
  }

  const handleMouseEnter = (dayIndex: number, hourIndex: number) => {
    if (isDragging) {
      const newSchedule = schedule.map((day, dIndex) =>
        day.map((hour, hIndex) => (dIndex === dayIndex && hIndex === hourIndex ? dragValue : hour)),
      )
      onChange(newSchedule)
    }
  }

  const handleMouseUp = () => {
    setIsDragging(false)
  }

  useEffect(() => {
    const handleGlobalMouseUp = () => {
      setIsDragging(false)
    }

    if (isDragging) {
      document.addEventListener("mouseup", handleGlobalMouseUp)
      document.addEventListener("mouseleave", handleGlobalMouseUp)
    }

    return () => {
      document.removeEventListener("mouseup", handleGlobalMouseUp)
      document.removeEventListener("mouseleave", handleGlobalMouseUp)
    }
  }, [isDragging])

  const applyPreset = (preset: "commuter" | "wfh" | "clear" | "away") => {
    let newSchedule: boolean[][]

    if (preset === "clear") {
      newSchedule = Array(7)
        .fill(null)
        .map(() => Array(24).fill(false))
    } else if (preset === "commuter") {
      newSchedule = Array(7)
        .fill(null)
        .map((_, dayIndex) => {
          return Array(24)
            .fill(null)
            .map((_, hourIndex) => {
              if (dayIndex >= 5) return true
              return hourIndex >= 18 || hourIndex <= 8
            })
        })
    } else if (preset === "away") {
        newSchedule = Array(7)
            .fill(null)
            .map(() => {
                return Array(24)
                    .fill(null)
                    .map((_, hourIndex) => {
                        return hourIndex <= 7 || hourIndex >= 21;
                    })
            })
    } else if (preset === "wfh") {
      newSchedule = Array(7)
        .fill(null)
        .map((_, dayIndex) => {
          return Array(24)
            .fill(null)
            .map((_, hourIndex) => {
              if (dayIndex >= 5) return true
              return hourIndex <= 9 || hourIndex >= 17
            })
        })
    } else {
        newSchedule = schedule;
    }

    onChange(newSchedule)
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <Label className="flex items-center gap-2 text-sm font-medium">
          <Calendar className="h-4 w-4 text-primary" />
          Weekly Availability Schedule
        </Label>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={() => applyPreset("commuter")} className="text-xs">
            <Briefcase className="mr-1 h-3 w-3" />
            Commuter
          </Button>
          <Button variant="outline" size="sm" onClick={() => applyPreset("wfh")} className="text-xs">
            <Home className="mr-1 h-3 w-3" />
            Work From Home
          </Button>
           <Button variant="outline" size="sm" onClick={() => applyPreset("away")} className="text-xs">
            <Car className="mr-1 h-3 w-3" /> {/* Changed Sun to Car */}
            Away from Home
          </Button>
          <Button variant="outline" size="sm" onClick={() => applyPreset("clear")} className="text-xs">
            Clear All
          </Button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <div className="min-w-[500px]">
          {/* Hours Row */}
          <div className="grid grid-cols-[60px_repeat(24,1fr)] gap-0.5 mb-2">
            <div className="text-xs font-medium text-muted-foreground p-1"></div>
            {HOURS.map((hour) => (
              <div key={hour} className="text-xs font-medium text-primary text-center p-1">
                {hour}
              </div>
            ))}
          </div>

          {/* Days + Hours */}
          <div className="space-y-px">
            {DAYS.map((day, dayIndex) => (
              <div key={day} className="grid grid-cols-[60px_repeat(24,1fr)] gap-0.5">
                <div className="text-xs font-medium text-foreground p-1 bg-muted/20 rounded-l flex items-center justify-center">
                  {day}
                </div>
                {HOURS.map((hour) => (
                  <button
                    key={hour}
                    className={`h-5 border transition-all duration-200 ${
                      schedule[dayIndex][hour]
                        ? "bg-primary border-primary shadow-sm"
                        : "bg-background border-border hover:bg-muted"
                    }`}
                    onMouseDown={(e) => handleMouseDown(dayIndex, hour, e)}
                    onMouseEnter={() => handleMouseEnter(dayIndex, hour)}
                    onDragStart={(e) => e.preventDefault()}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      <p className="text-xs text-muted-foreground">
        Click cells to toggle availability. Ctrl+click (Cmd+click on Mac) to fill from midnight to that time. Click and
        hold while dragging to paint custom patterns. Bright purple = available for charging.
      </p>
    </div>
  )
}