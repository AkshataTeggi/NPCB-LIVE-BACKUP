"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Loader2, ArrowLeft } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { toast } from "@/components/ui/toast"
import type { Customer } from "@/components/admin/customer/customer.type"

const API_BASE_URL = "https://server.networkpcb.com"

interface CustomerDetailsProps {
  customerId: string
}

export default function CustomerDetails({ customerId }: CustomerDetailsProps) {
  const router = useRouter()
  const [customer, setCustomer] = useState<Customer | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchCustomer = async () => {
      setIsLoading(true)
      try {
        const response = await fetch(`${API_BASE_URL}/customer/${customerId}`)
        if (!response.ok) {
          throw new Error("Failed to fetch customer details")
        }
        const data = await response.json()
        setCustomer(data.data)
        setError(null)
      } catch (err) {
        setError(err instanceof Error ? err.message : "An unexpected error occurred")
        toast.error("Failed to fetch customer details. Please try again.")
      } finally {
        setIsLoading(false)
      }
    }

    fetchCustomer()
  }, [customerId])

  const handleBack = () => {
    router.push("/admin/customer")
  }

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-[50vh]">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <span className="ml-2">Loading customer details...</span>
      </div>
    )
  }

  if (error || !customer) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Error</CardTitle>
          <CardDescription>Failed to load customer details</CardDescription>
        </CardHeader>
        <CardContent>
          <p>{error || "Customer not found"}</p>
          <Button onClick={handleBack} variant="outline" className="mt-4">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Customers
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2 mb-2">
          <Button variant="ghost" size="icon" onClick={handleBack}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <CardTitle>Customer Details</CardTitle>
        </div>
        <CardDescription>View customer information</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid gap-6">
          <div className="grid gap-3">
            <Label htmlFor="name">Name</Label>
            <Input id="name" name="name" value={customer.name || ""} readOnly className="bg-muted" />
          </div>

          <div className="grid gap-3">
            <Label htmlFor="email">Email</Label>
            <Input id="email" name="email" type="email" value={customer.email || ""} readOnly className="bg-muted" />
          </div>

          <div className="grid gap-3">
            <Label htmlFor="mobile">Mobile</Label>
            <Input id="mobile" name="mobile" value={customer.mobile || ""} readOnly className="bg-muted" />
          </div>
        </div>
      </CardContent>
      <CardFooter className="flex justify-between border-t pt-6">
        <Button variant="outline" onClick={handleBack}>
          Back to Customers
        </Button>
      </CardFooter>
    </Card>
  )
}

