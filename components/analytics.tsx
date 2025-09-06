
// app/components/Analytics.tsx
"use client"

import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"

export default function Analytics() {
  const pathname = usePathname()
  const [searchParams, setSearchParams] = useState("")

  useEffect(() => {
    // ✅ Get query string safely in the browser
    if (typeof window !== "undefined") {
      setSearchParams(window.location.search) 
    }
  }, [pathname])

  useEffect(() => {
    if (!pathname) return

    const url = pathname + searchParams
    window.gtag?.("config", "G-88ZM5FZ9QM", {
      page_path: url,
    })
  }, [pathname, searchParams])

  return null
}
