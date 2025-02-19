

// import { Button } from "@/components/ui/button"
// import { Input } from "@/components/ui/input"
// import { Card, CardHeader, CardTitle } from "@/components/ui/card"
// import { FilterX, Archive, Search } from 'lucide-react'

// interface RFQToolbarProps {
//   searchQuery: string
//   dateFilter: string
//   onFilterChange: (filterType: string, value: string) => void
//   onSearch: () => void
//   onClearFilters: () => void
//   onViewArchived: () => void
// }

// export function RFQToolbar({
//   searchQuery,
//   dateFilter,
//   onFilterChange,
//   onSearch,
//   onClearFilters,
//   onViewArchived,
// }: RFQToolbarProps) {
//   return (
//     <Card className="bg-background">
//       <CardHeader className="border-b py-2">
//         <div className="flex flex-col sm:flex-row items-center justify-between space-y-2 sm:space-y-0 py-2">
//           <CardTitle className="text-xl font-bold">RFQ List</CardTitle>
//           <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
//             <div className="flex w-full sm:w-auto relative">
//               <Input
//                 type="text"
//                 value={searchQuery}
//                 onChange={(e) => onFilterChange("search", e.target.value)}
//                 onKeyPress={(e) => {
//                   if (e.key === "Enter") {
//                     onSearch()
//                   }
//                 }}
//                 className="w-full sm:w-auto pr-10"
//                 placeholder="Search by RFQ ID, Name, or Email"
//               />
//               <Button
//                 onClick={onSearch}
//                 className="absolute right-0 top-0 bottom-0 bg-primary h-8 mt-1 hover:bg-primary-dark p-2 rounded-md transition"
//                 type="button"
//               >
//                 <Search className="h-4 w-4 text-primary-foreground" />
//                 <span className="sr-only">Search</span>
//               </Button>
//             </div>
//             <Input
//               type="date"
//               value={dateFilter}
//               onChange={(e) => onFilterChange("date", e.target.value)}
//               className="w-full sm:w-auto"
//               placeholder="Filter by Date"
//             />
//             <Button
//               onClick={onClearFilters}
//               className="w-full sm:w-auto bg-secondary text-white hover:bg-secondary-dark transition-colors duration-200"
//               title="Clear Filters"
//             >
//               <FilterX className="h-4 w-4 mr-2" />
//               Clear Filters
//             </Button>
//             <Button
//               onClick={onViewArchived}
//               className="w-full sm:w-auto bg-accent text-primary hover:bg-accent-dark transition-colors duration-200"
//               title="View Archived RFQs"
//             >
//               <Archive className="h-4 w-4 mr-2" />
//               View Archived
//             </Button>
//           </div>
//         </div>
//       </CardHeader>
//     </Card>
//   )
// }









"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardHeader, CardTitle } from "@/components/ui/card"
import { FilterX, Archive, Search } from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

interface Service {
  id: string
  name: string
}

interface RFQToolbarProps {
  searchQuery: string
  dateFilter: string
  serviceFilter: string
  onFilterChange: (filterType: string, value: string) => void
  onSearch: () => void
  onClearFilters: () => void
  onViewArchived: () => void
}

export function RFQToolbar({
  searchQuery,
  dateFilter,
  serviceFilter,
  onFilterChange,
  onSearch,
  onClearFilters,
  onViewArchived,
}: RFQToolbarProps) {
  const [services, setServices] = useState<Service[]>([])

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const response = await fetch("/api/services") // Replace with your actual API endpoint
        if (!response.ok) {
          throw new Error("Failed to fetch services")
        }
        const data = await response.json()
        setServices(data)
      } catch (error) {
        console.error("Error fetching services:", error)
      }
    }

    fetchServices()
  }, [])

  return (
    <Card className="bg-background">
      <CardHeader className="border-b py-2">
        <div className="flex flex-col sm:flex-row items-center justify-between space-y-2 sm:space-y-0 py-2">
          <CardTitle className="text-xl font-bold">RFQ List</CardTitle>
          <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
            <div className="flex w-full sm:w-auto relative">
              <Input
                type="text"
                value={searchQuery}
                onChange={(e) => onFilterChange("search", e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === "Enter") {
                    onSearch()
                  }
                }}
                className="w-full sm:w-auto pr-10"
                placeholder="Search by RFQ ID, Name, or Email"
              />
              <Button
                onClick={onSearch}
                className="absolute right-0 top-0 bottom-0 bg-primary h-8 mt-1 hover:bg-primary-dark p-2 rounded-md transition"
                type="button"
              >
                <Search className="h-4 w-4 text-primary-foreground" />
                <span className="sr-only">Search</span>
              </Button>
            </div>
            <Input
              type="date"
              value={dateFilter}
              onChange={(e) => onFilterChange("date", e.target.value)}
              className="w-full sm:w-auto"
              placeholder="Filter by Date"
            />
            <Select value={serviceFilter} onValueChange={(value) => onFilterChange("service", value)}>
              <SelectTrigger className="w-full sm:w-[200px]">
                <SelectValue placeholder="Filter by Service" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Services</SelectItem>
                {services.map((service) => (
                  <SelectItem key={service.id} value={service.id}>
                    {service.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button onClick={onClearFilters} variant="ghost" size="icon" className="h-9 w-9 bg-secondary text-white">
                    <FilterX className="h-4 w-4" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Clear Filters</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
            <Button
              onClick={onViewArchived}
              className="w-full sm:w-auto bg-accent text-primary hover:bg-accent-dark transition-colors duration-200"
              title="View Archived RFQs"
            >
              <Archive className="h-4 w-4 mr-2" />
               Archived RFQs
            </Button>
          </div>
        </div>
      </CardHeader>
    </Card>
  )
}

