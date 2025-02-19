
"use client"

import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { AlertCircle, ArrowLeft } from "lucide-react"

interface ApiResponse {
  statusCode: number
  status: string
  timestamp: string
  version: {
    appVersion: string
    apiVersion: string
  }
  data: {
    id: string
    name: string
    email: string
    message: string
    createdAt: string
    mobile: string
    deletedAt: string | null
    isDeleted: boolean
  }
  error: null | string
}

async function getMessage(id: string): Promise<ApiResponse> {
  console.log(`Fetching message with id: ${id}`)
  const res = await fetch(`https://server.networkpcb.com/contact/message/${id}`)
  if (!res.ok) {
    throw new Error(`Failed to fetch message: ${res.status}`)
  }
  const data = await res.json()
  console.log("API Response:", data)
  return data
}

export default function MessageDetailsPage() {
  const params = useParams()
  const router = useRouter()
  const [messageData, setMessageData] = useState<ApiResponse | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchMessage = async () => {
      if (!params.id || params.id === "[id]") {
        setError("Invalid message ID")
        setLoading(false)
        return
      }

      try {
        console.log("Fetching message...")
        const data = await getMessage(params.id as string)
        console.log("Message data:", data)
        setMessageData(data)
      } catch (error) {
        console.error("Error fetching message:", error)
        setError(error instanceof Error ? error.message : "An unexpected error occurred")
      } finally {
        setLoading(false)
      }
    }

    fetchMessage()
  }, [params.id])

  if (loading) return <div className="flex justify-center items-center h-screen">Loading...</div>
  if (error)
    return (
      <Alert variant="destructive">
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>Error</AlertTitle>
        <AlertDescription>{error}</AlertDescription>
        <p className="mt-2 text-sm">Please try refreshing the page or contact support if the problem persists.</p>
      </Alert>
    )

  if (!messageData) return <div>Message not found</div>

  const { data } = messageData

  return (
    <div className="container mx-auto px-4 py-8">
      <Button variant="outline" onClick={() => router.back()} className="mb-4">
        <ArrowLeft className="mr-2 h-4 w-4" /> Back to Messages
      </Button>
      <Card>
        <CardHeader>
          <CardTitle>Message Details</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h3 className="font-semibold">ID:</h3>
              <p>{data.id}</p>
            </div>
            <div>
              <h3 className="font-semibold">Name:</h3>
              <p>{data.name}</p>
            </div>
            <div>
              <h3 className="font-semibold">Email:</h3>
              <p>{data.email}</p>
            </div>
            <div>
              <h3 className="font-semibold">Mobile:</h3>
              <p>{data.mobile}</p>
            </div>
            <div>
              <h3 className="font-semibold">Created At:</h3>
              <p>{new Date(data.createdAt).toLocaleString()}</p>
            </div>
            <div>
              <h3 className="font-semibold">Is Deleted:</h3>
              <p>{data.isDeleted ? "Yes" : "No"}</p>
            </div>
            {data.deletedAt && (
              <div>
                <h3 className="font-semibold">Deleted At:</h3>
                <p>{new Date(data.deletedAt).toLocaleString()}</p>
              </div>
            )}
          </div>
          <div className="mt-4">
            <h3 className="font-semibold">Message:</h3>
            <p className="whitespace-pre-wrap">{data.message}</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}


