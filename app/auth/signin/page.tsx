"use client"
import { UserAuthForm } from "@/components/auth/user-auth-form"
import Link from "next/link"
import Image from "next/image"

export default function LoginPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
      <div className="w-full max-w-md space-y-8 p-8">
        {/* Logo and Title */}
        <div className="flex justify-center items-center transition-all duration-300 py-2">
            <Link href="/admin">
              <Image className="h-16 cursor-pointer" src="/npcb_logo.png" alt="NPCB Logo" width={100} height={100} />
            </Link>
        </div>

        {/* Auth Form */}
        <UserAuthForm />


      </div>

      {/* Copyright Notice */}
      <div className="mt-8 text-center text-sm text-gray-500">&copy; 2025 Network PCB. All rights reserved.</div>
    </div>
  )
}

