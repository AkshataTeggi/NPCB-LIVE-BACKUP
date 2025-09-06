// "use client"

// import type React from "react"

// import { useState } from "react"
// import { useRouter } from "next/navigation"
// import { Loader2, ArrowLeft, Save } from "lucide-react"
// import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
// import { Input } from "@/components/ui/input"
// import { Button } from "@/components/ui/button"
// import { Label } from "@/components/ui/label"
// import { Textarea } from "@/components/ui/textarea"
// import { toast } from "@/components/ui/toast"
// import Link from "next/link"

// const API_BASE_URL = "https://server.networkpcb.com"

// interface FormData {
//   name: string
//   email: string
//   mobile: string
//   address: string
//   company: string
// }

// export default function CreateCustomer() {
//   const router = useRouter()
//   const [isSubmitting, setIsSubmitting] = useState(false)
//   const [formData, setFormData] = useState<FormData>({
//     name: "",
//     email: "",
//     mobile: "",
//     address: "",
//     company: "",
//   })
//   const [errors, setErrors] = useState<Partial<FormData>>({})

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
//     const { name, value } = e.target
//     setFormData((prev) => ({
//       ...prev,
//       [name]: value,
//     }))

//     // Clear error when user types
//     if (errors[name as keyof FormData]) {
//       setErrors((prev) => ({
//         ...prev,
//         [name]: undefined,
//       }))
//     }
//   }

//   const validateForm = (): boolean => {
//     const newErrors: Partial<FormData> = {}

//     if (!formData.name.trim()) {
//       newErrors.name = "Name is required"
//     }

//     if (!formData.email.trim()) {
//       newErrors.email = "Email is required"
//     } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
//       newErrors.email = "Email is invalid"
//     }

//     if (!formData.mobile.trim()) {
//       newErrors.mobile = "Mobile number is required"
//     }

//     setErrors(newErrors)
//     return Object.keys(newErrors).length === 0
//   }

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault()

//     if (!validateForm()) {
//       toast.error("Please fix the errors in the form")
//       return
//     }

//     setIsSubmitting(true)

//     try {
//       const response = await fetch(`${API_BASE_URL}/customer`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(formData),
//       })

//       if (!response.ok) {
//         throw new Error("Failed to create customer")
//       }

//       const data = await response.json()

//       toast.success("Customer created successfully")
//       router.push("/admin/customer")
//     } catch (error) {
//       console.error("Error creating customer:", error)
//       toast.error("Failed to create customer. Please try again.")
//     } finally {
//       setIsSubmitting(false)
//     }
//   }

//   return (
//     <Card className="max-w-3xl mx-auto shadow-sm">
//       <CardHeader className="pb-3">
//         <div className="flex items-center justify-between">
//           <div>
//             <CardTitle className="text-2xl font-bold">Create Customer</CardTitle>
//             <CardDescription>Add a new customer to your database</CardDescription>
//           </div>
//           <Button variant="outline" size="sm" asChild>
//             <Link href="/admin/customer">
//               <ArrowLeft className="h-4 w-4 mr-2" />
//               Back to List
//             </Link>
//           </Button>
//         </div>
//       </CardHeader>
//       <form onSubmit={handleSubmit}>
//         <CardContent className="space-y-6">
//           <div className="space-y-4">
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//               <div className="space-y-2">
//                 <Label htmlFor="name">
//                   Name <span className="text-destructive">*</span>
//                 </Label>
//                 <Input
//                   id="name"
//                   name="name"
//                   value={formData.name}
//                   onChange={handleChange}
//                   placeholder="Enter customer name"
//                   className={errors.name ? "border-destructive" : ""}
//                 />
//                 {errors.name && <p className="text-sm text-destructive">{errors.name}</p>}
//               </div>
//               <div className="space-y-2">
//                 <Label htmlFor="email">
//                   Email <span className="text-destructive">*</span>
//                 </Label>
//                 <Input
//                   id="email"
//                   name="email"
//                   type="email"
//                   value={formData.email}
//                   onChange={handleChange}
//                   placeholder="Enter email address"
//                   className={errors.email ? "border-destructive" : ""}
//                 />
//                 {errors.email && <p className="text-sm text-destructive">{errors.email}</p>}
//               </div>
//             </div>

//             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//               <div className="space-y-2">
//                 <Label htmlFor="mobile">
//                   Mobile <span className="text-destructive">*</span>
//                 </Label>
//                 <Input
//                   id="mobile"
//                   name="mobile"
//                   value={formData.mobile}
//                   onChange={handleChange}
//                   placeholder="Enter mobile number"
//                   className={errors.mobile ? "border-destructive" : ""}
//                 />
//                 {errors.mobile && <p className="text-sm text-destructive">{errors.mobile}</p>}
//               </div>
//               <div className="space-y-2">
//                 <Label htmlFor="company">Company</Label>
//                 <Input
//                   id="company"
//                   name="company"
//                   value={formData.company}
//                   onChange={handleChange}
//                   placeholder="Enter company name"
//                 />
//               </div>
//             </div>

//             <div className="space-y-2">
//               <Label htmlFor="address">Address</Label>
//               <Textarea
//                 id="address"
//                 name="address"
//                 value={formData.address}
//                 onChange={handleChange}
//                 placeholder="Enter full address"
//                 rows={3}
//               />
//             </div>
//           </div>
//         </CardContent>
//         <CardFooter className="flex justify-end space-x-4 pt-2">
//           <Button variant="outline" type="button" onClick={() => router.push("/admin/customer")}>
//             Cancel
//           </Button>
//           <Button type="submit" disabled={isSubmitting}>
//             {isSubmitting ? (
//               <>
//                 <Loader2 className="mr-2 h-4 w-4 animate-spin" />
//                 Creating...
//               </>
//             ) : (
//               <>
//                 <Save className="mr-2 h-4 w-4" />
//                 Create Customer
//               </>
//             )}
//           </Button>
//         </CardFooter>
//       </form>
//     </Card>
//   )
// }

















"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Loader2, ArrowLeft, Save } from "lucide-react"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { toast } from "@/components/ui/toast"
import Link from "next/link"

const API_BASE_URL = "https://server.networkpcb.com"

interface FormData {
  name: string
  email: string
  mobile: string
  address: string
  company: string
}

export default function CreateCustomer() {
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    mobile: "",
    address: "",
    company: "",
  })
  const [errors, setErrors] = useState<Partial<FormData>>({})

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))

    // Clear error when user types
    if (errors[name as keyof FormData]) {
      setErrors((prev) => ({
        ...prev,
        [name]: undefined,
      }))
    }
  }

  const validateForm = (): boolean => {
    const newErrors: Partial<FormData> = {}

    if (!formData.name.trim()) {
      newErrors.name = "Name is required"
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required"
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid"
    }

    // if (!formData.mobile.trim()) {
    //   newErrors.mobile = "Mobile number is required"
    // }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      toast.error("Please fix the errors in the form")
      return
    }

    setIsSubmitting(true)

    try {
      const response = await fetch(`${API_BASE_URL}/customer`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })

      if (!response.ok) {
        throw new Error("Failed to create customer")
      }

      const data = await response.json()
      console.log("create response:",data)

      toast.success("Customer created successfully")
      router.push("/admin/customer")
    } catch (error) {
      console.error("Error creating customer:", error)
      toast.error("Failed to create customer. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Card className="max-w-4xl mx-auto shadow-sm">
      <CardHeader className="pb-3 md:pb-5">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <CardTitle className="text-2xl font-bold">Create Customer</CardTitle>
            <CardDescription>Add a new customer to your database</CardDescription>
          </div>
          <Button variant="outline" size="sm" asChild className="self-start sm:self-auto md:px-4 md:py-2">
            <Link href="/admin/customer">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to List
            </Link>
          </Button>
        </div>
      </CardHeader>
      <form onSubmit={handleSubmit}>
        <CardContent className="space-y-6 md:space-y-8 px-4 sm:px-6">
          <div className="space-y-4 md:space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-sm md:text-base">
                  Name <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter customer name"
                  className={`${errors.name ? "border-destructive" : ""} md:py-6`}
                />
                {errors.name && <p className="text-sm text-destructive">{errors.name}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="email" className="text-sm md:text-base">
                  Email <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter email address"
                  className={`${errors.email ? "border-destructive" : ""} md:py-6`}
                />
                {errors.email && <p className="text-sm text-destructive">{errors.email}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
              <div className="space-y-2">
                <Label htmlFor="mobile" className="text-sm md:text-base">
                  Mobile <span className="text-destructive"></span>
                </Label>
                <Input
                  id="mobile"
                  name="mobile"
                  value={formData.mobile}
                  onChange={handleChange}
                  placeholder="Enter mobile number"
                  className={`${errors.mobile ? "border-destructive" : ""} md:py-6`}
                />
                {errors.mobile && <p className="text-sm text-destructive">{errors.mobile}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="company" className="text-sm md:text-base">
                  Company
                </Label>
                <Input
                  id="company"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  placeholder="Enter company name"
                  className="md:py-6"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="address" className="text-sm md:text-base">
                Address
              </Label>
              <Textarea
                id="address"
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="Enter full address"
                rows={3}
                className="min-h-[100px] md:min-h-[120px] md:text-base"
              />
            </div>
          </div>
        </CardContent>
        <CardFooter className="flex justify-end space-x-4 pt-2 md:pt-4 pb-4 md:pb-6 px-4 sm:px-6">
          <Button
            variant="outline"
            type="button"
            onClick={() => router.push("/admin/customer")}
            className="md:px-6 md:py-6 md:text-base md:ml-0 ml-4"
          >
            Cancel
          </Button>
          <Button type="submit" disabled={isSubmitting} className="md:px-6 md:py-6 md:text-base">
            {isSubmitting ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 md:h-5 md:w-5 animate-spin" />
                Creating...
              </>
            ) : (
              <>
                {/* <Save className="mr-2 h-4 w-4 md:h-5 md:w-5" /> */}
                Create Customer
              </>
            )}
          </Button>
        </CardFooter>
      </form>
    </Card>
  )
}

