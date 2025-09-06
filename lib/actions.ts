// "use server"

// import { z } from "zod"
// import { randomBytes } from "crypto"
// import { getSession } from "@/lib/auth-actions"

// // In-memory database for demonstration purposes
// // In a real application, this would be a database
// const linksDatabase: Record<string, any> = {}

// // Generate a secure random link ID
// function generateSecureId(): string {
//   return randomBytes(16).toString("hex")
// }

// // Schema for link generation
// const linkSchema = z.object({
//   rfqId: z.string(),
//   customerId: z.string(),
//   formType: z.enum(["Full Turnkey", "Fabrication", "Assembly", "Testing", "Design Only"]),
//   expiryDate: z.date(),
// })

// // Server action to generate a link
// export async function generateLink(data: z.infer<typeof linkSchema>): Promise<string> {
//   // Get the current session
//   const session = await getSession()

//   if (!session) {
//     throw new Error("You must be logged in to generate links")
//   }

//   // Validate the data
//   const validatedData = linkSchema.parse(data)

//   // Generate a secure ID for the link
//   const linkId = generateSecureId()

//   // Store the link data with the ID
//   linksDatabase[linkId] = {
//     ...validatedData,
//     createdAt: new Date().toISOString(),
//     createdBy: session.username,
//     visits: 0,
//   }

//   // Return the full URL
//   // In a real application, this would be the actual domain
//   return `${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}/link/${linkId}`
// }

// // Server action to verify a link
// export async function verifyLink(linkId: string) {
//   // Check if the link exists
//   if (!linksDatabase[linkId]) {
//     throw new Error("This link does not exist or has been removed.")
//   }

//   const linkData = linksDatabase[linkId]

//   // Check if the link has expired
//   if (new Date() > new Date(linkData.expiryDate)) {
//     throw new Error("This link has expired.")
//   }

//   // Increment the visit count
//   linksDatabase[linkId].visits = (linksDatabase[linkId].visits || 0) + 1

//   // Return the link data
//   return linkData
// }

// // Server action to get all links for the current user
// export async function getAllLinks() {
//   const session = await getSession()

//   if (!session) {
//     throw new Error("You must be logged in to view links")
//   }

//   // Filter links by the current user
//   return Object.entries(linksDatabase)
//     .filter(([_, data]: [string, any]) => data.createdBy === session.username)
//     .map(([id, data]: [string, any]) => ({
//       id,
//       ...data,
//       url: `${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}/link/${id}`,
//     }))
// }

// // Server action to delete a link
// export async function deleteLink(linkId: string) {
//   const session = await getSession()

//   if (!session) {
//     throw new Error("You must be logged in to delete links")
//   }

//   // Check if the link exists
//   if (!linksDatabase[linkId]) {
//     throw new Error("This link does not exist.")
//   }

//   // Check if the user owns this link
//   if (linksDatabase[linkId].createdBy !== session.username) {
//     throw new Error("You do not have permission to delete this link.")
//   }

//   // Delete the link
//   delete linksDatabase[linkId]

//   return { success: true }
// }









"use server"

import { z } from "zod"
import { randomBytes } from "crypto"

// Schema for link generation
const linkSchema = z.object({
  rfqId: z.string(),
  customerId: z.string(),
  formType: z.enum(["Full Turnkey", "Fabrication", "Assembly", "Testing", "Design Only"]),
  expiryDate: z.date(),
})

// Generate a secure random link ID
function generateSecureId(): string {
  return randomBytes(8).toString("hex")
}

// Server action to generate a link
export async function generateLink(data: z.infer<typeof linkSchema>): Promise<string> {
  // Validate the data
  const validatedData = linkSchema.parse(data)

  // Generate a secure ID for the link
  const linkId = generateSecureId()

  // Create a timestamp for uniqueness
  const timestamp = Date.now()

  // Format the expiry date
  const expiryDate = validatedData.expiryDate.toISOString().split("T")[0]

  // Create a dummy URL with query parameters containing the form data
  const dummyUrl =
    `https://example.com/quotes/${validatedData.rfqId}?` +
    `id=${linkId}&` +
    `customer=${validatedData.customerId}&` +
    `type=${encodeURIComponent(validatedData.formType)}&` +
    `expires=${expiryDate}&` +
    `t=${timestamp}`

  // Return the dummy URL
  return dummyUrl
}

// Verify a link (just for demonstration)
export async function verifyLink(linkId: string) {
  // This is a dummy function that would normally check a database
  return {
    id: linkId,
    rfqId: "SAMPLE-RFQ",
    customerId: "CUST-123",
    formType: "Full Turnkey",
    createdAt: new Date().toISOString(),
    expiryDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    isValid: true,
  }
}
