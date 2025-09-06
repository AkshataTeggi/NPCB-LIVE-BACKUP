import React, { useEffect, useState } from 'react'
import { ApiResponse, Service } from './service.type'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

type Props = {

    selected: any
    onSelect: (e: any) => void
}

export default function ServicesDropdown({selected   , onSelect }: Props) {

    const [services, setServices] = useState<Service[]>([])
    const [isLoading, setIsLoading] = useState(true)
    const [, setError] = useState<string | null>(null)
useEffect(() => {
  console.log("serlected",selected)
}, [selected])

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
                setServices([])
            } finally {
                setIsLoading(false)
            }
        }
        fetchServices()
    }, [])
    return (
        <Select
            value={selected?selected:"All"}
            onValueChange={(value) => {
              
                onSelect(value)

            }}
            disabled={isLoading}
        >
            <SelectTrigger className="w-full sm:w-[200px]">
                <SelectValue placeholder={isLoading ? "Loading services..." : "Filter by Service"}  />
            </SelectTrigger>
            <SelectContent>
                {!selected&&<SelectItem value={"All"}>All Services</SelectItem>}
                {services.map((service) => (
                    <SelectItem key={service.id} value={service.id}>
                        {service.name}
                    </SelectItem>
                ))}
            </SelectContent>
        </Select>
    )
}