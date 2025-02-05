import { useState } from 'react'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card"
import  Link from 'next/link'
import { useRouter } from 'next/navigation'

export default function Component() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [acceptTerms, setAcceptTerms] = useState(false)
  const router = useRouter()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!acceptTerms) {
      alert('Please accept the Terms & Conditions')
      return
    }
    // Handle form submission logic here
    console.log('Form submitted:', { name, email, message, acceptTerms })
  }

  const handleAddRequest = () => {
    router.push('/request') 
     
  }

  return (
    <Card className="w-full max-w-md mx-auto bg-gradient-to-r from-green-100 to-yellow-50">
      <CardHeader>
        <CardTitle>Get in Touch</CardTitle>
        <CardDescription>We&apos;d love to hear from you. Send us a message and we&apos;ll respond as soon as possible.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Name</Label>
            <Input
              id="name"
              placeholder="Your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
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
              onCheckedChange={(checked:boolean) => setAcceptTerms(checked as boolean)}
            />
            <Label htmlFor="terms" className="text-sm">
              I accept the <Link href="/terms-conditions" className="underline">Terms & Conditions</Link>
            </Label>
          </div>
          <Button type="submit" className="w-full">Send Message</Button>
        </form>
      </CardContent>
      <CardFooter className="flex flex-col space-y-4">
       
        <p className="text-sm text-muted-foreground text-center">
          If you are looking for a quotation, please fill the request form by clicking the button below.
        </p>
        <Button variant="outline" className="w-full bg-gradient-to-r from-green-50 to-yellow-50" onClick={handleAddRequest}>
          Request Quotation
        </Button>
      </CardFooter>
    </Card>
  )
}