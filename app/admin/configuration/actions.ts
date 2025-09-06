"use server"

import { BASE_URL } from "@/lib/constants"
import { revalidatePath } from "next/cache"

type EmailSettings = {
  rfqEmail: string
  quoteEmail: string
  messageEmail: string
}


export async function getEmailSettings(): Promise<EmailSettings | null> {
  try {
    const response = await fetch(`${BASE_URL}/email/recipients`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
      cache: "no-store",
    })

    if (!response.ok) {
      throw new Error(`Failed to fetch email settings: ${response.statusText}`)
    }

    const result = await response.json()

    // ✅ Return only the 'data' field
    return {
      rfqEmail: result.data?.rfqEmail ?? "",
      quoteEmail: result.data?.quoteEmail ?? "",
      messageEmail: result.data?.messageEmail ?? "",
    }
  } catch (error) {
    console.error("Error fetching email settings:", error)
    return null
  }
}


export async function saveEmailSettings(data: EmailSettings) {
  try {
    const response = await fetch(`${BASE_URL}/email/recipients`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    })

    if (!response.ok) {
      throw new Error(`Failed to save email settings: ${response.statusText}`)
    }

    // Revalidate the configuration page to reflect the new settings
    revalidatePath("/admin/configuration")

    return await response.json()
  } catch (error) {
    console.error("Error saving email settings:", error)
    throw error
  }
}

export async function sendTestEmail(to: string) {
  try {
    const response = await fetch(`${BASE_URL}/email/send`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        to,
        subject: "Test Email from Admin Dashboard",
        template: "test-email", // Assuming you have a test-email template
        data: {
          message: "This is a test email from your admin dashboard.",
          timestamp: new Date().toISOString(),
        },
      }),
    })

    if (!response.ok) {
      throw new Error(`Failed to send test email: ${response.statusText}`)
    }

    return await response.json()
  } catch (error) {
    console.error("Error sending test email:", error)
    throw error
  }
}
