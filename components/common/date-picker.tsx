
// "use client"

// import * as React from "react"
// import { format } from "date-fns"
// import { CalendarIcon } from "lucide-react"
// import type { DateRange } from "react-day-picker"

// import { cn } from "@/lib/utils"
// import { Button } from "@/components/ui/button"
// import { Calendar } from "@/components/ui/calendar"
// import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"

// export function DatePickerWithRange({ className, fromDate, toDate, onDateChange }: any) {
//   const [date, setDate] = React.useState<DateRange | undefined>({
//     from: fromDate ? new Date(fromDate) : undefined,
//     to: toDate ? new Date(toDate) : undefined,
//   })

//   React.useEffect(() => {
//     console.log("DatePickerWithRange received new props:", { fromDate, toDate })
//     setDate({
//       from: fromDate ? new Date(fromDate) : undefined,
//       to: toDate ? new Date(toDate) : undefined,
//     })
//   }, [fromDate, toDate])

//   const handleDateSelect = (selected: DateRange | undefined) => {
//     if (!selected) {
//       setDate(undefined)
//       onDateChange({ from: undefined, to: undefined })
//       return
//     }

//     const from = selected.from ? new Date(selected.from) : undefined
//     const to = selected.to ? new Date(selected.to) : undefined

//     if (from) from.setHours(0, 0, 0, 0) // Start of the day
//     if (to) to.setHours(23, 59, 59, 999) // End of the day

//     setDate({ from, to })

//     if (onDateChange) {
//       onDateChange({ from, to })
//     }
//   }

//   return (
//     <div className={cn("grid gap-2", className)}>
//       <Popover>
//         <PopoverTrigger asChild>
//           <Button
//             id="date"
//             variant={"outline"}
//             className={cn("w-[300px] justify-start text-left font-normal", !date && "text-muted-foreground")}
//           >
//             <CalendarIcon className="mr-2 h-4 w-4" />
//             {date?.from ? (
//               date.to ? (
//                 <>
//                   {format(date.from, "LLL dd, y")} - {format(date.to, "LLL dd, y")}
//                 </>
//               ) : (
//                 format(date.from, "LLL dd, y")
//               )
//             ) : (
//               <span>Pick a date</span>
//             )}
//           </Button>
//         </PopoverTrigger>
//         <PopoverContent className="w-auto p-0" align="start">
//           <Calendar
//             initialFocus
//             mode="range"
//             defaultMonth={date?.from || new Date()}
//             selected={date}
//             onSelect={handleDateSelect}
//             numberOfMonths={2}
//           />
//         </PopoverContent>
//       </Popover>
//     </div>
//   )
// }









"use client"

import * as React from "react"
import { format } from "date-fns"
import { CalendarIcon } from "lucide-react"
import type { DateRange } from "react-day-picker"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"

export function DatePickerWithRange({ className, fromDate, toDate, onDateChange }: any) {
  const [date, setDate] = React.useState<DateRange | undefined>({
    from: fromDate ? new Date(fromDate) : undefined,
    to: toDate ? new Date(toDate) : undefined,
  })

  // Control the popover open state - force it to be open initially
  const [isOpen, setIsOpen] = React.useState(false)

  // Track if we're in the middle of selecting a range
  const [isSelectingRange, setIsSelectingRange] = React.useState(false)

  React.useEffect(() => {
    console.log("DatePickerWithRange received new props:", { fromDate, toDate })
    setDate({
      from: fromDate ? new Date(fromDate) : undefined,
      to: toDate ? new Date(toDate) : undefined,
    })
  }, [fromDate, toDate])

  const handleDateSelect = (selected: DateRange | undefined) => {
    if (!selected) {
      setDate(undefined)
      onDateChange({ from: undefined, to: undefined })
      return
    }

    const from = selected.from ? new Date(selected.from) : undefined
    const to = selected.to ? new Date(selected.to) : undefined

    // If only the from date is selected, we're in the middle of selecting a range
    if (from && !to) {
      setIsSelectingRange(true)
      setDate({ from, to: undefined })
      return
    }

    // If both dates are selected, we've completed the range selection
    if (from && to) {
      setIsSelectingRange(false)

      // Format dates properly
      const formattedFrom = new Date(from)
      formattedFrom.setHours(0, 0, 0, 0) // Start of the day

      const formattedTo = new Date(to)
      formattedTo.setHours(23, 59, 59, 999) // End of the day

      setDate({ from: formattedFrom, to: formattedTo })

      if (onDateChange) {
        onDateChange({ from: formattedFrom, to: formattedTo })
      }

      // Close the popover after both dates are selected
      setTimeout(() => {
        setIsOpen(false)
      }, 1000)
    } else {
      setDate(selected)
    }
  }

  // Handle clear button click - keep popover open
  const handleClear = (e: React.MouseEvent) => {
    // Prevent default and stop propagation to avoid closing the popover
    e.preventDefault()
    e.stopPropagation()

    // Clear the date selection
    setDate(undefined)
    setIsSelectingRange(false)

    // Notify parent component
    onDateChange({ from: undefined, to: undefined })

    // Force the popover to stay open
    setTimeout(() => {
      setIsOpen(true)
    }, 0)
  }

  // Custom handler for popover open state changes
  const handleOpenChange = (open: boolean) => {
    // If trying to close while in the middle of selecting a range, prevent closing
    if (!open && isSelectingRange) {
      return
    }
    setIsOpen(open)
  }

  return (
    <div className={cn("grid gap-2", className)}>
      <Popover open={isOpen} onOpenChange={handleOpenChange}>
        <PopoverTrigger asChild>
          <Button
            id="date"
            variant={"outline"}
            className={cn("w-[300px] justify-start text-left font-normal", !date && "text-muted-foreground")}
            onClick={() => setIsOpen(true)}
          >
            <CalendarIcon className="mr-2 h-4 w-4" />
            {date?.from ? (
              date.to ? (
                <>
                  {format(date.from, "LLL dd, y")} - {format(date.to, "LLL dd, y")}
                </>
              ) : (
                format(date.from, "LLL dd, y")
              )
            ) : (
              <span>Pick a date</span>
            )}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align="start">
          <div onClick={(e) => e.stopPropagation()}>
            <Calendar
              initialFocus
              mode="range"
              defaultMonth={date?.from || new Date()}
              selected={date}
              onSelect={handleDateSelect}
              numberOfMonths={2}
            />
            <div className="p-3 border-t border-border">
              <Button variant="outline" className="w-full" onClick={handleClear} type="button">
                Clear
              </Button>
            </div>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  )
}

