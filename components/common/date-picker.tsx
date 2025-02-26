// "use client"

// import * as React from "react"
// import { addDays, format } from "date-fns"
// import { CalendarIcon } from "lucide-react"
// import { DateRange } from "react-day-picker"

// import { cn } from "@/lib/utils"
// import { Button } from "@/components/ui/button"
// import { Calendar } from "@/components/ui/calendar"
// import {
//   Popover,
//   PopoverContent,
//   PopoverTrigger,
// } from "@/components/ui/popover"

// export function DatePickerWithRange({
//   className,
//   toDate,
//   fromDate,
//   onDateChange

// }: any) {
//   const [date, setDate] = React.useState<DateRange | undefined>({
//     from: toDate,
//     to: toDate,
//   })

//   const handleDateSelect=(selected:DateRange | undefined)=>{

//     setDate(selected)
//     if(onDateChange){
//       onDateChange(selected||{})
//     }
//   }
//   return (
//     <div className={cn("grid gap-2", className)}>
//       <Popover>
//         <PopoverTrigger asChild>
//           <Button
//             id="date"
//             variant={"outline"}
//             className={cn(
//               "w-[300px] justify-start text-left font-normal",
//               !date && "text-muted-foreground"
//             )}
//           >
//             <CalendarIcon />
//             {date?.from ? (
//               date.to ? (
//                 <>
//                   {format(date.from, "LLL dd, y")} -{" "}
//                   {format(date.to, "LLL dd, y")}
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
//             defaultMonth={date?.from}
//             selected={date}
//             onSelect={handleDateSelect}
//             numberOfMonths={2}
//           />
//         </PopoverContent>
//       </Popover>
//     </div>
//   )
// }












// "use client"

// import * as React from "react"
// import { format } from "date-fns"
// import { CalendarIcon } from "lucide-react"
// import { DateRange } from "react-day-picker"

// import { cn } from "@/lib/utils"
// import { Button } from "@/components/ui/button"
// import { Calendar } from "@/components/ui/calendar"
// import {
//   Popover,
//   PopoverContent,
//   PopoverTrigger,
// } from "@/components/ui/popover"

// export function DatePickerWithRange({
//   className,
//   fromDate,
//   toDate,
//   onDateChange
// }: any) {
//   const [date, setDate] = React.useState<DateRange | undefined>({
//     from: fromDate,  // Fix: Corrected order
//     to: toDate,
//   });
//   React.useEffect(() => {
// console.log(" date",date)
//   }, [date])

//   const handleDateSelect = (selected: DateRange | undefined) => {
//     if (!selected || !selected.from || !selected.to) return;

//     // Ensure proper time range
//     const from = new Date(selected.from);
//     from.setHours(0, 0, 0, 0); // Start of the day

//     const to = new Date(selected.to);
//     to.setHours(23, 59, 59, 999); // End of the day

//     setDate({ from, to });

//     if (onDateChange) {
//       onDateChange({ from, to });
//     }
//   };

//   return (
//     <div className={cn("grid gap-2", className)}>
//       <Popover>
//         <PopoverTrigger asChild>
//           <Button
//             id="date"
//             variant={"outline"}
//             className={cn(
//               "w-[300px] justify-start text-left font-normal",
//               !date && "text-muted-foreground"
//             )}
//           >
//             <CalendarIcon />
//             {date?.from ? (
//               date.to ? (
//                 <>
//                   {format(date.from, "LLL dd, y")} -{" "}
//                   {format(date.to, "LLL dd, y")}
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
//             defaultMonth={date?.to}
//             selected={date}
//             onSelect={handleDateSelect}
//             numberOfMonths={2}
//           />
//         </PopoverContent>
//       </Popover>
//     </div>
//   );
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

  React.useEffect(() => {
    console.log("date", date)
  }, [date])

  const handleDateSelect = (selected: DateRange | undefined) => {
    if (!selected) {
      setDate(undefined)
      onDateChange({ from: undefined, to: undefined })
      return
    }

    const from = selected.from ? new Date(selected.from) : undefined
    const to = selected.to ? new Date(selected.to) : undefined

    if (from) from.setHours(0, 0, 0, 0) // Start of the day
    if (to) to.setHours(23, 59, 59, 999) // End of the day

    setDate({ from, to })

    if (onDateChange) {
      onDateChange({ from, to })
    }
  }

  return (
    <div className={cn("grid gap-2", className)}>
      <Popover>
        <PopoverTrigger asChild>
          <Button
            id="date"
            variant={"outline"}
            className={cn("w-[300px] justify-start text-left font-normal", !date && "text-muted-foreground")}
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
          <Calendar
            initialFocus
            mode="range"
            defaultMonth={date?.from || new Date()}
            selected={date}
            onSelect={handleDateSelect}
            numberOfMonths={2}
          />
        </PopoverContent>
      </Popover>
    </div>
  )
}

