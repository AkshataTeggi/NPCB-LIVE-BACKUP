


"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"
import { FileText } from "lucide-react"

export default function AdminSettings() {
  const router = useRouter()

  return (
    <div className="container mx-auto p-4 h-full flex items-center justify-center">
      <div className="max-w-md w-full">
        <h1 className="text-2xl font-bold mb-6 text-center mt-40">Admin Settings</h1>
        <Card className="w-full">
          <CardHeader>
            <CardTitle className="flex items-center justify-center">
              <FileText className="mr-2 h-6 w-6" />
              Specifications
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="mb-4 text-center">Manage RFQ specifications</p>
            <div className="flex justify-center">
              <Button onClick={() => router.push("/admin/specification")}>Manage Specifications</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

