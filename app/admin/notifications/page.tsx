

"use client"

import type React from "react"

import { useState, useEffect, useCallback } from "react"
import { useRouter } from "next/navigation"
import { format, formatDistanceToNow } from "date-fns"
import { io } from "socket.io-client"
import { Bell, CheckCheck, Filter, RefreshCw, Search, Eye, CheckCircle, AlertCircle, MessageSquare, FileText, MoreVertical, Trash2, Archive } from 'lucide-react'

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { toast } from "@/components/ui/toast"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

interface Notification {
  id: string
  type: "RFQ" | "CONTACT" | "SYSTEM"
  rfqId?: string
  contactId?: string
  user: string
  message: string
  isRead: boolean
  createdAt: string
  customerId?: string | null
  rfqCount?: number
  messageCount?: number
}

export default function NotificationsPage() {
  const router = useRouter()
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [filteredNotifications, setFilteredNotifications] = useState<Notification[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")
  const [typeFilter, setTypeFilter] = useState<string>("ALL")
  const [statusFilter, setStatusFilter] = useState<string>("ALL")
  const [selectedNotifications, setSelectedNotifications] = useState<string[]>([])
  const [selectAll, setSelectAll] = useState(false)

  // Fetch notifications when component mounts and set up WebSocket connection
  useEffect(() => {
    fetchNotifications()

    // Connect to WebSocket server
    const socket = io("ws://server.networkpcb.com/ws")

    socket.on("connect", () => {
      console.log("Connected to WebSocket server ✅")
    })

    // Listen for new notifications
    socket.on("newNotification", (data) => {
      console.log("New Notification received:", data)
      // Add the new notification to the state
      setNotifications((prev) => [data, ...prev])
    })

    // Listen for notification updates (e.g., when marked as read by another client)
    socket.on("notificationUpdate", (updatedNotification) => {
      console.log("Notification updated:", updatedNotification)
      setNotifications((prev) =>
        prev.map((notification) => (notification.id === updatedNotification.id ? updatedNotification : notification)),
      )
    })

    // Clean up the socket connection when the component unmounts
    return () => {
      console.log("Disconnecting from WebSocket server")
      socket.disconnect()
    }
  }, [])

  // Wrap applyFilters in useCallback to stabilize its reference
  const applyFilters = useCallback(() => {
    let filtered = [...notifications]

    // Apply type filter
    if (typeFilter !== "ALL") {
      filtered = filtered.filter((notification) => notification.type === typeFilter)
    }

    // Apply status filter
    if (statusFilter === "READ") {
      filtered = filtered.filter((notification) => notification.isRead)
    } else if (statusFilter === "UNREAD") {
      filtered = filtered.filter((notification) => !notification.isRead)
    }

    // Apply search filter
    if (searchQuery.trim() !== "") {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(
        (notification) =>
          notification.message.toLowerCase().includes(query) ||
          notification.user.toLowerCase().includes(query) ||
          (notification.rfqId && notification.rfqId.toLowerCase().includes(query)),
      )
    }

    setFilteredNotifications(filtered)
  }, [notifications, searchQuery, typeFilter, statusFilter])

  // Apply filters when notifications, search query, or filters change
  useEffect(() => {
    applyFilters()
  }, [applyFilters])

  const fetchNotifications = async () => {
    setIsLoading(true)
    try {
      // Get the customer ID from localStorage or context if needed
      const customerId = localStorage.getItem("customerId") || "default-customer-id"

      const response = await fetch(`https://server.networkpcb.com/rfq/notifications`)

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`)
      }

      const data = await response.json()
      console.log("Fetched notifications:", data)

      if (data && data.data) {
        // Sort notifications by date (newest first)
        const sortedNotifications = Array.isArray(data.data)
          ? data.data.sort(
              (a: Notification, b: Notification) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
            )
          : []

        setNotifications(sortedNotifications)
        setFilteredNotifications(sortedNotifications)
      } else {
        setNotifications([])
        setFilteredNotifications([])
      }
    } catch (error) {
      console.error("Failed to fetch notifications:", error)
      toast.error("Failed to load notifications. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  const markAsRead = async (notificationId: string) => {
    try {
      const response = await fetch(`https://server.networkpcb.com/rfq/notifications/${notificationId}/read`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
      })

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`)
      }

      // Update local state
      setNotifications((prev) =>
        prev.map((notification) =>
          notification.id === notificationId ? { ...notification, isRead: true } : notification,
        ),
      )

      toast.success("Notification marked as read")
    } catch (error) {
      console.error("Failed to mark notification as read:", error)
      toast.error("Failed to update notification status")
    }
  }

  const markAllAsRead = async () => {
    try {
      const response = await fetch(`https://server.networkpcb.com/rfq/notifications/mark-all-read`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
      })

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`)
      }

      // Update local state
      setNotifications((prev) => prev.map((notification) => ({ ...notification, isRead: true })))

      toast.success("All notifications marked as read")
    } catch (error) {
      console.error("Failed to mark all notifications as read:", error)
      toast.error("Failed to update notification status")
    }
  }

  const markSelectedAsRead = async () => {
    if (selectedNotifications.length === 0) {
      toast.error("No notifications selected")
      return
    }

    try {
      // In a real application, you might want to batch these requests
      // or have a specific endpoint for marking multiple notifications
      const promises = selectedNotifications.map((id) =>
        fetch(`https://server.networkpcb.com/rfq/notifications/${id}/read`, {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
        }),
      )

      await Promise.all(promises)

      // Update local state
      setNotifications((prev) =>
        prev.map((notification) =>
          selectedNotifications.includes(notification.id) ? { ...notification, isRead: true } : notification,
        ),
      )

      setSelectedNotifications([])
      setSelectAll(false)
      toast.success(`${selectedNotifications.length} notifications marked as read`)
    } catch (error) {
      console.error("Failed to mark selected notifications as read:", error)
      toast.error("Failed to update notification status")
    }
  }

  const markAllFilteredAsRead = async () => {
    if (filteredNotifications.length === 0) {
      toast.error("No notifications match the current filters")
      return
    }

    try {
      // Get IDs of all filtered notifications that are unread
      const unreadFilteredIds = filteredNotifications
        .filter((notification) => !notification.isRead)
        .map((notification) => notification.id)

      if (unreadFilteredIds.length === 0) {
        toast.info("All filtered notifications are already read")
        return
      }

      // In a real application, you might want to batch these requests
      const promises = unreadFilteredIds.map((id) =>
        fetch(`https://server.networkpcb.com/rfq/notifications/${id}/read`, {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
        }),
      )

      await Promise.all(promises)

      // Update local state
      setNotifications((prev) =>
        prev.map((notification) =>
          unreadFilteredIds.includes(notification.id) ? { ...notification, isRead: true } : notification,
        ),
      )

      toast.success(`${unreadFilteredIds.length} filtered notifications marked as read`)
    } catch (error) {
      console.error("Failed to mark filtered notifications as read:", error)
      toast.error("Failed to update notification status")
    }
  }

  const handleSelectAll = (checked: boolean) => {
    setSelectAll(checked)
    if (checked) {
      setSelectedNotifications(filteredNotifications.map((n) => n.id))
    } else {
      setSelectedNotifications([])
    }
  }

  const handleSelectNotification = (id: string, checked: boolean) => {
    if (checked) {
      setSelectedNotifications((prev) => [...prev, id])
    } else {
      setSelectedNotifications((prev) => prev.filter((notificationId) => notificationId !== id))
    }
  }

  const viewNotificationDetails = (notification: Notification) => {
    // Mark as read
    if (!notification.isRead) {
      markAsRead(notification.id)
    }

    // Navigate to the appropriate page based on notification type
    if (notification.type === "RFQ" && notification.rfqId) {
      router.push(`/admin/rfq/${notification.rfqId}`)
    } else if (notification.type === "CONTACT" && notification.contactId) {
      router.push(`/admin/message/${notification.contactId}`)
    }
  }

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "RFQ":
        return <FileText className="h-4 w-4 text-blue-500" />
      case "CONTACT":
        return <MessageSquare className="h-4 w-4 text-green-500" />
      case "SYSTEM":
        return <AlertCircle className="h-4 w-4 text-orange-500" />
      default:
        return <Bell className="h-4 w-4 text-gray-500" />
    }
  }

  const getNotificationTypeBadge = (type: string) => {
    switch (type) {
      case "RFQ":
        return (
          <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
            RFQ
          </Badge>
        )
      case "CONTACT":
        return (
          <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
            Message
          </Badge>
        )
      case "SYSTEM":
        return (
          <Badge variant="outline" className="bg-orange-50 text-orange-700 border-orange-200">
            System
          </Badge>
        )
      default:
        return <Badge variant="outline">Unknown</Badge>
    }
  }

  // Calculate counts for the tabs
  const allCount = notifications.length
  const rfqCount = notifications.filter((n) => n.type === "RFQ").length
  const messageCount = notifications.filter((n) => n.type === "CONTACT").length
  const systemCount = notifications.filter((n) => n.type === "SYSTEM").length

  const unreadCount = notifications.filter((n) => !n.isRead).length
  const unreadRfqCount = notifications.filter((n) => n.type === "RFQ" && !n.isRead).length
  const unreadMessageCount = notifications.filter((n) => n.type === "CONTACT" && !n.isRead).length
  const unreadSystemCount = notifications.filter((n) => n.type === "SYSTEM" && !n.isRead).length

  // Count unread filtered notifications
  const unreadFilteredCount = filteredNotifications.filter((n) => !n.isRead).length

  return (
    <div className="container mx-auto py-8">
      <Card>
        <CardHeader className="pb-3">
          <div className="flex justify-between items-center">
            <div>
              <CardTitle className="text-2xl font-bold">Notifications</CardTitle>
              <CardDescription>View and manage all system notifications</CardDescription>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={fetchNotifications} disabled={isLoading}>
                <RefreshCw className={`h-4 w-4 mr-2 ${isLoading ? "animate-spin" : ""}`} />
                Refresh
              </Button>

              {/* Actions Dropdown Menu */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm">
                    <MoreVertical className="h-4 w-4 mr-2" />
                    Actions
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuLabel>Notification Actions</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    onClick={markAllAsRead}
                    disabled={unreadCount === 0}
                    className={unreadCount === 0 ? "text-gray-400 cursor-not-allowed" : ""}
                  >
                    <CheckCheck className="h-4 w-4 mr-2" />
                    Mark All as Read {unreadCount > 0 && `(${unreadCount})`}
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={markAllFilteredAsRead}
                    disabled={unreadFilteredCount === 0}
                    className={unreadFilteredCount === 0 ? "text-gray-400 cursor-not-allowed" : ""}
                  >
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Mark Filtered as Read {unreadFilteredCount > 0 && `(${unreadFilteredCount})`}
                  </DropdownMenuItem>
                  {selectedNotifications.length > 0 && (
                    <DropdownMenuItem onClick={markSelectedAsRead}>
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Mark Selected as Read ({selectedNotifications.length})
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuSeparator />
                  <DropdownMenuItem disabled className="text-gray-400 cursor-not-allowed">
                    <Archive className="h-4 w-4 mr-2" />
                    Archive All Notifications
                  </DropdownMenuItem>
                  <DropdownMenuItem disabled className="text-gray-400 cursor-not-allowed">
                    <Trash2 className="h-4 w-4 mr-2" />
                    Delete All Read Notifications
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              <Button variant="outline" size="sm" onClick={markAllAsRead} disabled={unreadCount === 0}>
                <CheckCheck className="h-4 w-4 mr-2" />
                Mark All as Read
              </Button>
              {selectedNotifications.length > 0 && (
                <Button variant="default" size="sm" onClick={markSelectedAsRead}>
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Mark Selected ({selectedNotifications.length})
                </Button>
              )}
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="all" className="w-full">
            <div className="flex justify-between items-center mb-4">
              <TabsList>
                <TabsTrigger value="all" className="relative">
                  All
                  {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                      {unreadCount}
                    </span>
                  )}
                </TabsTrigger>
                <TabsTrigger value="rfq" className="relative">
                  RFQ
                  {unreadRfqCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                      {unreadRfqCount}
                    </span>
                  )}
                </TabsTrigger>
                <TabsTrigger value="messages" className="relative">
                  Messages
                  {unreadMessageCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                      {unreadMessageCount}
                    </span>
                  )}
                </TabsTrigger>
                <TabsTrigger value="system" className="relative">
                  System
                  {unreadSystemCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                      {unreadSystemCount}
                    </span>
                  )}
                </TabsTrigger>
              </TabsList>
              {unreadCount > 0 && (
                <div className="mt-4 mb-2 flex justify-center">
                  <Button onClick={markAllAsRead} className="w-full max-w-md">
                    <CheckCheck className="h-4 w-4 mr-2" />
                    Mark All Notifications as Read ({unreadCount})
                  </Button>
                </div>
              )}

              <div className="flex gap-2">
                <div className="relative w-64">
                  <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search notifications..."
                    className="pl-8"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-[130px]">
                    <Filter className="h-4 w-4 mr-2" />
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ALL">All Status</SelectItem>
                    <SelectItem value="READ">Read</SelectItem>
                    <SelectItem value="UNREAD">Unread</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <TabsContent value="all">
              <NotificationsTable
                notifications={filteredNotifications}
                isLoading={isLoading}
                selectAll={selectAll}
                selectedNotifications={selectedNotifications}
                onSelectAll={handleSelectAll}
                onSelectNotification={handleSelectNotification}
                onViewDetails={viewNotificationDetails}
                getNotificationIcon={getNotificationIcon}
                getNotificationTypeBadge={getNotificationTypeBadge}
              />
            </TabsContent>

            <TabsContent value="rfq">
              <NotificationsTable
                notifications={filteredNotifications.filter((n) => n.type === "RFQ")}
                isLoading={isLoading}
                selectAll={selectAll}
                selectedNotifications={selectedNotifications}
                onSelectAll={handleSelectAll}
                onSelectNotification={handleSelectNotification}
                onViewDetails={viewNotificationDetails}
                getNotificationIcon={getNotificationIcon}
                getNotificationTypeBadge={getNotificationTypeBadge}
              />
            </TabsContent>

            <TabsContent value="messages">
              <NotificationsTable
                notifications={filteredNotifications.filter((n) => n.type === "CONTACT")}
                isLoading={isLoading}
                selectAll={selectAll}
                selectedNotifications={selectedNotifications}
                onSelectAll={handleSelectAll}
                onSelectNotification={handleSelectNotification}
                onViewDetails={viewNotificationDetails}
                getNotificationIcon={getNotificationIcon}
                getNotificationTypeBadge={getNotificationTypeBadge}
              />
            </TabsContent>

            <TabsContent value="system">
              <NotificationsTable
                notifications={filteredNotifications.filter((n) => n.type === "SYSTEM")}
                isLoading={isLoading}
                selectAll={selectAll}
                selectedNotifications={selectedNotifications}
                onSelectAll={handleSelectAll}
                onSelectNotification={handleSelectNotification}
                onViewDetails={viewNotificationDetails}
                getNotificationIcon={getNotificationIcon}
                getNotificationTypeBadge={getNotificationTypeBadge}
              />
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}

interface NotificationsTableProps {
  notifications: Notification[]
  isLoading: boolean
  selectAll: boolean
  selectedNotifications: string[]
  onSelectAll: (checked: boolean) => void
  onSelectNotification: (id: string, checked: boolean) => void
  onViewDetails: (notification: Notification) => void
  getNotificationIcon: (type: string) => React.ReactNode
  getNotificationTypeBadge: (type: string) => React.ReactNode
}

function NotificationsTable({
  notifications,
  isLoading,
  selectAll,
  selectedNotifications,
  onSelectAll,
  onSelectNotification,
  onViewDetails,
  getNotificationIcon,
  getNotificationTypeBadge,
}: NotificationsTableProps) {
  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-12">
        <RefreshCw className="h-8 w-8 animate-spin text-primary" />
        <span className="ml-2 text-lg">Loading notifications...</span>
      </div>
    )
  }

  if (notifications.length === 0) {
    return (
      <div className="text-center py-12 border rounded-md bg-gray-50">
        <Bell className="h-12 w-12 mx-auto text-gray-400" />
        <h3 className="mt-4 text-lg font-medium">No notifications found</h3>
        <p className="mt-1 text-sm text-gray-500">There are no notifications matching your current filters.</p>
      </div>
    )
  }

  return (
    <div className="border rounded-md overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[50px]">
              <Checkbox checked={selectAll} onCheckedChange={(checked) => onSelectAll(checked as boolean)} />
            </TableHead>
            <TableHead className="w-[100px]">Type</TableHead>
            <TableHead>Message</TableHead>
            <TableHead className="w-[150px]">From</TableHead>
            <TableHead className="w-[180px]">Date</TableHead>
            <TableHead className="w-[100px]">Status</TableHead>
            <TableHead className="w-[80px]">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {notifications.map((notification) => (
            <TableRow
              key={notification.id}
              className={`${!notification.isRead ? "bg-blue-50" : ""} cursor-pointer hover:bg-gray-50`}
              onClick={() => onViewDetails(notification)}
            >
              <TableCell onClick={(e) => e.stopPropagation()}>
                <Checkbox
                  checked={selectedNotifications.includes(notification.id)}
                  onCheckedChange={(checked) => onSelectNotification(notification.id, checked as boolean)}
                />
              </TableCell>
              <TableCell>
                <div className="flex items-center">{getNotificationTypeBadge(notification.type)}</div>
              </TableCell>
              <TableCell>
                <div className="flex items-center">
                  {getNotificationIcon(notification.type)}
                  <span className={`ml-2 ${!notification.isRead ? "font-medium" : ""}`}>{notification.message}</span>
                </div>
                {notification.rfqId && <div className="text-xs text-gray-500 mt-1">RFQ ID: {notification.rfqId}</div>}
              </TableCell>
              <TableCell>{notification.user}</TableCell>
              <TableCell>
                <div className="text-sm">{format(new Date(notification.createdAt), "MMM dd, yyyy")}</div>
                <div className="text-xs text-gray-500">
                  {formatDistanceToNow(new Date(notification.createdAt), { addSuffix: true })}
                </div>
              </TableCell>
              <TableCell>
                {notification.isRead ? (
                  <Badge variant="outline" className="bg-gray-100 text-gray-800">
                    Read
                  </Badge>
                ) : (
                  <Badge variant="outline" className="bg-blue-100 text-blue-800">
                    Unread
                  </Badge>
                )}
              </TableCell>
              <TableCell>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation()
                    onViewDetails(notification)
                  }}
                >
                  <Eye className="h-4 w-4" />
                  <span className="sr-only">View</span>
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}