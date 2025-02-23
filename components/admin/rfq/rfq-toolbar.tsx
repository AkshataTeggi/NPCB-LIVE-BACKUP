//rfq-toolbar.tsx

"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardHeader, CardTitle } from "@/components/ui/card"
import { FilterX, Search } from "lucide-react"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

import RowPerPage from "@/components/common/RowPerPage"

import { FilterToolbarParams } from "./rfq.type"
import ServicesDropdown from "../services/ServicesDropdown"
import { DatePickerWithRange } from "@/components/common/date-picker"

export function RFQToolbar({
  search,
  onSearchChange,
  noOfRows,
  onNoOfRowsChange,
  onFilterSubmit,
  onReset,
}: FilterToolbarParams) {

  // const handleDateChange = (selected: { from: Date, to: Date }) => {
  //   console.log('handleDateChange', selected)
  //   onSearchChange("fromDate", selected.from)
  //   onSearchChange("toDate", selected.to)
  // }



  const handleDateChange = (selected: { from: Date; to: Date }) => {
    if (!selected?.from || !selected?.to) return;
  
    const fromDate = new Date(selected.from);
    fromDate.setUTCHours(0, 0, 0, 0); // Convert to UTC start of day
  
    const toDate = new Date(selected.to);
    toDate.setUTCHours(23, 59, 59, 999); // Convert to UTC end of day
  
    console.log("handleDateChange", { fromDate, toDate });
  
    onSearchChange("fromDate", fromDate.toISOString());
    onSearchChange("toDate", toDate.toISOString());
  };
  
  return (
    <Card className="bg-background">
      <CardHeader className="border-b py-2">
        <div className="flex-1">
          <div className="flex flex-col sm:flex-row items-center justify-between space-y-2 sm:space-y-0 py-2">

            <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
              <Input
                type="text"
                value={search?.query}
                onChange={(e) => onSearchChange("query", e.target.value)}
                className="w-full sm:w-auto"
                placeholder="Search by RFQ ID, Name, or Email"
              />
              <DatePickerWithRange toDate={search.toDate} fromDate={search.fromDate} onDateChange={handleDateChange} />
             

              <ServicesDropdown
                selected={search?.service}
                onSelect={(e: any) => {
                  console.log("select", e)
                  onSearchChange("service", e)
                }}
              />





              {/* Search Button (Moved and Styled) */}
              <Button
                onClick={onFilterSubmit}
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
                      onClick={onReset}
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
            </div>
            <div className="flex flex-row items-center ">
              <div className="px-2">  View </div>
              <RowPerPage limit={noOfRows} onSelect={(e: any) => onNoOfRowsChange(e)} /></div>
          </div>
        </div>
      </CardHeader>
    </Card>
  )
}
