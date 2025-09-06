"use client"

import * as React from "react"
import type { DateRange } from "react-day-picker"

import { cn } from "@/lib/utils"
import { Calendar } from "@/components/ui/calendar"

interface DateRangePickerProps {
  initialDateFrom?: Date
  initialDateTo?: Date
  onUpdate: (range: { from: Date | undefined; to: Date | undefined }) => void
}

export function DateRangePicker({ initialDateFrom, initialDateTo, onUpdate }: DateRangePickerProps) {
  const [date, setDate] = React.useState<DateRange | undefined>({
    from: initialDateFrom,
    to: initialDateTo,
  })

  return (
    <div className={cn("grid gap-2")}>
      <Calendar
        initialFocus
        mode="range"
        defaultMonth={date?.from}
        selected={date}
        onSelect={(newDate) => {
          setDate(newDate)
          onUpdate({
            from: newDate?.from ?? undefined,
            to: newDate?.to ?? undefined,
          })
        }}
        numberOfMonths={2}
      />
    </div>
  )
}



