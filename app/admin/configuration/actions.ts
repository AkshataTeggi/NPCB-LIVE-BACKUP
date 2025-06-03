"use server"

import { revalidatePath } from "next/cache"

type EmailSettings = {
  rfqEmailRecipient: string
  quoteEmailRecipient: string
  messageEmailRecipient: string
}

export async function saveEmailSettings(data: EmailSettings) {
  // In a real application, you would save this data to your database
  // For example, using Prisma:
  // await prisma.settings.upsert({
  //   where: { key: 'emailSettings' },
  //   update: { value: data },
  //   create: { key: 'emailSettings', value: data },
  // })

  // Simulate a delay to show loading state
  await new Promise((resolve) => setTimeout(resolve, 1000))

  console.log("Saving email settings:", data)

  // Revalidate the configuration page to reflect the new settings
  revalidatePath("/admin/configuration")

  return { success: true }
}
