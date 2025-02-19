// import { Button } from "@/components/ui/button"
// import { Input } from "@/components/ui/input"
// import { Card, CardHeader, CardTitle } from "@/components/ui/card"
// import { FilterX, Archive, Search } from "lucide-react"

// interface RFQToolbarProps {
//   searchQuery: string
//   startDateFilter: string
//   endDateFilter: string
//   onFilterChange: (filterType: string, value: string) => void
//   onSearch: () => void
//   onClearFilters: () => void
//   onViewArchived: () => void
// }

// export function RFQToolbar({
//   searchQuery,
//   startDateFilter,
//   endDateFilter,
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
//               value={startDateFilter}
//               onChange={(e) => onFilterChange("startDate", e.target.value)}
//               className="w-full sm:w-auto"
//               placeholder="Start Date"
//             />
//             <Input
//               type="date"
//               value={endDateFilter}
//               onChange={(e) => onFilterChange("endDate", e.target.value)}
//               className="w-full sm:w-auto"
//               placeholder="End Date"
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

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardHeader, CardTitle } from "@/components/ui/card"
import { FilterX, Archive, Search } from 'lucide-react'

interface RFQToolbarProps {
  searchQuery: string
  dateFilter: string
  onFilterChange: (filterType: string, value: string) => void
  onSearch: () => void
  onClearFilters: () => void
  onViewArchived: () => void
}

export function RFQToolbar({
  searchQuery,
  dateFilter,
  onFilterChange,
  onSearch,
  onClearFilters,
  onViewArchived,
}: RFQToolbarProps) {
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
            <Button
              onClick={onClearFilters}
              className="w-full sm:w-auto bg-secondary text-white hover:bg-secondary-dark transition-colors duration-200"
              title="Clear Filters"
            >
              <FilterX className="h-4 w-4 mr-2" />
              Clear Filters
            </Button>
            <Button
              onClick={onViewArchived}
              className="w-full sm:w-auto bg-accent text-primary hover:bg-accent-dark transition-colors duration-200"
              title="View Archived RFQs"
            >
              <Archive className="h-4 w-4 mr-2" />
              View Archived
            </Button>
          </div>
        </div>
      </CardHeader>
    </Card>
  )
}