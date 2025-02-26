//rfq-toolbar.tsx

"use client"

import type React from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardHeader } from "@/components/ui/card"
import { FilterX, Search } from "lucide-react"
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

  const handleServiceChange = (value: string) => {
    setLocalSearch((prev) => ({ ...prev, service: value }))
  }

  const handleQueryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLocalSearch((prev) => ({ ...prev, query: e.target.value }))
  }

  const handleSearchClick = () => {
    console.log("Search button clicked in RFQToolbar")
    console.log("Current localSearch:", JSON.stringify(localSearch, null, 2))
    onSearchChange(localSearch,undefined)
    onFilterSubmit(localSearch)
  }

  const handleReset = () => {
    console.log("Reset triggered in RFQToolbar")
    onReset()
  }

  return (
    <Card className="bg-background">
      <CardHeader className="border-b py-2">
        <div className="flex-1">
          <div className="flex flex-col sm:flex-row items-center justify-between space-y-2 sm:space-y-0 py-2">
            <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
              <Input
                type="text"
                value={localSearch.query || ""}
                onChange={handleQueryChange}
                className="w-full sm:w-auto"
                placeholder="Search by RFQ ID, Name, or Email"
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
                    <Button
                      onClick={handleReset}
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

              <div className="flex flex-row items-center ">
                <div className="px-2"> View </div>
                <RowPerPage limit={noOfRows} onSelect={(e: any) => onNoOfRowsChange(e)} />
              </div>
            </div>
          </div>
        </div>
      </CardHeader>
    </Card>
  )
}

