

"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Inbox, FileText } from 'lucide-react'

export default function AdminTrashPage() {
  const router = useRouter()

  const trashCards = [

    {
      title: "Trash RFQs",
      icon: FileText,
      description: "View and manage deleted RFQs",
      route: "/admin/trash/rfqs",
    },
    {
      title: "Trash Messages",
      icon: Inbox,
      description: "View and manage deleted messages",
      route: "/admin/trash/messages",
    },
  ]

  return (
    <div className="container mx-auto p-4 min-h-screen ">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-xl md:text-3xl font-bold text-gray-800 dark:text-gray-100">Admin Trash</h1>
        <Button onClick={() => router.push("/admin")} variant="outline">
          Back to Dashboard
        </Button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {trashCards.map((card, index) => (
          <Card
            key={index}
            className="w-full hover:shadow-lg transition-shadow duration-300 bg-white dark:bg-gray-800 cursor-pointer"
            onClick={() => router.push(card.route)}
          >
            <CardHeader>
              <CardTitle className="flex items-center text-xl text-gray-700 dark:text-gray-300">
                <card.icon className="mr-2 h-6 w-6" />
                {card.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 dark:text-gray-400">{card.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
