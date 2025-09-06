import type React from "react"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

interface RFQ {
  id: string
  name: string
  email?: string
  company?: string
  status?: string
  createdAt: string
  rfqAttachment?: string
  files?: { id: string; originalname: string; filename: string }[]
  services?: { name: string }[]
  specification?: string
  description?: string
  rfqSpecifications?: { id: string; specification: { name: string }; value: string }[]
}

interface RFQDetailsTooltipProps {
  rfq: RFQ
  children: React.ReactNode
}

export function RFQDetailsTooltip({ rfq, children }: RFQDetailsTooltipProps) {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>{children}</TooltipTrigger>
        <TooltipContent side="right" align="start" className="w-[300px] p-4">
          <div className="space-y-2">
            <h3 className="font-semibold text-lg">{rfq.name}</h3>
            <div>
              <h4 className="font-semibold">Description</h4>
              <p className="text-sm">{rfq.description || "N/A"}</p>
            </div>
            <div>
              <h4 className="font-semibold">Specifications</h4>
              {rfq.rfqSpecifications && rfq.rfqSpecifications.length > 0 ? (
                <ul className="list-disc pl-4 text-sm">
                  {rfq.rfqSpecifications.map((spec) => (
                    <li key={spec.id}>
                      {spec.specification.name}: {spec.value}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm">N/A</p>
              )}
            </div>
            <div>
              <h4 className="font-semibold">Services</h4>
              {rfq.services && rfq.services.length > 0 ? (
                <ul className="list-disc pl-4 text-sm">
                  {rfq.services.map((service, index) => (
                    <li key={index}>{service.name}</li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm">N/A</p>
              )}
            </div>
          </div>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}

