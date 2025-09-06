// "use client"

// import type React from "react"
// import { Button } from "@/components/ui/button"
// import { Input } from "@/components/ui/input"
// import { Card, CardHeader } from "@/components/ui/card"
// import { FilterX, Search, Menu, X, Archive } from "lucide-react"
// import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
// import RowPerPage from "@/components/common/RowPerPage"
// import { DatePickerWithRange } from "@/components/common/date-picker"
// import { useEffect, useState } from "react"

// export interface MessageFilterParams {
//   query?: string
//   fromDate?: string
//   toDate?: string
//   status?: string
// }

// export interface MessageToolbarProps {
//   search: MessageFilterParams
//   onSearchChange: (search: MessageFilterParams, page?: number) => void
//   noOfRows: number
//   onNoOfRowsChange: (rows: number) => void
//   onFilterSubmit: (search: MessageFilterParams) => void
//   onReset: () => void
// }

// export function MessageToolbar({
//   search,
//   onSearchChange,
//   noOfRows,
//   onNoOfRowsChange,
//   onFilterSubmit,
//   onReset,
// }: MessageToolbarProps) {
//   const [localSearch, setLocalSearch] = useState<MessageFilterParams>(search)
//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

//   useEffect(() => {
//     console.log("MessageToolbar received new search props:", JSON.stringify(search, null, 2))
//     setLocalSearch(search)
//   }, [search])

//   const handleDateChange = (selected: { from: Date | undefined; to: Date | undefined }) => {
//     const newSearch = {
//       ...localSearch,
//       fromDate: selected.from ? selected.from.toISOString() : undefined,
//       toDate: selected.to ? selected.to.toISOString() : undefined,
//     }
//     setLocalSearch(newSearch)
//   }

//   const handleTrashClick = () => {
//     console.log("Navigating to Trash Messages")
//     window.location.href = "/admin/trash"
//   }

//   const handleStatusChange = (value: string) => {
//     setLocalSearch((prev) => ({ ...prev, status: value }))
//   }

//   const handleQueryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     setLocalSearch((prev) => ({ ...prev, query: e.target.value }))
//   }

//   const handleSearchClick = () => {
//     console.log("Search button clicked in MessageToolbar")
//     console.log("Current localSearch:", JSON.stringify(localSearch, null, 2))
//     onSearchChange(localSearch, undefined)
//     onFilterSubmit(localSearch)
//     setMobileMenuOpen(false)
//   }

//   const handleReset = () => {
//     console.log("Reset triggered in MessageToolbar")
//     onReset()
//     setMobileMenuOpen(false)
//   }

//   // Status options for messages
//   const statusOptions = [
//     { value: "", label: "All Status" },
//     { value: "read", label: "Read" },
//     { value: "unread", label: "Unread" },
//     { value: "replied", label: "Replied" },
//   ]

//   // Desktop view
//   const desktopToolbar = (
//     <div className="hidden sm:flex flex-row items-center justify-between space-y-0 py-2">
//       <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
//         <Input
//           type="text"
//           value={localSearch.query || ""}
//           onChange={handleQueryChange}
//           className="w-[247px]"
//           placeholder="Search by Name, Email or Message"
//         />

//         <DatePickerWithRange
//           key={`${localSearch.fromDate}-${localSearch.toDate}`}
//           toDate={localSearch.toDate ? new Date(localSearch.toDate) : undefined}
//           fromDate={localSearch.fromDate ? new Date(localSearch.fromDate) : undefined}
//           onDateChange={handleDateChange}
//         />

//         <div className="w-[150px]">
//           <select
//             value={localSearch.status || ""}
//             onChange={(e) => handleStatusChange(e.target.value)}
//             className="w-full h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
//           >
//             {statusOptions.map((option) => (
//               <option key={option.value} value={option.value}>
//                 {option.label}
//               </option>
//             ))}
//           </select>
//         </div>

//         <Button
//           onClick={handleSearchClick}
//           className="bg-primary hover:bg-primary-dark px-4 py-2 rounded-md flex items-center gap-2 transition"
//           type="button"
//         >
//           <Search className="h-4 w-4 text-primary-foreground" />
//           <span className="text-primary-foreground font-medium">Search</span>
//         </Button>

//         <TooltipProvider>
//           <Tooltip>
//             <TooltipTrigger asChild>
//               <Button onClick={handleReset} variant="ghost" size="icon" className="h-9 w-9 bg-secondary text-white">
//                 <FilterX className="h-4 w-4" />
//               </Button>
//             </TooltipTrigger>
//             <TooltipContent>
//               <p>Clear Filters</p>
//             </TooltipContent>
//           </Tooltip>
//         </TooltipProvider>

//         <div className="flex flex-row items-center">
//           <div className="px-2">View</div>
//           <RowPerPage limit={noOfRows} onSelect={(e: any) => onNoOfRowsChange(e)} />
//         </div>

//         <Button className="bg-primary text-white" onClick={handleTrashClick}>
//           <Archive className="h-4 w-4 mr-2" />
//           Trash
//         </Button>
//       </div>
//     </div>
//   )

//   // Mobile view
//   const mobileToolbar = (
//     <div className="sm:hidden">
//       <div className="flex items-center justify-between py-2">
//         <Button
//           variant="ghost"
//           size="sm"
//           onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
//           className="flex items-center gap-2"
//         >
//           {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
//           <span>Filters</span>
//         </Button>

//         <div className="flex items-center gap-2">
//           <Button
//             onClick={handleSearchClick}
//             className="bg-primary hover:bg-primary-dark px-3 py-1 h-8 rounded-md flex items-center gap-1 transition text-sm"
//             type="button"
//           >
//             <Search className="h-3 w-3 text-primary-foreground" />
//             <span className="text-primary-foreground font-medium">Search</span>
//           </Button>

//           <Button onClick={handleReset} variant="ghost" size="sm" className="h-8 w-8 bg-secondary text-white p-0">
//             <FilterX className="h-3 w-3" />
//           </Button>
//         </div>
//       </div>

//       {mobileMenuOpen && (
//         <div className="py-2 space-y-3 border-t w-full">
//           <div className="w-full">
//             <Input
//               type="text"
//               value={localSearch.query || ""}
//               onChange={handleQueryChange}
//               className="w-64 -ml-[21px]"
//               placeholder="Search by Name, Email or Message"
//             />
//           </div>

//           <div className="-ml-[21px]">
//             <style jsx global>{`
//               .mobile-date-picker {
//                 display: block !important;
//                 width: 250px !important;
//                 overflow: hidden;
//               }
//             `}</style>

//             <div className="w-[200px] mobile-date-picker">
//               <DatePickerWithRange
//                 key={`${localSearch.fromDate}-${localSearch.toDate}`}
//                 toDate={localSearch.toDate ? new Date(localSearch.toDate) : undefined}
//                 fromDate={localSearch.fromDate ? new Date(localSearch.fromDate) : undefined}
//                 onDateChange={handleDateChange}
//               />
//             </div>
//           </div>

//           <div className="w-64 -ml-[21px]">
//             <select
//               value={localSearch.status || ""}
//               onChange={(e) => handleStatusChange(e.target.value)}
//               className="w-full h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
//             >
//               {statusOptions.map((option) => (
//                 <option key={option.value} value={option.value}>
//                   {option.label}
//                 </option>
//               ))}
//             </select>
//           </div>

//           <div className="flex items-center w-64 -ml-[21px]">
//             <div className="text-sm pr-2">View</div>
//             <RowPerPage limit={noOfRows} onSelect={(e: any) => onNoOfRowsChange(e)} />
//           </div>

//           <div className="w-64 -ml-[21px]">
//             <Button className="bg-primary text-white w-full" onClick={handleTrashClick}>
//               <Archive className="h-4 w-4 mr-2" />
//               Trash
//             </Button>
//           </div>
//         </div>
//       )}
//     </div>
//   )

//   return (
//     <Card className="bg-background">
//       <CardHeader className="border-b py-2">
//         <div className="flex-1">
//           {desktopToolbar}
//           {mobileToolbar}
//         </div>
//       </CardHeader>
//     </Card>
//   )
// }















"use client"

import type React from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardHeader } from "@/components/ui/card"
import { FilterX, Search, Menu, X, Archive } from "lucide-react"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import RowPerPage from "@/components/common/RowPerPage"
import { DatePickerWithRange } from "@/components/common/date-picker"
import { useEffect, useState } from "react"

export interface MessageFilterParams {
  query?: string
  fromDate?: string
  toDate?: string
  status?: string
}

export interface MessageToolbarProps {
  search: MessageFilterParams
  onSearchChange: (search: MessageFilterParams, page?: number) => void
  noOfRows: number
  onNoOfRowsChange: (rows: number) => void
  onFilterSubmit: (search: MessageFilterParams) => void
  onReset: () => void
}

export function MessageToolbar({
  search,
  onSearchChange,
  noOfRows,
  onNoOfRowsChange,
  onFilterSubmit,
  onReset,
}: MessageToolbarProps) {
  const [localSearch, setLocalSearch] = useState<MessageFilterParams>(search)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    console.log("MessageToolbar received new search props:", JSON.stringify(search, null, 2))
    setLocalSearch(search)
  }, [search])

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const datePickers = document.querySelectorAll(".date-range-picker")
      datePickers.forEach((picker) => {
        if (picker.contains(e.target as Node)) {
          e.stopPropagation()
        }
      })
    }

    document.addEventListener("click", handleClickOutside, true)
    return () => {
      document.removeEventListener("click", handleClickOutside, true)
    }
  }, [])

  const handleDateChange = (selected: { from: Date | undefined; to: Date | undefined }) => {
    const newSearch = {
      ...localSearch,
      fromDate: selected.from ? selected.from.toISOString() : undefined,
      toDate: selected.to ? selected.to.toISOString() : undefined,
    }
    setLocalSearch(newSearch)
  }

  const handleTrashClick = () => {
    console.log("Navigating to Trash Messages")
    window.location.href = "/admin/trash"
  }

  const handleStatusChange = (value: string) => {
    setLocalSearch((prev) => ({ ...prev, status: value }))
  }

  const handleQueryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLocalSearch((prev) => ({ ...prev, query: e.target.value }))
  }

  const handleSearchClick = () => {
    console.log("Search button clicked in MessageToolbar")
    console.log("Current localSearch:", JSON.stringify(localSearch, null, 2))
    onSearchChange(localSearch, undefined)
    onFilterSubmit(localSearch)
    setMobileMenuOpen(false)
  }

  const handleReset = () => {
    console.log("Reset triggered in MessageToolbar")
    onReset()
    setMobileMenuOpen(false)
  }

  // Status options for messages
  const statusOptions = [
    { value: "", label: "All Status" },
    { value: "read", label: "Read" },
    { value: "unread", label: "Unread" },
    { value: "replied", label: "Replied" },
  ]

  // Desktop view
  const desktopToolbar = (
    <div className="hidden sm:flex flex-row items-center justify-between space-y-0 py-2">
      <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
        <Input
          type="text"
          value={localSearch.query || ""}
          onChange={handleQueryChange}
          className="w-[247px]"
          placeholder="Search by Name, Email or Message"
        />

        <div onClick={(e) => e.stopPropagation()}>
          <DatePickerWithRange
            key={`${localSearch.fromDate}-${localSearch.toDate}`}
            toDate={localSearch.toDate ? new Date(localSearch.toDate) : undefined}
            fromDate={localSearch.fromDate ? new Date(localSearch.fromDate) : undefined}
            onDateChange={handleDateChange}
          />
        </div>

        <div className="w-[150px]">
          <select
            value={localSearch.status || ""}
            onChange={(e) => handleStatusChange(e.target.value)}
            className="w-full h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            {statusOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <Button
          onClick={handleSearchClick}
          className="bg-primary hover:bg-primary-dark px-4 py-2 rounded-md flex items-center gap-2 transition"
          type="button"
        >
          <Search className="h-4 w-4 text-primary-foreground" />
          <span className="text-primary-foreground font-medium">Search</span>
        </Button>

        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button onClick={handleReset} variant="ghost" size="icon" className="h-9 w-9 bg-secondary text-white">
                <FilterX className="h-4 w-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>Clear Filters</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>

        <div className="flex flex-row items-center">
          <div className="px-2">View</div>
          <RowPerPage limit={noOfRows} onSelect={(e: any) => onNoOfRowsChange(e)} />
        </div>

        <Button className="bg-primary text-white" onClick={handleTrashClick}>
          <Archive className="h-4 w-4 mr-2" />
          Trash
        </Button>
      </div>
    </div>
  )

  // Mobile view
  const mobileToolbar = (
    <div className="sm:hidden">
      <div className="flex items-center justify-between py-2">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="flex items-center gap-2"
        >
          {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          <span>Filters</span>
        </Button>

        <div className="flex items-center gap-2">
          <Button
            onClick={handleSearchClick}
            className="bg-primary hover:bg-primary-dark px-3 py-1 h-8 rounded-md flex items-center gap-1 transition text-sm"
            type="button"
          >
            <Search className="h-3 w-3 text-primary-foreground" />
            <span className="text-primary-foreground font-medium">Search</span>
          </Button>

          <Button onClick={handleReset} variant="ghost" size="sm" className="h-8 w-8 bg-secondary text-white p-0">
            <FilterX className="h-3 w-3" />
          </Button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="py-2 space-y-3 border-t w-full">
          <div className="w-full">
            <Input
              type="text"
              value={localSearch.query || ""}
              onChange={handleQueryChange}
              className="w-64 -ml-[21px]"
              placeholder="Search by Name, Email or Message"
            />
          </div>

          <div className="-ml-[21px]">
            <style jsx global>{`
              .mobile-date-picker {
                display: block !important;
                width: 250px !important;
                overflow: hidden;
              }
            `}</style>

            <div className="w-[200px] mobile-date-picker" onClick={(e) => e.stopPropagation()}>
              <DatePickerWithRange
                key={`${localSearch.fromDate}-${localSearch.toDate}`}
                toDate={localSearch.toDate ? new Date(localSearch.toDate) : undefined}
                fromDate={localSearch.fromDate ? new Date(localSearch.fromDate) : undefined}
                onDateChange={handleDateChange}
              />
            </div>
          </div>

          <div className="w-64 -ml-[21px]">
            <select
              value={localSearch.status || ""}
              onChange={(e) => handleStatusChange(e.target.value)}
              className="w-full h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              {statusOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center w-64 -ml-[21px]">
            <div className="text-sm pr-2">View</div>
            <RowPerPage limit={noOfRows} onSelect={(e: any) => onNoOfRowsChange(e)} />
          </div>

          <div className="w-64 -ml-[21px]">
            <Button className="bg-primary text-white w-full" onClick={handleTrashClick}>
              <Archive className="h-4 w-4 mr-2" />
              Trash
            </Button>
          </div>
        </div>
      )}
    </div>
  )

  return (
    <Card className="bg-background">
      <CardHeader className="border-b py-2">
        <div className="flex-1">
          {desktopToolbar}
          {mobileToolbar}
        </div>
      </CardHeader>
    </Card>
  )
}


