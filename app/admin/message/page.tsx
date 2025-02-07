import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

interface Message {
  id: string
  name: string
  email: string
  message: string
  createdAt: string
}

async function getMessages(): Promise<Message[]> {
  const res = await fetch("https://server.networkpcb.com/contact/messages", {
    cache: "no-store",
  })

  if (!res.ok) {
    throw new Error("Failed to fetch messages")
  }

  const data = await res.json()

  // Check if the response is an array
  if (Array.isArray(data)) {
    return data
  }

  // If it's not an array, check if it's an object with a messages property
  if (data && typeof data === "object" && Array.isArray(data.messages)) {
    return data.messages
  }

  // If we can't find an array of messages, log the response and return an empty array
  console.log("Unexpected API response format:", data)
  return []
}

export default async function AdminMessagesPage() {
  const messages = await getMessages()

  if (messages.length === 0) {
    return (
      <div className="container mx-auto py-10">
        <h1 className="text-3xl font-bold mb-6">Admin Messages</h1>
        <p>No messages found.</p>
      </div>
    )
  }

  return (
    <div className="container mx-auto py-10">
      <h1 className="text-3xl font-bold mb-6">Admin Messages</h1>
      <div className="grid gap-6">
        {messages.map((message) => (
          <Card key={message.id}>
            <CardHeader>
              <CardTitle>{message.name}</CardTitle>
              <CardDescription>{message.email}</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-500 mb-2">Sent on: {new Date(message.createdAt).toLocaleString()}</p>
              <p>{message.message}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}

