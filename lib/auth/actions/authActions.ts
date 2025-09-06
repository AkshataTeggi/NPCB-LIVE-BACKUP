"use server"

import { authService } from "../services/authService"

export async function login(username: string, password: string) {
  try {
   
    return null
  } catch (error) {
    console.error("Login error:", error)
    throw error
  }
}

export async function logout() {
  try {
    return null
  } catch (error) {
    console.error("Logout error:", error)
    throw error
  }
}

