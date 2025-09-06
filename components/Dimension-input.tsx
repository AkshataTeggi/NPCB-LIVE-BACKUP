"use client"

import { useState, useEffect } from "react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface DimensionInputProps {
  id: string
  label: string
  defaultValue?: { width: number; height: number; unit: string }
  supportedUnits?: string[]
  defaultUnit?: string
  showConversion?: boolean
  onChange?: (value: { width: number; height: number; unit: string }) => void
  required?: boolean
}

const unitConversions = {
  in: {
    cm: (value: number) => value * 2.54,
    mm: (value: number) => value * 25.4,
  },
  cm: {
    in: (value: number) => value / 2.54,
    mm: (value: number) => value * 10,
  },
  mm: {
    in: (value: number) => value / 25.4,
    cm: (value: number) => value / 10,
  },
}

const unitLabels = {
  in: "inches",
  cm: "centimeters",
  mm: "millimeters",
}

export function DimensionInput({
  id,
  label,
  defaultValue = { width: 0, height: 0, unit: "in" },
  supportedUnits = ["in", "cm", "mm"],
  defaultUnit = "in",
  showConversion = false,
  onChange,
  required = false,
}: DimensionInputProps) {
  const [width, setWidth] = useState<number>(defaultValue.width || 0)
  const [height, setHeight] = useState<number>(defaultValue.height || 0)
  const [unit, setUnit] = useState<string>(defaultValue.unit || defaultUnit)
  const [conversions, setConversions] = useState<Record<string, { width: number; height: number }>>({})

  useEffect(() => {
    if (showConversion) {
      const newConversions: Record<string, { width: number; height: number }> = {}

      supportedUnits.forEach((targetUnit) => {
        if (targetUnit !== unit) {
          const convertedWidth =
            unitConversions[unit as keyof typeof unitConversions][
              targetUnit as keyof typeof unitConversions[typeof unit]
            ](width)
          const convertedHeight =
            unitConversions[unit as keyof typeof unitConversions][
              targetUnit as keyof (typeof unitConversions)[typeof unit]
            ](height)

          newConversions[targetUnit] = {
            width: Number(convertedWidth.toFixed(2)),
            height: Number(convertedHeight.toFixed(2)),
          }
        }
      })

      setConversions(newConversions)
    }
  }, [width, height, unit, supportedUnits, showConversion])

  useEffect(() => {
    if (onChange) {
      onChange({ width, height, unit })
    }
  }, [width, height, unit, onChange])

  return (
    <div className="space-y-4">
      <div>
        <Label htmlFor={`${id}-width`} className="block mb-2">
          {label} {required && <span className="text-red-500">*</span>}
        </Label>
        <div className="flex flex-wrap gap-4">
          <div className="flex-1 min-w-[120px]">
            <Label htmlFor={`${id}-width`} className="text-sm text-muted-foreground">
              Width
            </Label>
            <Input
              id={`${id}-width`}
              type="number"
              value={width || ""}
              onChange={(e) => setWidth(Number.parseFloat(e.target.value) || 0)}
              placeholder="Width"
              required={required}
              min={0}
              step={unit === "mm" ? 1 : 0.1}
            />
          </div>
          <div className="flex-1 min-w-[120px]">
            <Label htmlFor={`${id}-height`} className="text-sm text-muted-foreground">
              Height
            </Label>
            <Input
              id={`${id}-height`}
              type="number"
              value={height || ""}
              onChange={(e) => setHeight(Number.parseFloat(e.target.value) || 0)}
              placeholder="Height"
              required={required}
              min={0}
              step={unit === "mm" ? 1 : 0.1}
            />
          </div>
          <div className="w-[120px]">
            <Label htmlFor={`${id}-unit`} className="text-sm text-muted-foreground">
              Unit
            </Label>
            <Select value={unit} onValueChange={setUnit}>
              <SelectTrigger id={`${id}-unit`}>
                <SelectValue placeholder="Unit" />
              </SelectTrigger>
              <SelectContent>
                {supportedUnits.map((unitOption) => (
                  <SelectItem key={unitOption} value={unitOption}>
                    {unitLabels[unitOption as keyof typeof unitLabels]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {showConversion && Object.keys(conversions).length > 0 && (
        <div className="mt-2 p-3 bg-muted rounded-md">
          <p className="text-sm font-medium mb-2">Equivalent measurements:</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {Object.entries(conversions).map(([convUnit, values]) => (
              <div key={convUnit} className="text-sm">
                <span className="font-medium">{unitLabels[convUnit as keyof typeof unitLabels]}:</span> {values.width} ×{" "}
                {values.height} {convUnit}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

