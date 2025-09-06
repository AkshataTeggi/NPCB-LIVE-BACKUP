
// "use client"

// import type React from "react"
// import { useState } from "react"
// import { useRouter } from "next/navigation"
// import { Button } from "@/components/ui/button"
// import { Input } from "@/components/ui/input"
// import { Textarea } from "@/components/ui/textarea"
// import { Label } from "@/components/ui/label"
// import { Checkbox } from "@/components/ui/checkbox"
// import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card"
// import Link from "next/link"

// interface ServerResponse {
//   message: string
//   details?: {
//     name: string
//     email: string
//     message: string
//     mobile: string
//     [key: string]: any
//   }
// }

// export default function GetInTouchForm() {
//   const [name, setName] = useState("")
//   const [email, setEmail] = useState("")
//   const [message, setMessage] = useState("")
//   const [mobile, setMobile] = useState("")
//   const [mobileError, setMobileError] = useState("")
//   const [acceptTerms, setAcceptTerms] = useState(false)
//   const [isSubmitting, setIsSubmitting] = useState(false)
//   const [serverResponse, setServerResponse] = useState<ServerResponse | null>(null)
//   const router = useRouter()

//   // ✅ Handle mobile number input
//   const handleMobileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const value = e.target.value

//     if (!/^\d*$/.test(value)) {
//       setMobileError("Only numbers are allowed")
//     } else {
//       setMobileError("")
//     }

//     setMobile(value.replace(/\D/g, "")) // Remove non-numeric characters
//   }

//   // ✅ Handle form submission
//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault()
//     if (!acceptTerms) {
//       alert("Please accept the Terms & Conditions")
//       return
//     }

//     setIsSubmitting(true)

//     try {
//       const response = await fetch("https://server.networkpcb.com/contact", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({ name, email, message, mobile }),
//       })

//       if (!response.ok) {
//         throw new Error("Network response was not ok")
//       }

//       const data: ServerResponse = await response.json()
//       console.log("Form submitted successfully:", data)
//       setServerResponse(data)

//       // ✅ Reset form fields after successful submission
//       setName("")
//       setEmail("")
//       setMessage("")
//       setMobile("")
//       setAcceptTerms(false)
//     } catch (error) {
//       console.error("Error submitting form:", error)
//       alert("There was an error sending your message. Please try again.")
//     } finally {
//       setIsSubmitting(false)
//     }
//   }

//   // ✅ Navigate to request page
//   const handleAddRequest = () => {
//     router.push("/request")
//   }

//   // ✅ Reset the response
//   const handleReset = () => {
//     setServerResponse(null)
//   }

//   if (serverResponse) {
//     return (
//       <Card className="w-full max-w-md mx-auto">
//         <CardHeader>
//           <CardTitle>Submission Successful</CardTitle>
//           <CardDescription>Thank you for contacting us. We&apos;ll get back to you soon.</CardDescription>
//         </CardHeader>
//         <CardFooter>
//           <Button onClick={handleReset} className="w-full">
//             Send Another Message
//           </Button>
//         </CardFooter>
//       </Card>
//     )
//   }

//   return (
//     <Card className="w-full max-w-md mx-auto">
//       <CardHeader>
//         <CardTitle>Get in Touch</CardTitle>
//         <CardDescription>
//           We&apos;d love to hear from you. Send us a message and we&apos;ll respond as soon as possible.
//         </CardDescription>
//       </CardHeader>
//       <CardContent>
//         <form onSubmit={handleSubmit} className="space-y-4">
//           <div className="space-y-2">
//             <Label htmlFor="name">Name</Label>
//             <Input id="name" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} required />
//           </div>
//           <div className="space-y-2">
//             <Label htmlFor="email">Email</Label>
//             <Input
//               id="email"
//               type="email"
//               placeholder="Your email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               required
//             />
//           </div>
//           <div className="space-y-2">
//             <Label htmlFor="mobile">Mobile</Label>
//             <Input
//               id="mobile"
//               type="tel"
//               inputMode="numeric"
//               pattern="[0-9]*"
//               maxLength={10} // Restricts input to 10 digits
//               placeholder="Your Mobile no"
//               value={mobile}
//               onChange={handleMobileChange}
//               onKeyDown={(e) => {
//                 if (["e", "E", "+", "-"].includes(e.key)) {
//                   e.preventDefault() // Prevent non-numeric input
//                 }
//               }}
//             />
//             {mobileError && <p className="text-red-500 text-sm">{mobileError}</p>}
//           </div>
//           <div className="space-y-2">
//             <Label htmlFor="message">Message</Label>
//             <Textarea
//               id="message"
//               placeholder="Your message"
//               value={message}
//               onChange={(e) => setMessage(e.target.value)}
//               required
//             />
//           </div>
//           <div className="flex items-center space-x-2">
//             <Checkbox
//               id="terms"
//               checked={acceptTerms}
//               onCheckedChange={(checked) => setAcceptTerms(checked as boolean)}
//             />
//             <Label htmlFor="terms" className="text-sm">
//               I accept the{" "}
//               <Link href="/terms-conditions" className="underline">
//                 Terms & Conditions
//               </Link>
//             </Label>
//           </div>
//           <Button type="submit" className="w-full" disabled={isSubmitting}>
//             {isSubmitting ? "Sending..." : "Send Message"}
//           </Button>
//         </form>
//       </CardContent>
//       <CardFooter className="flex flex-col space-y-4">
//         <p className="text-sm text-muted-foreground text-center">
//           If you are looking for a quotation, please fill the request form by clicking the button below.
//         </p>
//         <Button variant="outline" className="w-full" onClick={handleAddRequest}>
//           Request Quotation
//         </Button>
//       </CardFooter>
//     </Card>
//   )
// }

















// "use client"

// import type React from "react"
// import { useState } from "react"
// import { useRouter } from "next/navigation"
// import { Button } from "@/components/ui/button"
// import { Input } from "@/components/ui/input"
// import { Textarea } from "@/components/ui/textarea"
// import { Label } from "@/components/ui/label"
// import { Checkbox } from "@/components/ui/checkbox"
// import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card"
// import Link from "next/link"

// interface ServerResponse {
//   message: string
//   details?: {
//     name: string
//     email: string
//     message: string
//     mobile: string
//     [key: string]: any
//   }
// }

// export default function GetInTouchForm() {
//   const [name, setName] = useState("")
//   const [email, setEmail] = useState("")
//   const [message, setMessage] = useState("")
//   const [mobile, setMobile] = useState("")
//   const [mobileError, setMobileError] = useState("")
//   const [acceptTerms, setAcceptTerms] = useState(false)
//   const [isSubmitting, setIsSubmitting] = useState(false)
//   const [serverResponse, setServerResponse] = useState<ServerResponse | null>(null)
//   const router = useRouter()

//   // ✅ Handle mobile number input
//   const handleMobileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const value = e.target.value.slice(0, 10) // Limit to 10 digits

//     if (!/^\d*$/.test(value)) {
//       setMobileError("Only numbers are allowed")
//     } else {
//       setMobileError("")
//     }

//     setMobile(value)
//   }

//   // ✅ Handle form submission
//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault()
//     if (!acceptTerms) {
//       alert("Please accept the Terms & Conditions")
//       return
//     }

//     setIsSubmitting(true)

//     try {
//       const response = await fetch("https://server.networkpcb.com/contact", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({ name, email, message, mobile }),
//       })

//       if (!response.ok) {
//         throw new Error("Network response was not ok")
//       }

//       const data: ServerResponse = await response.json()
//       console.log("Form submitted successfully:", data)
//       setServerResponse(data)

//       // ✅ Reset form fields after successful submission
//       setName("")
//       setEmail("")
//       setMessage("")
//       setMobile("")
//       setAcceptTerms(false)
//     } catch (error) {
//       console.error("Error submitting form:", error)
//       alert("There was an error sending your message. Please try again.")
//     } finally {
//       setIsSubmitting(false)
//     }
//   }

//   // ✅ Navigate to request page
//   const handleAddRequest = () => {
//     router.push("/request")
//   }

//   // ✅ Reset the response
//   const handleReset = () => {
//     setServerResponse(null)
//   }

//   if (serverResponse) {
//     return (
//       <Card className="w-full max-w-md mx-auto">
//         <CardHeader>
//           <CardTitle>Submission Successful</CardTitle>
//           <CardDescription>Thank you for contacting us. We&apos;ll get back to you soon.</CardDescription>
//         </CardHeader>
//         <CardFooter>
//           <Button onClick={handleReset} className="w-full">
//             Send Another Message
//           </Button>
//         </CardFooter>
//       </Card>
//     )
//   }

//   return (
//     <Card className="w-full max-w-md mx-auto">
//       <CardHeader>
//         <CardTitle>Get in Touch</CardTitle>
//         <CardDescription>
//           We&apos;d love to hear from you. Send us a message and we&apos;ll respond as soon as possible.
//         </CardDescription>
//       </CardHeader>
//       <CardContent>
//         <form onSubmit={handleSubmit} className="space-y-4">
//           <div className="space-y-2">
//             <Label htmlFor="name">Name</Label>
//             <Input id="name" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} required />
//           </div>
//           <div className="space-y-2">
//             <Label htmlFor="email">Email</Label>
//             <Input
//               id="email"
//               type="email"
//               placeholder="Your email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               required
//             />
//           </div>
//           <div className="space-y-2">
//             <Label htmlFor="mobile">Contact Number</Label>
//             <Input
//               id="mobile"
//               type="tel"
//               inputMode="numeric"
//               pattern="[0-9]{10}"
//               maxLength={10}
//               placeholder="Your contact no"
//               value={mobile}
//               onChange={handleMobileChange}
//               // onKeyDown={(e) => {
//               //   if (["e", "E", "+", "-"].includes(e.key)) {
//               //     e.preventDefault()
//               //   }
//               // }}
//             />
//             {/* {mobileError && <p className="text-red-500 text-sm">{mobileError}</p>} */}
//           </div>
//           <div className="space-y-2">
//             <Label htmlFor="message">Message</Label>
//             <Textarea
//               id="message"
//               placeholder="Your message"
//               value={message}
//               onChange={(e) => setMessage(e.target.value)}
//               required
//             />
//           </div>
//           <div className="flex items-center space-x-2">
//             <Checkbox
//               id="terms"
//               checked={acceptTerms}
//               onCheckedChange={(checked) => setAcceptTerms(checked as boolean)}
//             />
//             <Label htmlFor="terms" className="text-sm">
//               I accept the{" "}
//               <Link href="/terms-conditions" className="underline">
//                 Terms & Conditions
//               </Link>
//             </Label>
//           </div>
//           <Button type="submit" className="w-full" disabled={isSubmitting}>
//             {isSubmitting ? "Sending..." : "Send Message"}
//           </Button>
//         </form>
//       </CardContent>
//       <CardFooter className="flex flex-col space-y-4">
//         <p className="text-sm text-muted-foreground text-center">
//           If you are looking for a quotation, please fill the request form by clicking the button below.
//         </p>
//         <Button variant="outline" className="w-full" onClick={handleAddRequest}>
//           Request Quotation
//         </Button>
//       </CardFooter>
//     </Card>
//   )
// }


















// "use client"

// import type React from "react"
// import { useState } from "react"
// import { useRouter } from "next/navigation"
// import { Button } from "@/components/ui/button"
// import { Input } from "@/components/ui/input"
// import { Textarea } from "@/components/ui/textarea"
// import { Label } from "@/components/ui/label"
// import { Checkbox } from "@/components/ui/checkbox"
// import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card"
// import Link from "next/link"

// interface ServerResponse {
//   data: any
//   message: string
//   details?: {
//     name: string
//     email: string
//     message: string
//     mobile: string
//     id?: string // Add ID for the created contact message
//     [key: string]: any
//   }
// }

// export default function GetInTouchForm() {
//   const [name, setName] = useState("")
//   const [email, setEmail] = useState("")
//   const [message, setMessage] = useState("")
// const [company, setCompany] = useState("")
//   const [mobile, setMobile] = useState("")
//   const [mobileError, setMobileError] = useState("")
//   const [acceptTerms, setAcceptTerms] = useState(false)
//   const [isSubmitting, setIsSubmitting] = useState(false)
//   const [serverResponse, setServerResponse] = useState<ServerResponse | null>(null)
//   const router = useRouter()

//   // ✅ Handle mobile number input
//   const handleMobileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const value = e.target.value.slice() // Limit to 10 digits

//     if (!/^\d*$/.test(value)) {
//       setMobileError("Only numbers are allowed")
//     } else {
//       setMobileError("")
//     }

//     setMobile(value)
//   }

//   // Create notification after successful contact submission
//   const createNotification = async (contactId: string, userName: string) => {
//     try {
   
//       const notificationResponse = await fetch("https://server.networkpcb.com/rfq/notifications", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//       })

//       if (notificationResponse.ok) {
//         console.log("Contact notification created successfully")
//       } else {
//         console.error("Failed to create contact notification")
//       }
//     } catch (error) {
//       console.error("Error creating contact notification:", error)
//       // Don't disrupt the user experience if notification creation fails
//     }
//   }

//   // ✅ Handle form submission
//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault()
//     if (!acceptTerms) {
//       alert("Please accept the Terms & Conditions")
//       return
//     }

//     setIsSubmitting(true)

//     try {
//       const response = await fetch("https://server.networkpcb.com/contact", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({ name, email, message, mobile }),
//       })

//       if (!response.ok) {
//         throw new Error("Network response was not ok")
//       }

//       const data: ServerResponse = await response.json()
//       console.log("Form submitted successfully:", data)
//       setServerResponse(data)

//       // Create notification for the new contact message
//       if (data.details && data.details.id) {
//         await createNotification(data.details.id, name)
//       } else if (data.data && data.data.id) {
//         // Handle alternative response structure if needed
//         await createNotification(data.data.id, name)
//       }

//       // ✅ Reset form fields after successful submission
//       setName("")
//       setEmail("")
//       setMessage("")
//       setMobile("")
// setCompany("")
//       setAcceptTerms(false)
//     } catch (error) {
//       console.error("Error submitting form:", error)
//       alert("There was an error sending your message. Please try again.")
//     } finally {
//       setIsSubmitting(false)
//     }
//   }

//   // ✅ Navigate to request page
//   const handleAddRequest = () => {
//     router.push("/request")
//   }

//   // ✅ Reset the response
//   const handleReset = () => {
//     setServerResponse(null)
//   }

//   if (serverResponse) {
//     return (
//       <Card className="w-full max-w-md mx-auto">
//         <CardHeader>
//           <CardTitle>Submission Successful</CardTitle>
//           <CardDescription>Thank you for contacting us. We&apos;ll get back to you soon.</CardDescription>
//         </CardHeader>
//         <CardFooter>
//           <Button onClick={handleReset} className="w-full">
//             Send Another Message
//           </Button>
//         </CardFooter>
//       </Card>
//     )
//   }

//   return (
//     <Card className="w-full max-w-md mx-auto">
//       <CardHeader>
//         <CardTitle>Get in Touch</CardTitle>
//         <CardDescription>
//           We&apos;d love to hear from you. Send us a message and we&apos;ll respond as soon as possible.
//         </CardDescription>
//       </CardHeader>
//       <CardContent>
//         <form onSubmit={handleSubmit} className="space-y-4">
//           <div className="space-y-2">
//             <Label htmlFor="name">Name<span className="text-red-500 ml-1">*</span></Label>
//             <Input id="name" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} required />
//           </div>
//           <div className="space-y-2">
//             <Label htmlFor="company">Company</Label>
//             <Input
//               id="company"
//               placeholder="Your company name"
//               value={company}
//               onChange={(e) => setCompany(e.target.value)}
//             />
//           </div>
//           <div className="space-y-2">
//             <Label htmlFor="email">Email<span className="text-red-500 ml-1">*</span></Label>
//             <Input
//               id="email"
//               type="email"
//               placeholder="Your email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               required
//             />
//           </div>
//           <div className="space-y-2">
//             <Label htmlFor="mobile">Contact Number</Label>
//             <Input
//               id="mobile"
//               type="tel"
//               inputMode="numeric"
//               placeholder="Your contact number"
//               value={mobile}
//               onChange={handleMobileChange}
//               // onKeyDown={(e) => {
//               //   if (["e", "E", "+", "-"].includes(e.key)) {
//               //     e.preventDefault()
//               //   }
//               // }}
//             />
//             {/* {mobileError && <p className="text-red-500 text-sm">{mobileError}</p>} */}
//           </div>
//           <div className="space-y-2">
//             <Label htmlFor="message">Message<span className="text-red-500 ml-1">*</span></Label>
//             <Textarea
//               id="message"
//               placeholder="Your message"
//               value={message}
//               onChange={(e) => setMessage(e.target.value)}
//               required
//             />
//           </div>
//           <div className="flex items-center space-x-2">
//             <Checkbox
//               id="terms"
//               checked={acceptTerms}
//               onCheckedChange={(checked) => setAcceptTerms(checked as boolean)}
//             />
//             <Label htmlFor="terms" className="text-sm">
//               I accept the{" "}
//               <Link href="/terms-conditions" className="underline">
//                 Terms & Conditions
//               </Link>
//               <span className="text-red-500 ml-1">*</span>
//             </Label>
//           </div>
//           <Button type="submit" className="w-full" disabled={isSubmitting}>
//             {isSubmitting ? "Sending..." : "Send Message"}
//           </Button>
//         </form>
//       </CardContent>
//       <CardFooter className="flex flex-col space-y-4">
//         <p className="text-sm text-muted-foreground text-center">
//           If you are looking for a quotation, please fill the request form by clicking the button below.
//         </p>
//         <Button variant="outline" className="w-full" onClick={handleAddRequest}>
//           Request Quotation
//         </Button>
//       </CardFooter>
//     </Card>
//   )
// }














"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card"
import Link from "next/link"

interface ServerResponse {
  data: any
  message: string
  details?: {
    name: string
    email: string
    message: string
    mobile: string
    id?: string // Add ID for the created contact message
    [key: string]: any
  }
}

export default function GetInTouchForm() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [message, setMessage] = useState("")
  const [company, setCompany] = useState("")
  const [mobile, setMobile] = useState("")
  const [mobileError, setMobileError] = useState("")
  const [acceptTerms, setAcceptTerms] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [serverResponse, setServerResponse] = useState<ServerResponse | null>(null)
  const router = useRouter()

  // ✅ Handle mobile number input
  const handleMobileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.slice() // Limit to 10 digits

    if (!/^\d*$/.test(value)) {
      setMobileError("Only numbers are allowed")
    } else {
      setMobileError("")
    }

    setMobile(value)
  }

  // Create notification after successful contact submission
  const createNotification = async (contactId: string, userName: string) => {
    try {
      const notificationResponse = await fetch("https://server.networkpcb.com/rfq/notifications", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
      })

      if (notificationResponse.ok) {
        console.log("Contact notification created successfully")
      } else {
        console.error("Failed to create contact notification")
      }
    } catch (error) {
      console.error("Error creating contact notification:", error)
      // Don't disrupt the user experience if notification creation fails
    }
  }

  // ✅ Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!acceptTerms) {
      alert("Please accept the Terms & Conditions")
      return
    }

    setIsSubmitting(true)

    try {
      const response = await fetch("https://server.networkpcb.com/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, message, mobile, company }),
      })

      if (!response.ok) {
        throw new Error("Network response was not ok")
      }

      const data: ServerResponse = await response.json()
      console.log("Form submitted successfully:", data)
      setServerResponse(data)

      // Create notification for the new contact message
      if (data.details && data.details.id) {
        await createNotification(data.details.id, name)
      } else if (data.data && data.data.id) {
        // Handle alternative response structure if needed
        await createNotification(data.data.id, name)
      }

      // ✅ Reset form fields after successful submission
      setName("")
      setEmail("")
      setMessage("")
      setMobile("")
      setCompany("")
      setAcceptTerms(false)
    } catch (error) {
      console.error("Error submitting form:", error)
      alert("There was an error sending your message. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  // ✅ Navigate to request page
  const handleAddRequest = () => {
    router.push("/request")
  }

  // ✅ Reset the response
  const handleReset = () => {
    setServerResponse(null)
  }

 if (serverResponse) {
  return (
    <Card className="w-full max-w-md mx-auto min-h-[400px] flex flex-col justify-center">
      <div className="flex flex-col items-center text-center px-6 gap-6">
        <div>
          <CardTitle className="text-2xl">Submission Successful</CardTitle>
          <CardDescription className="text-gray-600 mt-2">
             Thank you for contacting us. We&apos;ll get back to you soon.
          </CardDescription>
        </div>
        <Button onClick={handleReset}>Send Another Message</Button>
      </div>
    </Card>
  )
}



  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader>
        <CardTitle>Get in Touch</CardTitle>
        <CardDescription>
          We&apos;d love to hear from you. Send us a message and we&apos;ll respond as soon as possible.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">
              Name<span className="text-red-500 ml-1">*</span>
            </Label>
            <Input id="name" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="company">Company</Label>
            <Input
              id="company"
              placeholder="Your company name"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">
              Email<span className="text-red-500 ml-1">*</span>
            </Label>
            <Input
              id="email"
              type="email"
              placeholder="Your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="mobile">Contact Number</Label>
            <Input
              id="mobile"
              type="tel"
              inputMode="numeric"
              placeholder="Your contact number"
              value={mobile}
              onChange={handleMobileChange}
              // onKeyDown={(e) => {
              //   if (["e", "E", "+", "-"].includes(e.key)) {
              //     e.preventDefault()
              //   }
              // }}
            />
            {/* {mobileError && <p className="text-red-500 text-sm">{mobileError}</p>} */}
          </div>
          <div className="space-y-2">
            <Label htmlFor="message">
              Message<span className="text-red-500 ml-1">*</span>
            </Label>
            <Textarea
              id="message"
              placeholder="Your message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
            />
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox
              id="terms"
              checked={acceptTerms}
              onCheckedChange={(checked) => setAcceptTerms(checked as boolean)}
            />
            <Label htmlFor="terms" className="text-sm">
              I accept the{" "}
              <Link href="/terms-conditions" className="underline">
                Terms & Conditions
              </Link>
              <span className="text-red-500 ml-1">*</span>
            </Label>
          </div>
          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? "Sending..." : "Send Message"}
          </Button>
        </form>
      </CardContent>
      <CardFooter className="flex flex-col space-y-4">
        <p className="text-sm text-center">
          If you are looking for a quotation, please fill the request form by clicking the button below.
        </p>
        <Button className="w-full" onClick={handleAddRequest}>
          Request Quotation
        </Button>
      </CardFooter>
    </Card>
  )
}
