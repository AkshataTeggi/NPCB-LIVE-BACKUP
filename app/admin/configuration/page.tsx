"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { useToast } from "@/app/hooks/use-toast"
import { saveEmailSettings } from "./actions"

const emailSettingsSchema = z.object({
  rfqEmailRecipient: z.string().email({ message: "Please enter a valid email address" }),
  quoteEmailRecipient: z.string().email({ message: "Please enter a valid email address" }),
  messageEmailRecipient: z.string().email({ message: "Please enter a valid email address" }),
})

type EmailSettingsFormValues = z.infer<typeof emailSettingsSchema>

// This would be populated from your database in a real application
const defaultValues: Partial<EmailSettingsFormValues> = {
  rfqEmailRecipient: "",
  quoteEmailRecipient: "",
  messageEmailRecipient: "",
}

export default function ConfigurationSettings() {
  const [isLoading, setIsLoading] = useState(false)
  const { toast } = useToast()

  const form = useForm<EmailSettingsFormValues>({
    resolver: zodResolver(emailSettingsSchema),
    defaultValues,
  })

  async function onSubmit(data: EmailSettingsFormValues) {
    setIsLoading(true)
    try {
      await saveEmailSettings(data)
      toast({
        title: "Settings saved",
        description: "Email notification settings have been updated successfully.",
      })
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to save settings. Please try again.",
        variant: "destructive",
      })
      console.error("Failed to save settings:", error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="container mx-auto p-4">
      <div className="flex flex-col items-center max-w-2xl mx-auto">
        <h1 className="text-2xl font-bold mb-6 text-gray-800 dark:text-gray-100">Email Settings</h1>

        <Card className="w-full">
          
          <CardContent className="mt-5">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="rfqEmailRecipient"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>RFQ Email Recipient</FormLabel>
                      <FormControl>
                        <Input placeholder="email@example.com" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="quoteEmailRecipient"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Quote Email Recipient</FormLabel>
                      <FormControl>
                        <Input placeholder="email@example.com" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="messageEmailRecipient"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Message Email Recipient</FormLabel>
                      <FormControl>
                        <Input placeholder="email@example.com" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button type="submit" className="w-full" disabled={isLoading}>
                  {isLoading ? "Saving..." : "Save Settings"}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
