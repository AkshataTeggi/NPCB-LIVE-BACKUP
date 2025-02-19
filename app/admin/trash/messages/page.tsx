"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Checkbox } from "@/components/ui/checkbox"
import { toast } from "@/components/ui/toast"
import { Loader2, Trash2, RefreshCw } from "lucide-react"
import { Pagination } from "@/components/ui/pagination"

interface DeletedMessage {
  id: string
  subject: string
  sender: string
  deletedAt: string
}

export default function AdminMessageTrash() {
  const [messages, setMessages] = useState<DeletedMessage[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedMessages, setSelectedMessages] = useState<string[]>([])
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [totalMessages, setTotalMessages] = useState(0)
  const router = useRouter()

  const fetchDeletedMessages = async (page = 1, limit = 10) => {
    setLoading(true)
    try {
      const response = await fetch(`/api/contact/message/trash?page=${page}&limit=${limit}`)
      if (!response.ok) {
        throw new Error("Failed to fetch deleted messages")
      }
      const data = await response.json()
      setMessages(data.data)
      setTotalMessages(data.total)
      setTotalPages(Math.ceil(data.total / limit))
      setCurrentPage(page)
    } catch (error) {
      console.error("Error fetching deleted messages:", error)
      toast.error("Failed to load deleted messages")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchDeletedMessages()
  }, []) // Updated useEffect dependency array

  const handleSelectMessage = (messageId: string) => {
    setSelectedMessages((prev) =>
      prev.includes(messageId) ? prev.filter((id) => id !== messageId) : [...prev, messageId],
    )
  }

  const handleSelectAll = () => {
    setSelectedMessages(selectedMessages.length === messages.length ? [] : messages.map((message) => message.id))
  }

  const handleRestore = async () => {
    try {
      for (const id of selectedMessages) {
        await fetch(`/api/contact/${id}/restore`, {
          method: "PATCH",
        })
      }
      toast.success("Messages restored successfully")
      fetchDeletedMessages(currentPage)
      setSelectedMessages([])
    } catch (error) {
      console.error("Error restoring messages:", error)
      toast.error("Failed to restore messages")
    }
  }

  const handleDelete = async () => {
    try {
      for (const id of selectedMessages) {
        await fetch(`/api/contact/${id}`, {
          method: "DELETE",
        })
      }
      toast.success("Messages permanently deleted")
      fetchDeletedMessages(currentPage)
      setSelectedMessages([])
    } catch (error) {
      console.error("Error deleting messages:", error)
      toast.error("Failed to delete messages")
    }
  }

  return (
    <div className="container mx-auto p-4 min-h-screen bg-gray-50 dark:bg-gray-900">
      <Card className="w-full">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-2xl font-bold">Deleted Messages</CardTitle>
          <Button onClick={() => router.push("/admin")} variant="outline">
            Back to Dashboard
          </Button>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="flex justify-center items-center h-64">
              <Loader2 className="h-8 w-8 animate-spin" />
            </div>
          ) : (
            <>
              <div className="mb-4 flex justify-between items-center">
                <div className="space-x-2">
                  <Button
                    onClick={handleRestore}
                    disabled={selectedMessages.length === 0}
                    className="bg-green-600 hover:bg-green-700 text-white"
                  >
                    <RefreshCw className="mr-2 h-4 w-4" /> Restore Selected
                  </Button>
                  <Button
                    onClick={handleDelete}
                    disabled={selectedMessages.length === 0}
                    className="bg-red-600 hover:bg-red-700 text-white"
                  >
                    <Trash2 className="mr-2 h-4 w-4" /> Delete Permanently
                  </Button>
                </div>
                <Button onClick={() => fetchDeletedMessages(currentPage)} variant="outline">
                  Refresh
                </Button>
              </div>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[50px]">
                      <Checkbox
                        checked={selectedMessages.length === messages.length}
                        onCheckedChange={handleSelectAll}
                      />
                    </TableHead>
                    <TableHead>Subject</TableHead>
                    <TableHead>Sender</TableHead>
                    <TableHead>Deleted At</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {messages.map((message) => (
                    <TableRow key={message.id}>
                      <TableCell>
                        <Checkbox
                          checked={selectedMessages.includes(message.id)}
                          onCheckedChange={() => handleSelectMessage(message.id)}
                        />
                      </TableCell>
                      <TableCell>{message.subject}</TableCell>
                      <TableCell>{message.sender}</TableCell>
                      <TableCell>{new Date(message.deletedAt).toLocaleString()}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              <div className="mt-4 flex justify-center">
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={(page) => fetchDeletedMessages(page)}
                />
              </div>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

