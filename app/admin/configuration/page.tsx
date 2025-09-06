


"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { saveEmailSettings, getEmailSettings } from "./actions"
import { Loader2 } from "lucide-react"
import { useToast } from "@/app/hooks/use-toast"

const emailSettingsSchema = z.object({
  rfqEmail: z
    .string()
    .optional()
    .or(z.string().email({ message: "Please enter a valid email address" })),
  messageEmail: z
    .string()
    .optional()
    .or(z.string().email({ message: "Please enter a valid email address" })),
})

type EmailSettingsFormValues = z.infer<typeof emailSettingsSchema>

export default function ConfigurationSettings() {
  const [isLoading, setIsLoading] = useState(false)
  const [isFetching, setIsFetching] = useState(true)
  const [displayValues, setDisplayValues] = useState<EmailSettingsFormValues | null>(null)
  const { toast } = useToast()

  const form = useForm<EmailSettingsFormValues>({
    resolver: zodResolver(emailSettingsSchema),
    defaultValues: {
      rfqEmail: "",
      messageEmail: "",
    },
  })

  // Fetch existing settings
  useEffect(() => {
    async function fetchSettings() {
      try {
        const settings = await getEmailSettings()
        if (settings) {
          form.reset(settings)
          setDisplayValues(settings) // ✅ Show fetched values
        }
      } catch (error) {
        toast({
          title: "Error",
          description: "Failed to load email settings",
          variant: "destructive",
        })
        console.error("Failed to load settings:", error)
      } finally {
        setIsFetching(false)
      }
    }

    fetchSettings()
  }, [form, toast])

  async function onSubmit(data: EmailSettingsFormValues) {
    setIsLoading(true)
    try {
      await saveEmailSettings(data)
      setDisplayValues(data) // ✅ Show saved values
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

  if (isFetching) {
    return (
      <div className="container mx-auto p-4 flex justify-center items-center h-64">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  return (
    <div className="container mx-auto p-4">
      <div className="flex flex-col items-center max-w-2xl mx-auto mt-20">
        <h1 className="text-2xl font-bold mb-6 text-gray-800 dark:text-gray-100">
          Email Configuration Settings
        </h1>

        <Card className="w-full mb-6">
          <CardContent className="mt-5">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="rfqEmail"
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
                  name="messageEmail"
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
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Saving...
                    </>
                  ) : (
                    "Save Settings"
                  )}
                </Button>
              </form>
            </Form>

            {/* ✅ Display Saved Email Values */}
            {displayValues && (
              <div className="mt-6 text-sm text-gray-700 dark:text-gray-300">
                <p>
                  <strong>Saved RFQ Email:</strong>{" "}
                  {displayValues.rfqEmail || "Not set"}
                </p>
                <p>
                  <strong>Saved Message Email:</strong>{" "}
                  {displayValues.messageEmail || "Not set"}
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}


