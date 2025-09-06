"use client"

import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Bell, FileText, MessageSquare, X } from "lucide-react"
import { io } from "socket.io-client"

interface ToastNotification {
  id: string
  type: "RFQ" | "CONTACT" | "SYSTEM" | "MESSAGE"
  message: string
  user: string
  createdAt: string
}

// Create a global event bus for notifications
export const notificationEventBus = {
  listeners: new Set<(data: any) => void>(),
  emit(data: any) {
    this.listeners.forEach((listener) => listener(data))
  },
  subscribe(listener: (data: any) => void) {
    this.listeners.add(listener)
    return () => this.listeners.delete(listener)
  },
}

// Function to trigger a notification programmatically
export function showNotification(notification: ToastNotification) {
  notificationEventBus.emit(notification)
}

export function ToastNotifications() {
  const [notifications, setNotifications] = useState<ToastNotification[]>([])

  useEffect(() => {
    // Connect to WebSocket server
    const socket = io("ws://server.networkpcb.com/ws")

    socket.on("connect", () => {
      console.log("Toast notification system connected to WebSocket server ✅")
    })

    // Listen for new notifications from WebSocket
    socket.on("newNotification", (data) => {
      console.log("New notification received for toast from WebSocket:", data)
      addNotification(data)
    })

    // Subscribe to the event bus for direct notifications
    const unsubscribe = notificationEventBus.subscribe((data) => {
      console.log("New notification received for toast from event bus:", data)
      addNotification(data)
    })

    // Clean up
    return () => {
      console.log("Disconnecting toast notification system")
      socket.disconnect()
      unsubscribe()
    }
  }, [])

  // Function to add a notification and set up auto-removal
  const addNotification = (data: ToastNotification) => {
    // Generate a unique ID if one doesn't exist
    const notificationWithId = {
      ...data,
      id: data.id || `toast-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    }

    setNotifications((prev) => [notificationWithId, ...prev])

    // Auto-remove notification after 5 seconds
    setTimeout(() => {
      setNotifications((prev) => prev.filter((n) => n.id !== notificationWithId.id))
    }, 5000)
  }

  const removeNotification = (id: string) => {
    setNotifications((prev) => prev.filter((notification) => notification.id !== id))
  }

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "RFQ":
        return <FileText className="h-5 w-5 text-blue-500" />
      case "CONTACT":
      case "MESSAGE":
        return <MessageSquare className="h-5 w-5 text-green-500" />
      default:
        return <Bell className="h-5 w-5 text-gray-500" />
    }
  }

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 max-w-md">
      <AnimatePresence>
        {notifications.map((notification) => (
          <motion.div
            key={notification.id}
            initial={{ opacity: 0, y: 50, scale: 0.3 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5, transition: { duration: 0.2 } }}
            className="bg-white rounded-lg shadow-lg border border-gray-200 p-4 flex items-start gap-3"
          >
            <div className="bg-blue-50 p-2 rounded-full">{getNotificationIcon(notification.type)}</div>

            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-start">
                <h4 className="font-medium text-gray-900 truncate">
                  {notification.type === "RFQ"
                    ? "New RFQ"
                    : notification.type === "MESSAGE" || notification.type === "CONTACT"
                      ? "New Message"
                      : "Notification"}
                </h4>
                <button
                  onClick={() => removeNotification(notification.id)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <p className="text-sm text-gray-600 mt-1">{notification.message}</p>
              <p className="text-xs text-gray-500 mt-1">From: {notification.user}</p>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}

