

// "use client"

// import { useState } from "react"
// import { Button } from "@/components/ui/button"
// import { Input } from "@/components/ui/input"
// import { Textarea } from "@/components/ui/textarea"
// import { Label } from "@/components/ui/label"
// import { Checkbox } from "@/components/ui/checkbox"
// import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card"
// import Link from "next/link"
// import { useRouter } from "next/navigation"

// interface ServerResponse {
//   message: string
//   details?: {
//     name: string
//     email: string
//     message: string
//     [key: string]: any
//   }
// }

// export default function Component() {
//   const [name, setName] = useState("")
//   const [email, setEmail] = useState("")
//   const [message, setMessage] = useState("")
//   const [acceptTerms, setAcceptTerms] = useState(false)
//   const [isSubmitting, setIsSubmitting] = useState(false)
//   const [serverResponse, setServerResponse] = useState<ServerResponse | null>(null)
//   const router = useRouter()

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
//         body: JSON.stringify({ name, email, message }),
//       })

//       if (!response.ok) {
//         throw new Error("Network response was not ok")
//       }

//       const data: ServerResponse = await response.json()
//       console.log("Form submitted successfully:", data)
//       setServerResponse(data)

//       // Reset form fields
//       setName("")
//       setEmail("")
//       setMessage("")
//       setAcceptTerms(false)
//     } catch (error) {
//       console.error("Error submitting form:", error)
//       alert("There was an error sending your message. Please try again.")
//     } finally {
//       setIsSubmitting(false)
//     }
//   }

//   const handleAddRequest = () => {
//     router.push("/request")
//   }

//   const handleReset = () => {
//     setServerResponse(null)
//   }

//   if (serverResponse) {
//     return (
//       <Card className="w-full max-w-md mx-auto">
//         <CardHeader>
//           <CardTitle>Submission Successful</CardTitle>
//           <CardDescription>Thank you for contacting us. We'll get back to you soon.</CardDescription>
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
//         {/* <CardDescription>
//           We&apos;d love to hear from you. Send us a message and we&apos;ll respond as soon as possible.
//         </CardDescription> */}


//         <CardDescription>
//           `We&apos;d love to hear from you. Send us a message and we&apos;ll respond as soon as possible.`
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




















"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card"
import Link from "next/link"
import { useRouter } from "next/navigation"

interface ServerResponse {
  message: string
  details?: {
    name: string
    email: string
    message: string
    mobile:string
    [key: string]: any
  }
}

export default function GetInTouchForm() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [message, setMessage] = useState("")
  const [mobile, setMobile] = useState("")
  const [acceptTerms, setAcceptTerms] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [serverResponse, setServerResponse] = useState<ServerResponse | null>(null)
  const router = useRouter()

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
        body: JSON.stringify({ name, email, message }),
      })

      if (!response.ok) {
        throw new Error("Network response was not ok")
      }

      const data: ServerResponse = await response.json()
      console.log("Form submitted successfully:", data)
      setServerResponse(data)

      // Reset form fields
      setName("")
      setEmail("")
      setMessage("")
      setMobile("")
      setAcceptTerms(false)
    } catch (error) {
      console.error("Error submitting form:", error)
      alert("There was an error sending your message. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleAddRequest = () => {
    router.push("/request")
  }

  const handleReset = () => {
    setServerResponse(null)
  }

  if (serverResponse) {
    return (
      <Card className="w-full max-w-md mx-auto">
        <CardHeader>
          <CardTitle>Submission Successful</CardTitle>
          <CardDescription>Thank you for contacting us. We&apos;ll get back to you soon.</CardDescription>
        </CardHeader>
        <CardFooter>
          <Button onClick={handleReset} className="w-full">
            Send Another Message
          </Button>
        </CardFooter>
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
            <Label htmlFor="name">Name</Label>
            <Input id="name" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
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
            <Label htmlFor="email">Mobile</Label>
            <Input
              id="mobile"
              placeholder="Your Mobile no"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="message">Message</Label>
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
            </Label>
          </div>
          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? "Sending..." : "Send Message"}
          </Button>
        </form>
      </CardContent>
      <CardFooter className="flex flex-col space-y-4">
        <p className="text-sm text-muted-foreground text-center">
          If you are looking for a quotation, please fill the request form by clicking the button below.
        </p>
        <Button variant="outline" className="w-full" onClick={handleAddRequest}>
          Request Quotation
        </Button>
      </CardFooter>
    </Card>
  )
}

