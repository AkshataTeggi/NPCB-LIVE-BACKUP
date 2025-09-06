"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Loader2, ArrowLeft, Save } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { toast } from "@/components/ui/toast"
import type { Customer } from "@/components/admin/customer/customer.type"

const API_BASE_URL = "https://server.networkpcb.com"

interface CustomerEditProps {
  customerId: string
}




export default function CustomerEdit({ customerId }: CustomerEditProps) {
  const router = useRouter()
  const [customer, setCustomer] = useState<Customer | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const [formData, setFormData] = useState<Partial<Customer>>({
    name: "",
    email: "",
    mobile: "",
    company: "",
    address: "",
  })




  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: name === "name" && value.trim() === "" ? prev.name : value,
    }))
  }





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
        setFormData({
          name: data.data.name || "",
          email: data.data.email || "",
          mobile: data.data.mobile || "",
          company: data.data.company || "", 
          address: data.data.address || "", 
        })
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
  


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
  
    try {
      const response = await fetch(`${API_BASE_URL}/customer/${customerId}/update`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });
  
      const responseData = await response.json();
      console.log("Update Response:", responseData);
      if (!response.ok) {
        throw new Error(responseData.message || "Failed to update customer");
      }
  
      toast.success("Customer information has been successfully updated.");
      router.push(`/admin/customer/${customerId}`);
    } catch (error) {
      console.error("Update Error:", error);
      toast.error(error instanceof Error ? error.message : "An unexpected error occurred");
    } finally {
      setIsSubmitting(false);
    }
  };
  

  const handleBack = () => {
    router.back()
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
          <CardTitle>Edit Customer</CardTitle>
        </div>
        <CardDescription>Update customer information</CardDescription>
      </CardHeader>
      <CardContent>
        <form id="customer-form" onSubmit={handleSubmit}>
          <div className="grid gap-6">
            <div className="grid gap-3">
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                name="name"
                value={formData.name}
                readOnly
                placeholder="Customer name"
               
              />
            </div>

            <div className="grid gap-3">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="customer@example.com"
              />
            </div>

            <div className="grid gap-3">
              <Label htmlFor="mobile">Mobile</Label>
              <Input
                id="mobile"
                name="mobile"
                value={formData.mobile}
                onChange={handleInputChange}
                placeholder="Phone number"
              />
            </div>
            <div className="grid gap-3">
              <Label htmlFor="company">Company</Label>
              <Input
                id="company"
                name="company"
                value={formData.company}
                onChange={handleInputChange}
                placeholder="Company name"
              />
            </div>
            <div className="grid gap-3">
              <Label htmlFor="address">Address</Label>
              <Input
                id="address"
                name="address"
                value={formData.address}
                onChange={handleInputChange}
                placeholder="address"
              />
            </div>
          </div>
        </form>
      </CardContent>
      <CardFooter className="flex justify-between  pt-6 md:ml-[1000px]">
        <Button variant="outline" onClick={handleBack}>
          Cancel
        </Button>
        <Button type="submit" form="customer-form" disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Saving...
            </>
          ) : (
            <>
              {/* <Save className="mr-2 h-4 w-4" /> */}
              Save Changes
            </>
          )}
        </Button>
      </CardFooter>
    </Card>
  )
}






















