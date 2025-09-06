"use server"

import { cookies } from "next/headers"
import { z } from "zod"
import { redirect } from "next/navigation"

// In a real application, you would use a database to store users
// This is just a simple example for demonstration purposes
const ADMIN_USERS = [
  { username: "admin", password: "password123" },
  { username: "user", password: "user123" },
]

// Schema for login validation
const loginSchema = z.object({
  username: z.string(),
  password: z.string(),
})

// Login action
export async function loginAdmin(data: z.infer<typeof loginSchema>) {
  // Validate the data
  const validatedData = loginSchema.parse(data)

  // Check if the user exists and password matches
  const user = ADMIN_USERS.find(
    (user) => user.username === validatedData.username && user.password === validatedData.password,
  )

  if (!user) {
    return { success: false, error: "Invalid username or password" }
  }

  // Create a session (in a real app, you would use a more secure method)
  const session = {
    username: user.username,
    isLoggedIn: true,
    createdAt: new Date().toISOString(),
  }

  try {
    // Clear any existing session first
    (await
          // Clear any existing session first
          cookies()).delete("session")

    // Store the session in a cookie with explicit settings
    ;(await
          // Store the session in a cookie with explicit settings
          cookies()).set({
      name: "session",
      value: JSON.stringify(session),
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 60 * 24, // 1 day
      path: "/",
      sameSite: "lax",
    })

    return { success: true }
  } catch (error) {
    console.error("Error setting cookie:", error)
    return { success: false, error: "Failed to create session" }
  }
}

// Direct login and redirect (for server components)
export async function loginAndRedirect(data: z.infer<typeof loginSchema>) {
  const result = await loginAdmin(data)

  if (result.success) {
    redirect("/admin/dashboard")
  }

  return result
}

// Logout action
export async function logoutAdmin() {
  (await cookies()).delete("session")
  return { success: true }
}

// Get the current session
export async function getSession() {
  const sessionCookie = (await cookies()).get("session")

  if (!sessionCookie) {
    return null
  }

  try {
    return JSON.parse(sessionCookie.value)
  } catch (error) {
    console.error("Error parsing session:", error)
    return null
  }
}
