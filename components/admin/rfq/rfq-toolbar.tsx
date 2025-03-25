// //rfq-toolbar.tsx

// "use client"

// import type React from "react"
// import { Button } from "@/components/ui/button"
// import { Input } from "@/components/ui/input"
// import { Card, CardHeader } from "@/components/ui/card"
// import { FilterX, Search } from "lucide-react"
// import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
// import RowPerPage from "@/components/common/RowPerPage"
// import type { FilterToolbarParams } from "./rfq.type"
// import ServicesDropdown from "../services/ServicesDropdown"
// import { DatePickerWithRange } from "@/components/common/date-picker"
// import { useEffect, useState } from "react"

// export function RFQToolbar({
//   search,
//   onSearchChange,
//   noOfRows,
//   onNoOfRowsChange,
//   onFilterSubmit,
//   onReset,
// }: FilterToolbarParams) {
//   const [localSearch, setLocalSearch] = useState(search)

//   useEffect(() => {
//     console.log("RFQToolbar received new search props:", JSON.stringify(search, null, 2))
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

//   const handleServiceChange = (value: string) => {
//     setLocalSearch((prev) => ({ ...prev, service: value }))
//   }

//   const handleQueryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     setLocalSearch((prev) => ({ ...prev, query: e.target.value }))
//   }

//   const handleSearchClick = () => {
//     console.log("Search button clicked in RFQToolbar")
//     console.log("Current localSearch:", JSON.stringify(localSearch, null, 2))
//     onSearchChange(localSearch,undefined)
//     onFilterSubmit(localSearch)
//   }

//   const handleReset = () => {
//     console.log("Reset triggered in RFQToolbar")
//     onReset()
//   }

//   return (
//     <Card className="bg-background">
//       <CardHeader className="border-b py-2">
//         <div className="flex-1">
//           <div className="flex flex-col sm:flex-row items-center justify-between space-y-2 sm:space-y-0 py-2">
//             <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
//               <Input
//                 type="text"
//                 value={localSearch.query || ""}
//                 onChange={handleQueryChange}
//                 className="w-full sm:w-auto"
//                 placeholder="Search by RFQ ID, Name, or Email"
//               />

//               <DatePickerWithRange
//                 key={`${localSearch.fromDate}-${localSearch.toDate}`}
//                 toDate={localSearch.toDate ? new Date(localSearch.toDate) : undefined}
//                 fromDate={localSearch.fromDate ? new Date(localSearch.fromDate) : undefined}
//                 onDateChange={handleDateChange}
//               />

//               <ServicesDropdown selected={localSearch.service} onSelect={handleServiceChange} />

//               <Button
//                 onClick={handleSearchClick}
//                 className="bg-primary hover:bg-primary-dark px-4 py-2 rounded-md flex items-center gap-2 transition"
//                 type="button"
//               >
//                 <Search className="h-4 w-4 text-primary-foreground" />
//                 <span className="text-primary-foreground font-medium">Search</span>
//               </Button>

//               <TooltipProvider>
//                 <Tooltip>
//                   <TooltipTrigger asChild>
//                     <Button
//                       onClick={handleReset}
//                       variant="ghost"
//                       size="icon"
//                       className="h-9 w-9 bg-secondary text-white"
//                     >
//                       <FilterX className="h-4 w-4" />
//                     </Button>
//                   </TooltipTrigger>
//                   <TooltipContent>
//                     <p>Clear Filters</p>
//                   </TooltipContent>
//                 </Tooltip>
//               </TooltipProvider>

//               <div className="flex flex-row items-center ">
//                 <div className="px-2"> View </div>
//                 <RowPerPage limit={noOfRows} onSelect={(e: any) => onNoOfRowsChange(e)} />
//               </div>
//             </div>
//           </div>
//         </div>
//       </CardHeader>
//     </Card>
//   )
// }
















// "use client"

// import type React from "react"
// import { Button } from "@/components/ui/button"
// import { Input } from "@/components/ui/input"
// import { Card, CardHeader } from "@/components/ui/card"
// import { FilterX, Search, Menu, X } from "lucide-react"
// import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
// import RowPerPage from "@/components/common/RowPerPage"
// import type { FilterToolbarParams } from "./rfq.type"
// import ServicesDropdown from "../services/ServicesDropdown"
// import { DatePickerWithRange } from "@/components/common/date-picker"
// import { useEffect, useState } from "react"

// export function RFQToolbar({
//   search,
//   onSearchChange,
//   noOfRows,
//   onNoOfRowsChange,
//   onFilterSubmit,
//   onReset,
// }: FilterToolbarParams) {
//   const [localSearch, setLocalSearch] = useState(search)
//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

//   useEffect(() => {
//     console.log("RFQToolbar received new search props:", JSON.stringify(search, null, 2))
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

//   const handleServiceChange = (value: string) => {
//     setLocalSearch((prev) => ({ ...prev, service: value }))
//   }

//   const handleQueryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     setLocalSearch((prev) => ({ ...prev, query: e.target.value }))
//   }

//   const handleSearchClick = () => {
//     console.log("Search button clicked in RFQToolbar")
//     console.log("Current localSearch:", JSON.stringify(localSearch, null, 2))
//     onSearchChange(localSearch, undefined)
//     onFilterSubmit(localSearch)
//     setMobileMenuOpen(false)
//   }

//   const handleReset = () => {
//     console.log("Reset triggered in RFQToolbar")
//     onReset()
//     setMobileMenuOpen(false)
//   }

//   // Desktop view - unchanged
//   const desktopToolbar = (
//     <div className="hidden sm:flex flex-row items-center justify-between space-y-0 py-2">
//       <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
//         <Input
//           type="text"
//           value={localSearch.query || ""}
//           onChange={handleQueryChange}
//           className="w-80"
//           placeholder="Search by RFQ ID, Name, or Email"
//         />

//         <DatePickerWithRange
//           key={`${localSearch.fromDate}-${localSearch.toDate}`}
//           toDate={localSearch.toDate ? new Date(localSearch.toDate) : undefined}
//           fromDate={localSearch.fromDate ? new Date(localSearch.fromDate) : undefined}
//           onDateChange={handleDateChange}
//         />

//         <ServicesDropdown selected={localSearch.service} onSelect={handleServiceChange} />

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

//         <div className="flex flex-row items-center ">
//           <div className="px-2"> View </div>
//           <RowPerPage limit={noOfRows} onSelect={(e: any) => onNoOfRowsChange(e)} />
//         </div>
//       </div>
//     </div>
//   )

//   // Mobile view - menu bar form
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
//               placeholder="Search by RFQ ID, Name, or Email"
//             />
//           </div>




//           <div className="-ml-[21px]">
//             {/* More aggressive styling approach */}
//             <style jsx global>{`
             
             
             
//               /* Force the date picker to be visible and properly sized */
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
//             <ServicesDropdown selected={localSearch.service} onSelect={handleServiceChange} />
//           </div>

//           <div className="flex items-center w-64 -ml-[21px]">
//             <div className="text-sm pr-2">View</div>
//             <RowPerPage limit={noOfRows} onSelect={(e: any) => onNoOfRowsChange(e)} />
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
import { FilterX, Search, Menu, X } from "lucide-react"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import RowPerPage from "@/components/common/RowPerPage"
import type { FilterToolbarParams } from "./rfq.type"
import ServicesDropdown from "../services/ServicesDropdown"
import { DatePickerWithRange } from "@/components/common/date-picker"
import { useEffect, useState } from "react"

export function RFQToolbar({
  search,
  onSearchChange,
  noOfRows,
  onNoOfRowsChange,
  onFilterSubmit,
  onReset,
}: FilterToolbarParams) {
  const [localSearch, setLocalSearch] = useState(search)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    console.log("RFQToolbar received new search props:", JSON.stringify(search, null, 2))
    setLocalSearch(search)
  }, [search])

  const handleDateChange = (selected: { from: Date | undefined; to: Date | undefined }) => {
    const newSearch = {
      ...localSearch,
      fromDate: selected.from ? selected.from.toISOString() : undefined,
      toDate: selected.to ? selected.to.toISOString() : undefined,
    }
    setLocalSearch(newSearch)
  }


  const handleArchiveClick = () => {
    console.log("Navigating to Archive RFQs");
    window.location.href = "/admin/archive";
  };

  const handleServiceChange = (value: string) => {
    setLocalSearch((prev) => ({ ...prev, service: value }))
  }

  const handleQueryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLocalSearch((prev) => ({ ...prev, query: e.target.value }))
  }

  const handleSearchClick = () => {
    console.log("Search button clicked in RFQToolbar")
    console.log("Current localSearch:", JSON.stringify(localSearch, null, 2))
    onSearchChange(localSearch, undefined)
    onFilterSubmit(localSearch)
    setMobileMenuOpen(false)
  }

  const handleReset = () => {
    console.log("Reset triggered in RFQToolbar")
    onReset()
    setMobileMenuOpen(false)
  }

  // Desktop view - unchanged
  const desktopToolbar = (
    <div className="hidden sm:flex flex-row items-center justify-between space-y-0 py-2">
      <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
        <Input
          type="text"
          value={localSearch.query || ""}
          onChange={handleQueryChange}
          className="w-[247px]"
          placeholder="Search by RFQ ID, Name or Email"
        />

        <DatePickerWithRange
          key={`${localSearch.fromDate}-${localSearch.toDate}`}
          toDate={localSearch.toDate ? new Date(localSearch.toDate) : undefined}
          fromDate={localSearch.fromDate ? new Date(localSearch.fromDate) : undefined}
          onDateChange={handleDateChange}
        />

        <ServicesDropdown selected={localSearch.service} onSelect={handleServiceChange} />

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

        <div className="flex flex-row items-center ">
          <div className="px-2"> View </div>
          <RowPerPage limit={noOfRows} onSelect={(e: any) => onNoOfRowsChange(e)} />
        </div>

        <Button  className="bg-primary text-white  " onClick={handleArchiveClick}>
        Archive RFQ
      </Button>

      
      </div>
    </div>
  )

  // Mobile view - menu bar form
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
              placeholder="Search by RFQ ID, Name, or Email"
            />
          </div>




          <div className="-ml-[21px]">
            {/* More aggressive styling approach */}
            <style jsx global>{`
             
             
             
              /* Force the date picker to be visible and properly sized */
              .mobile-date-picker {
                display: block !important;
                width: 250px !important;
                overflow: hidden;
              }
            `}</style>

            <div className="w-[200px] mobile-date-picker">
              <DatePickerWithRange
                key={`${localSearch.fromDate}-${localSearch.toDate}`}
                toDate={localSearch.toDate ? new Date(localSearch.toDate) : undefined}
                fromDate={localSearch.fromDate ? new Date(localSearch.fromDate) : undefined}
                onDateChange={handleDateChange}
              />
            </div>
          </div>

          <div className="w-64 -ml-[21px]">
            <ServicesDropdown selected={localSearch.service} onSelect={handleServiceChange} />
          </div>

          <div className="flex items-center w-64 -ml-[21px]">
            <div className="text-sm pr-2">View</div>
            <RowPerPage limit={noOfRows} onSelect={(e: any) => onNoOfRowsChange(e)} />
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






