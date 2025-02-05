"use client"

import { Zap } from "lucide-react"
import { UserAuthForm } from "@/components/auth/user-auth-form"

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="w-full max-w-md space-y-8 p-8">
        {/* Logo and Title */}
         

        {/* Auth Form */}
        <UserAuthForm />

        {/* Footer */}
        <p className="mt-8 text-center text-sm text-gray-500">
          By signing in, you agree to our{" "}
          <a href="#" className="font-medium text-primary hover:text-primary/80">
            Terms of Service
          </a>
        </p>
      </div>
    </div>
  )
}

