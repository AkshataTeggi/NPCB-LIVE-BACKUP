
"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardHeader, CardTitle } from "@/components/ui/card"
import { FilterX, Search } from "lucide-react"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

import RowPerPage from "@/components/common/RowPerPage"

import { FilterToolbarParams } from "./rfq.type"
import ServicesDropdown from "../services/ServicesDropdown"



export function RFQToolbar({
  search,
  onSearchChange,
  noOfRows,
  onNoOfRowsChange,
  onFilterSubmit,
  onReset

}: FilterToolbarParams) {


  return (
    <Card className="bg-background">
      <CardHeader className="border-b py-2">
        <div className="flex flex-col sm:flex-row items-center justify-between space-y-2 sm:space-y-0 py-2">
          <CardTitle className="text-xl font-bold">RFQ List</CardTitle>
          <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
            <div className="flex w-full sm:w-auto relative">
              <Input
                type="text"
                value={search?.query}
                onChange={(e) => onSearchChange("search", e.target.value)}
                className="w-full sm:w-auto pr-10"
                placeholder="Search by RFQ ID, Name, or Email"
              />

            </div>
            <Input
              type="date"
              value={search?.date}
              onChange={(e) => onSearchChange("date", e.target.value)}
              className="w-full sm:w-auto"
              placeholder="Filter by Date"
            />
            <ServicesDropdown selected={search?.service} onSelect={(e: any) => { console.log('select',e); onSearchChange('service', e) }} />
            <RowPerPage limit={noOfRows} onSelect={(e: any) => { onNoOfRowsChange(e) }} />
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
            <Button
              onClick={onFilterSubmit}
              className="absolute right-0 top-0 bottom-0 bg-primary h-8 mt-1 hover:bg-primary-dark p-2 rounded-md transition"
              type="button"
            >
              <Search className="h-4 w-4 text-primary-foreground" />
              <span className="sr-only">Submit</span>
            </Button>

          </div>
        </div>
      </CardHeader>

    </Card>
  )
}

