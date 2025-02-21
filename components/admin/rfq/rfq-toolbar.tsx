
// "use client"

// import { useState, useEffect } from "react"
// import { Button } from "@/components/ui/button"
// import { Input } from "@/components/ui/input"
// import { Card, CardHeader, CardTitle } from "@/components/ui/card"
// import { FilterX, Archive, Search, AlertCircle } from "lucide-react"
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
// import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
// import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

// interface Service {
//   id: string
//   name: string
//   isActive: boolean
// }

// interface ApiResponse {
//   statusCode: number
//   status: string
//   timestamp: string
//   version: {
//     appVersion: string
//     apiVersion: string
//   }
//   data: Service[]
//   error: null | string
// }

// interface Filters {
//   date: string
//   search: string
//   serviceId: string
//   limit: number
// }

// interface RFQToolbarProps {
//   filters?: Filters
//   onFilterChange: (filterType: keyof Filters, value: string | number) => void
//   onSearch: () => void
//   onClearFilters: () => void
//   onViewArchived: () => void
// }

// const fallbackServices: Service[] = [
//   { id: "1", name: "Service 1", isActive: true },
//   { id: "2", name: "Service 2", isActive: true },
//   { id: "3", name: "Service 3", isActive: true },
// ]

// export function RFQToolbar({
//   filters = { date: "", search: "", serviceId: "all", limit: 10 },
//   onFilterChange,
//   onSearch,
//   onClearFilters,
//   onViewArchived,
// }: RFQToolbarProps) {
//   const [services, setServices] = useState<Service[]>([])
//   const [isLoading, setIsLoading] = useState(true)
//   const [error, setError] = useState<string | null>(null)

//   useEffect(() => {
//     const fetchServices = async () => {
//       try {
//         setIsLoading(true)
//         setError(null)

//         const response = await fetch("https://server.networkpcb.com/service", {
//           method: "GET",
//           headers: {
//             "Content-Type": "application/json",
//           },
//         })

//         if (!response.ok) {
//           throw new Error(`HTTP error! status: ${response.status}`)
//         }

//         const result: ApiResponse = await response.json()

//         if (result.status !== "success" || !Array.isArray(result.data)) {
//           throw new Error("Invalid API response structure")
//         }

//         const activeServices = result.data.filter((service) => service.isActive)
//         setServices(activeServices)
//       } catch (error) {
//         console.error("Error fetching services:", error)
//         setError(error instanceof Error ? error.message : "An unexpected error occurred")
//         setServices(fallbackServices)
//       } finally {
//         setIsLoading(false)
//       }
//     }

//     fetchServices()
//   }, [])

//   return (
//     <Card className="bg-background">
//       <CardHeader className="border-b py-2">
//         <div className="flex flex-col sm:flex-row items-center justify-between space-y-2 sm:space-y-0 py-2">
//           <CardTitle className="text-xl font-bold">RFQ List</CardTitle>
//           <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
//             <div className="flex w-full sm:w-auto relative">
//               <Input
//                 type="text"
//                 value={filters?.search}
//                 onChange={(e) => onFilterChange("search", e.target.value)}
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
//               value={filters?.date}
//               onChange={(e) => onFilterChange("date", e.target.value)}
//               className="w-full sm:w-auto"
//               placeholder="Filter by Date"
//             />
//             <Select
//               value={filters?.serviceId}
//               onValueChange={(value) => {
//                 console.log("Service selected:", value)
//                 onFilterChange("serviceId", value)
//                 onSearch()
//               }}
//               disabled={isLoading}
//             >
//               <SelectTrigger className="w-full sm:w-[200px]">
//                 <SelectValue placeholder={isLoading ? "Loading services..." : "Filter by Service"} />
//               </SelectTrigger>
//               <SelectContent>
//                 <SelectItem value="all">All Services</SelectItem>
//                 {services.map((service) => (
//                   <SelectItem key={service.id} value={service.id}>
//                     {service.name}
//                   </SelectItem>
//                 ))}
//               </SelectContent>
//             </Select>
//             <Select
//               value={filters?.limit.toString()}
//               onValueChange={(value) => {
//                 console.log("Limit changed:", value)
//                 onFilterChange("limit", Number.parseInt(value, 10))
//               }}
//             >
//               <SelectTrigger className="w-full sm:w-[120px]">
//                 <SelectValue placeholder="Items per page" />
//               </SelectTrigger>
//               <SelectContent>
//                 <SelectItem value="10">10 per page</SelectItem>
//                 <SelectItem value="25">25 per page</SelectItem>
//                 <SelectItem value="50">50 per page</SelectItem>
//                 <SelectItem value="100">100 per page</SelectItem>
//                 <SelectItem value="250">250 per page</SelectItem>
//                 <SelectItem value="500">500 per page</SelectItem>
//                 <SelectItem value="1000">1000 per page</SelectItem>
//               </SelectContent>
//             </Select>
//             <TooltipProvider>
//               <Tooltip>
//                 <TooltipTrigger asChild>
//                   <Button
//                     onClick={onClearFilters}
//                     variant="ghost"
//                     size="icon"
//                     className="h-9 w-9 bg-secondary text-white"
//                   >
//                     <FilterX className="h-4 w-4" />
//                   </Button>
//                 </TooltipTrigger>
//                 <TooltipContent>
//                   <p>Clear Filters</p>
//                 </TooltipContent>
//               </Tooltip>
//             </TooltipProvider>
//             <Button
//               onClick={onViewArchived}
//               className="w-full sm:w-auto bg-accent text-primary hover:bg-accent-dark transition-colors duration-200"
//               title="View Archived RFQs"
//             >
//               <Archive className="h-4 w-4 mr-2" />
//               Archived RFQs
//             </Button>
//           </div>
//         </div>
//       </CardHeader>
//       {error && (
//         <Alert variant="destructive">
//           <AlertCircle className="h-4 w-4" />
//           <AlertTitle>Error</AlertTitle>
//           <AlertDescription>{error}</AlertDescription>
//         </Alert>
//       )}
//       {services === fallbackServices && (
//         <Alert>
//           <AlertCircle className="h-4 w-4" />
//           <AlertTitle>Notice</AlertTitle>
//           <AlertDescription>Using fallback services. Some features may be limited.</AlertDescription>
//         </Alert>
//       )}
//     </Card>
//   )
// }





















"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardHeader, CardTitle } from "@/components/ui/card"
import { FilterX, Archive, Search, AlertCircle } from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

interface Service {
  id: string
  name: string
  isActive: boolean
}

interface ApiResponse {
  statusCode: number
  status: string
  timestamp: string
  version: {
    appVersion: string
    apiVersion: string
  }
  data: Service[]
  error: null | string
}

interface Filters {
  date: string
  search: string
  serviceId: string
  limit: number
}

interface RFQToolbarProps {
  filters?: FilterParams
  onFilterChange: (filterType: keyof Filters, value: string | number) => void
  onSearch: () => void
  onClearFilters: () => void
  onViewArchived: () => void
}

const fallbackServices: Service[] = [
  { id: "1", name: "Service 1", isActive: true },
  { id: "2", name: "Service 2", isActive: true },
  { id: "3", name: "Service 3", isActive: true },
]

export function RFQToolbar({
  filters = { date: "", search: "", serviceId: "all", limit: 10 },
  onFilterChange,
  onSearch,
  onClearFilters,
  onViewArchived,
}: RFQToolbarProps) {
  const [services, setServices] = useState<Service[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchServices = async () => {
      try {
        setIsLoading(true)
        setError(null)

        const response = await fetch("https://server.networkpcb.com/service", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        })

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`)
        }

        const result: ApiResponse = await response.json()

        if (result.status !== "success" || !Array.isArray(result.data)) {
          throw new Error("Invalid API response structure")
        }

        const activeServices = result.data.filter((service) => service.isActive)
        setServices(activeServices)
      } catch (error) {
        console.error("Error fetching services:", error)
        setError(error instanceof Error ? error.message : "An unexpected error occurred")
        setServices(fallbackServices)
      } finally {
        setIsLoading(false)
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
                value={filters?.search}
                onChange={(e) => onFilterChange("search", e.target.value)}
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
              value={filters?.date}
              onChange={(e) => onFilterChange("date", e.target.value)}
              className="w-full sm:w-auto"
              placeholder="Filter by Date"
            />
            <Select
              value={filters?.serviceId}
              onValueChange={(value) => {
                console.log("Service selected:", value)
                onFilterChange("serviceId", value)
                onSearch()
              }}
              disabled={isLoading}
            >
              <SelectTrigger className="w-full sm:w-[200px]">
                <SelectValue placeholder={isLoading ? "Loading services..." : "Filter by Service"} />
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
            <Select
              value={filters?.limit.toString()}
              onValueChange={(value) => {
                console.log("Limit changed:", value)
                onFilterChange("limit", Number.parseInt(value, 10))
              }}
            >
              <SelectTrigger className="w-full sm:w-[120px]">
                <SelectValue placeholder="Items per page" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="10">10 per page</SelectItem>
                <SelectItem value="25">25 per page</SelectItem>
                <SelectItem value="50">50 per page</SelectItem>
                <SelectItem value="100">100 per page</SelectItem>
                <SelectItem value="250">250 per page</SelectItem>
                <SelectItem value="500">500 per page</SelectItem>
                <SelectItem value="1000">1000 per page</SelectItem>
              </SelectContent>
            </Select>
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    onClick={onClearFilters}
                    variant="ghost"
                    size="icon"
                    className="h-9 w-9 bg-secondary text-white"
                  >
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
      {error && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}
      {services === fallbackServices && (
        <Alert>
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Notice</AlertTitle>
          <AlertDescription>Using fallback services. Some features may be limited.</AlertDescription>
        </Alert>
      )}
    </Card>
  )
}

