//rfq-toolbar.tsx

"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardHeader } from "@/components/ui/card";
import { FilterX, Search } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

import RowPerPage from "@/components/common/RowPerPage";
import { FilterToolbarParams } from "./rfq.type";
import ServicesDropdown from "../services/ServicesDropdown";
import { DatePickerWithRange } from "@/components/common/date-picker";
import { useEffect, useState } from "react";

export function RFQToolbar({
  search,
  onSearchChange,
  noOfRows,
  onNoOfRowsChange,
  onFilterSubmit,
  onReset,
}: FilterToolbarParams) {
  const [localFilters, setLocalFilters] = useState({ ...search });
  useEffect(() => {
    setLocalFilters({ ...search });
  }, [search]);

  const handleDateChange = (selected: { from: Date; to: Date }) => {
    if (!selected?.from || !selected?.to) return;

    const formatDate = (date: Date, isEndOfDay = false) => {
      const adjustedDate = new Date(date);
      if (isEndOfDay) {
        adjustedDate.setUTCHours(23, 59, 59, 999);
      } else {
        adjustedDate.setUTCHours(0, 0, 0, 0);
      }
      return adjustedDate.toISOString();
    };

    const fromDate = formatDate(selected.from);
    const toDate = formatDate(selected.to, true);

    onSearchChange("fromDate", fromDate);
    onSearchChange("toDate", toDate);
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

              <DatePickerWithRange
                toDate={search.toDate}
                fromDate={search.fromDate}
                onDateChange={handleDateChange}
              />

              <ServicesDropdown
                selected={search?.service}
                onSelect={(e: any) => onSearchChange("service", e)}
              />






              {/* Search Button */}
              <Button
                onClick={onFilterSubmit} // Apply filters only when clicked
                className="bg-primary hover:bg-primary-dark px-4 py-2 rounded-md flex items-center gap-2 transition"
                type="button"
              >
                <Search className="h-4 w-4 text-primary-foreground" />
                <span className="text-primary-foreground font-medium">Search</span>
              </Button>

              {/* Reset Filters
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
            </div> */}


              {/* Reset Filters */}
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      onClick={() => {
                        onReset(); // Ensure the reset logic is correctly triggered
                      }}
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
                <RowPerPage
                  limit={noOfRows}
                  onSelect={(e: any) => onNoOfRowsChange(e)}
                />
              </div>
            </div>
          </div>
        </div>
      </CardHeader>
    </Card>
  );
}






