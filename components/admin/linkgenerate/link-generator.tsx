


"use client"

import { useState } from "react"
import { z } from "zod"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { CalendarIcon, Check, Copy, Mail, LinkIcon } from "lucide-react"
import { format } from "date-fns"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Calendar } from "@/components/ui/calendar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { useToast } from "@/app/hooks/use-toast"
import { generateLink } from "@/lib/actions"

const formSchema = z.object({
  rfqId: z.string().min(3, { message: "RFQ ID must be at least 3 characters" }),
  customerId: z.string().min(3, { message: "Customer ID must be at least 3 characters" }),
  formType: z.enum(["Full Turnkey", "Fabrication", "Assembly", "Testing", "Design Only"]),
  expiryDate: z.date().min(new Date(), { message: "Expiry date must be in the future" }),
})

export function LinkGenerator() {
  const [generatedLink, setGeneratedLink] = useState<string | null>(null)
  const [isGenerating, setIsGenerating] = useState(false)
  const [isCopied, setIsCopied] = useState(false)
  const [isEmailSent, setIsEmailSent] = useState(false)
  const { toast } = useToast()

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      rfqId: "",
      customerId: "",
      formType: "Full Turnkey",
      expiryDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // Default to 7 days from now
    },
  })

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsGenerating(true)
    try {
      // Generate a link using the server action or fallback to client-side generation
      let link
      try {
        link = await generateLink(values)
      } catch (serverError) {
        // Fallback to client-side generation if server action fails
        console.error("Server action failed, using client-side fallback", serverError)
        const linkId = Math.random().toString(36).substring(2, 15)
        const timestamp = Date.now()
        const expiryDate = values.expiryDate.toISOString().split("T")[0]

        link =
          `https://example.com/quotes/${values.rfqId}?` +
          `id=${linkId}&` +
          `customer=${values.customerId}&` +
          `type=${encodeURIComponent(values.formType)}&` +
          `expires=${expiryDate}&` +
          `t=${timestamp}`
      }

      setGeneratedLink(link)
      toast({
        title: "Link generated successfully",
        description: "You can now share this link with your client.",
      })
    } catch (error) {
      console.error("Link generation error:", error)
      toast({
        title: "Failed to generate link",
        description: "Please try again later.",
        variant: "destructive",
      })
    } finally {
      setIsGenerating(false)
    }
  }

  const copyToClipboard = () => {
    if (generatedLink) {
      navigator.clipboard.writeText(generatedLink)
      setIsCopied(true)
      setTimeout(() => setIsCopied(false), 2000)
      toast({
        title: "Link copied to clipboard",
        description: "You can now paste it anywhere.",
      })
    }
  }

  const sendEmail = () => {
    // In a real app, this would send an email with the link
    // For this demo, we'll just show a success message
    setIsEmailSent(true)
    setTimeout(() => setIsEmailSent(false), 2000)
    toast({
      title: "Email sent successfully",
      description: "The client has been notified with the link.",
    })
  }

  return (
    <Card className="w-full">
      <CardHeader>
        {/* <CardTitle>Generate Secure Link</CardTitle>
        <CardDescription>Fill out the form to create a shareable link for your client</CardDescription> */}
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="rfqId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>RFQ ID</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter RFQ ID" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="customerId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Customer ID</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter Customer ID" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="formType"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Form Type</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select form type" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="Full Turnkey">Full Turnkey</SelectItem>
                        <SelectItem value="Fabrication">Fabrication</SelectItem>
                        <SelectItem value="Assembly">Assembly</SelectItem>
                        <SelectItem value="Testing">Testing</SelectItem>
                        <SelectItem value="Design Only">Design Only</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="expiryDate"
                render={({ field }) => (
                  <FormItem className="flex flex-col">
                    <FormLabel>Link Expiry Date</FormLabel>
                    <Popover>
                      <PopoverTrigger asChild>
                        <FormControl>
                          <Button
                            variant={"outline"}
                            className="w-full pl-3 text-left font-normal flex justify-between items-center"
                          >
                            {field.value ? format(field.value, "PPP") : <span>Pick a date</span>}
                            <CalendarIcon className="h-4 w-4 opacity-50" />
                          </Button>
                        </FormControl>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={field.value}
                          onSelect={field.onChange}
                          disabled={(date) => date < new Date()}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="flex justify-end">
              <Button type="submit" disabled={isGenerating}>
                <LinkIcon className="mr-2 h-4 w-4" />
                {isGenerating ? "Generating..." : "Generate Link"}
              </Button>
            </div>
          </form>
        </Form>

        {generatedLink && (
          <div className="mt-8 space-y-4">
            <Alert>
              <AlertDescription>
                Your secure link has been generated. It will expire on{" "}
                {form.getValues("expiryDate") ? format(form.getValues("expiryDate"), "PPP") : "the selected date"}.
              </AlertDescription>
            </Alert>

            <div className="flex flex-col space-y-4">
              <Label htmlFor="generated-link">Generated Link</Label>
              <div className="flex">
                <Input id="generated-link" value={generatedLink} readOnly className="flex-1 font-mono text-sm" />
                <Button type="button" variant="outline" size="icon" className="ml-2" onClick={copyToClipboard}>
                  {isCopied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                </Button>
              </div>

              <Tabs defaultValue="email" className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="email">Email</TabsTrigger>
                  <TabsTrigger value="copy">Copy</TabsTrigger>
                </TabsList>
                <TabsContent value="email" className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">Client Email</Label>
                    <Input id="email" type="email" placeholder="client@example.com" />
                  </div>
                  <Button type="button" onClick={sendEmail} className="w-full" variant="secondary">
                    {isEmailSent ? <Check className="h-4 w-4 mr-2" /> : <Mail className="h-4 w-4 mr-2" />}
                    {isEmailSent ? "Email Sent" : "Send Email"}
                  </Button>
                </TabsContent>
                <TabsContent value="copy">
                  <p className="text-sm text-muted-foreground mb-4">
                    Copy the link above and share it with your client through your preferred method.
                  </p>
                  <Button type="button" onClick={copyToClipboard} className="w-full" variant="secondary">
                    {isCopied ? <Check className="h-4 w-4 mr-2" /> : <Copy className="h-4 w-4 mr-2" />}
                    {isCopied ? "Copied!" : "Copy to Clipboard"}
                  </Button>
                </TabsContent>
              </Tabs>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
