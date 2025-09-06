// "use client"

// import { useState } from "react"
// import { Profile } from "./profile"
// import { Button } from "@/components/ui/button"
// import Link from "next/link"
// import { Menu, X } from "lucide-react"
// import Image from "next/image"

// export function Header() {
//   const [isMenuOpen, setIsMenuOpen] = useState(false)

//   return (
//     <header className="bg-green-50 border-b shadow-2xl shadow-green-100 py-2">
//       <div className="container mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex items-center justify-between h-16">
//           <div className="flex flex-1 items-center">
//             <div className="flex-grow flex items-center transition-all duration-300 py-2">
//               <Link href="/admin">

//                 <Image
//                   src="/npcb_logo.png"
//                   alt="NPCB Logo"
//                   width={210} height={64}
//                   className="  cursor-pointer"
//                 />

//               </Link>
//             </div>

//             <nav className="hidden md:block ml-10">
//               <div className="flex items-baseline space-x-4">
//                 <Button variant="ghost" asChild>
//                   <Link href="/admin/rfq">RFQ</Link>
//                 </Button>
//                 <Button variant="ghost" asChild>
//                   <Link href="/admin/message">Messages</Link>
//                 </Button>
//                 {/* <Button variant="ghost" className="w-full justify-start" asChild>
//                   <Link href="/admin/specification">Specifications</Link>
//                 </Button> */}
//                 <Button variant="ghost" className="w-full justify-start" asChild>
//                   <Link href="/admin/customer">Customers</Link>
//                 </Button>
//                 {/* <Button variant="ghost" className="w-full justify-start" asChild>
//                   <Link href="/admin/archive">Archive RFQ</Link>
//                 </Button> */}
//                 <Button variant="ghost" className="w-full justify-start" asChild>
//                   <Link href="/admin/trash">Trash</Link>
//                 </Button>


//                 <Button variant="ghost" className="w-full justify-start" asChild>
//                   <Link href="/admin/settings">Settings</Link>
//                 </Button>

//               </div>
//             </nav>
//           </div>
//           <div className="flex items-center py-8">
//             <Profile />
//             <div className="md:hidden ml-4">
//               <Button variant="ghost" size="icon" onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Toggle menu">
//                 {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
//               </Button>
//             </div>
//           </div>
//         </div>

//         {/* Mobile menu */}
//         {isMenuOpen && (
//           <div className="md:hidden">
//             <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
//               <Button variant="ghost" asChild>
//                 <Link href="/admin/rfq">RFQ</Link>
//               </Button>
//               <Button variant="ghost" className="w-full justify-start" asChild>
//               <Link href="/admin/message">Messages</Link>
//               </Button>
//               {/* <Button variant="ghost" className="w-full justify-start" asChild>
//                 <Link href="/admin/specification">Specifications</Link>
//               </Button> */}
//               <Button variant="ghost" className="w-full justify-start" asChild>
//                 <Link href="/admin/customer">Customers</Link>
//               </Button>
//               {/* <Button variant="ghost" className="w-full justify-start" asChild>
//                 <Link href="/admin/archive">Archive RFQ</Link>
//               </Button> */}
//               <Button variant="ghost" className="w-full justify-start" asChild>
//                 <Link href="/admin/trash">Trash</Link>
//               </Button>


//               <Button variant="ghost" className="w-full justify-start" asChild>
//                 <Link href="/admin/settings">Settings</Link>
//               </Button>
//             </div>
//           </div>
//         )}
//       </div>
//     </header>
//   )
// }










// "use client"

// import { useState, useEffect, type ReactNode } from "react"
// import { Profile } from "./profile"
// import { Button } from "@/components/ui/button"
// import Link from "next/link"
// import { Bell, CheckCheck, Menu, X } from "lucide-react"
// import Image from "next/image"
// import { io } from "socket.io-client"
// import {
//   DropdownMenu,
//   DropdownMenuContent,
//   DropdownMenuItem,
//   DropdownMenuLabel,
//   DropdownMenuSeparator,
//   DropdownMenuTrigger,
// } from "@/components/ui/dropdown-menu"
// import { ScrollArea } from "@/components/ui/scroll-area"
// import { formatDistanceToNow } from "date-fns"
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

// // Update the Notification interface to match the server response
// interface Notification {
//   date: ReactNode
//   time: ReactNode
//   id: string
//   message: string
//   createdAt: string
//   isRead: boolean
//   type: "RFQ" | "MESSAGE"
//   rfqId?: string
//   contactId?: string
//   link?: string
//   user: string
// }

// export function Header() {
//   const [isMenuOpen, setIsMenuOpen] = useState(false)
//   const [notifications, setNotifications] = useState<Notification[]>([])
//   const [loading, setLoading] = useState(false)

//   // Calculate total unread count
//   const totalUnreadCount = notifications.filter((n) => !n.isRead).length

//   // Filter notifications by type
//   const rfqNotifications = notifications.filter((n) => n.type === "RFQ")
//   const contactNotifications = notifications.filter((n) => n.type === "MESSAGE")
//   const unreadRfqCount = rfqNotifications.filter((n) => !n.isRead).length
//   const unreadContactCount = contactNotifications.filter((n) => !n.isRead).length

//   // Initialize Socket.IO connection and set up event listeners
//   useEffect(() => {
//     // Initial fetch to get existing notifications
//     fetchNotifications()

//     // Connect to WebSocket server
//     const socket = io("ws://server.networkpcb.com/ws")

//     socket.on("connect", () => {
//       console.log("Connected to WebSocket server ")
//     })

//     // Listen for new notifications
//     socket.on("newNotification", (data) => {
//       console.log("New Notification received:", data)
//       // Add the new notification to the state
//       setNotifications((prev) => [data, ...prev])
//     })

//     // Listen for notification updates (e.g., when marked as read by another client)
//     socket.on("notificationUpdate", (updatedNotification) => {
//       console.log("Notification updated:", updatedNotification)
//       setNotifications((prev) =>
//         prev.map((notification) => (notification.id === updatedNotification.id ? updatedNotification : notification)),
//       )
//     })

//     // Clean up the socket connection when the component unmounts
//     return () => {
//       console.log("Disconnecting from WebSocket server")
//       socket.disconnect()
//     }
//   }, [])

//   // Update the fetchNotifications function to use the correct API endpoint
//   const fetchNotifications = async () => {
//     setLoading(true)
//     try {
//       // Get the customer ID from localStorage or context
//       const customerId = localStorage.getItem("customerId") || "default-customer-id"

//       const response = await fetch(`https://server.networkpcb.com/notifications`)

//       if (response.ok) {
//         const data = await response.json()
//         console.log("Fetched notifications:", data)

//         // Sort notifications by date (newest first)
//         const sortedNotifications = Array.isArray(data.data)
//           ? data.data.sort(
//               (a: { createdAt: string | number | Date }, b: { createdAt: string | number | Date }) =>
//                 new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
//             )
//           : []

//         setNotifications(sortedNotifications)
//       }
//     } catch (error) {
//       console.error("Failed to fetch notifications:", error)
//     } finally {
//       setLoading(false)
//     }
//   }

//   // Update the markAsRead function to use the correct API endpoint
//   const markAsRead = async (notificationId: string) => {
//     try {
//       const response = await fetch(`https://server.networkpcb.com/notifications/${notificationId}/read`, {
//         method: "PATCH",
//         headers: {
//           "Content-Type": "application/json",
//         },
//       })

//       if (response.ok) {
//         // Update local state to mark this notification as read
//         setNotifications((prev) =>
//           prev.map((notification) =>
//             notification.id === notificationId ? { ...notification, isRead: true } : notification,
//           ),
//         )
//       }
//     } catch (error) {
//       console.error("Failed to mark notification as read:", error)
//     }
//   }

//   // Update the markAllAsRead function to use the correct API endpoint
//   const markAllAsRead = async () => {
//     try {
//       const response = await fetch(`https://server.networkpcb.com/notifications/read/all`, {
//         method: "PATCH",
//         headers: {
//           "Content-Type": "application/json",
//         },
//       })

//       if (response.ok) {
//         // Update local state to mark all notifications as read
//         setNotifications((prev) => prev.map((notification) => ({ ...notification, isRead: true })))
//       }
//     } catch (error) {
//       console.error("Failed to mark all notifications as read:", error)
//     }
//   }

//   return (
//     <header className="bg-green-50 border-b shadow-2xl shadow-green-100 py-2">
//       <div className="container mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex items-center justify-between h-16">
//           <div className="flex flex-1 items-center">
//             <div className="flex-grow flex items-center transition-all duration-300 py-2">
//               <Link href="/admin">
//                 <Image src="/npcb_logo.png" alt="NPCB Logo" width={210} height={64} className="cursor-pointer" />
//               </Link>
//             </div>

//             <nav className="hidden md:block ml-10">
//               <div className="flex items-baseline space-x-4">
//                 <Button variant="ghost" asChild>
//                   <Link href="/admin/rfq">RFQ</Link>
//                 </Button>
//                 <Button variant="ghost" asChild>
//                   <Link href="/admin/message">Messages</Link>
//                 </Button>
//                 <Button variant="ghost" className="w-full justify-start" asChild>
//                   <Link href="/admin/customer">Customers</Link>
//                 </Button>
//                 <Button variant="ghost" className="w-full justify-start" asChild>
//                   <Link href="/admin/trash">Trash</Link>
//                 </Button>
//                 <Button variant="ghost" className="w-full justify-start" asChild>
//                   <Link href="/admin/settings">Settings</Link>
//                 </Button>
//               </div>
//             </nav>
//           </div>
//           <div className="flex items-center py-8 gap-4">
//             {/* Unified Notification Icon */}
//             <DropdownMenu>
//               <DropdownMenuTrigger asChild>
//                 <Button variant="ghost" size="icon" className="relative" aria-label="Notifications">
//                   <Bell className="h-5 w-5" />
//                   {totalUnreadCount > 0 && (
//                     <span className="absolute top-0 right-0 h-4 w-4 rounded-full bg-red-500 text-[10px] font-medium text-white flex items-center justify-center">
//                       {totalUnreadCount > 99 ? "99+" : totalUnreadCount}
//                     </span>
//                   )}
//                 </Button>
//               </DropdownMenuTrigger>
//               <DropdownMenuContent className="w-80" align="end">
//                 <div className="flex justify-between items-center px-2 py-1.5">
//                   <DropdownMenuLabel className="p-0">Notifications</DropdownMenuLabel>
//                   {totalUnreadCount > 0 && (
//                     <Button variant="ghost" size="sm" className="h-8 text-xs" onClick={markAllAsRead}>
//                       Mark all as read
//                     </Button>
//                   )}
//                 </div>
//                 <DropdownMenuSeparator />

//                 <Tabs defaultValue="all" className="w-full">
//                   <TabsList className="grid grid-cols-3 mb-2">
//                     <TabsTrigger value="all">
//                       All
//                       {totalUnreadCount > 0 && (
//                         <span className="ml-1 text-xs bg-red-500 text-white rounded-full px-1.5 py-0.5">
//                           {totalUnreadCount}
//                         </span>
//                       )}
//                     </TabsTrigger>
//                     <TabsTrigger value="rfq">
//                       RFQ
//                       {unreadRfqCount > 0 && (
//                         <span className="ml-1 text-xs bg-red-500 text-white rounded-full px-1.5 py-0.5">
//                           {unreadRfqCount}
//                         </span>
//                       )}
//                     </TabsTrigger>
//                     <TabsTrigger value="messages">
//                       Messages
//                       {unreadContactCount > 0 && (
//                         <span className="ml-1 text-xs bg-red-500 text-white rounded-full px-1.5 py-0.5">
//                           {unreadContactCount}
//                         </span>
//                       )}
//                     </TabsTrigger>
//                   </TabsList>

//                   <TabsContent value="all">
//                     <ScrollArea className="h-[300px]">
//                       {loading ? (
//                         <div className="p-4 text-center text-muted-foreground">Loading notifications...</div>
//                       ) : notifications.length > 0 ? (
//                         notifications.map((notification) => (
//                           <NotificationItem
//                             key={notification.id}
//                             notification={notification}
//                             onMarkAsRead={markAsRead}
//                           />
//                         ))
//                       ) : (
//                         <div className="p-4 text-center text-muted-foreground">No notifications</div>
//                       )}
//                     </ScrollArea>
//                   </TabsContent>

//                   <TabsContent value="rfq">
//                     <ScrollArea className="h-[300px]">
//                       {loading ? (
//                         <div className="p-4 text-center text-muted-foreground">Loading notifications...</div>
//                       ) : rfqNotifications.length > 0 ? (
//                         rfqNotifications.map((notification) => (
//                           <NotificationItem
//                             key={notification.id}
//                             notification={notification}
//                             onMarkAsRead={markAsRead}
//                           />
//                         ))
//                       ) : (
//                         <div className="p-4 text-center text-muted-foreground">No RFQ notifications</div>
//                       )}
//                     </ScrollArea>
//                   </TabsContent>

//                   <TabsContent value="messages">
//                     <ScrollArea className="h-[300px]">
//                       {loading ? (
//                         <div className="p-4 text-center text-muted-foreground">Loading notifications...</div>
//                       ) : contactNotifications.length > 0 ? (
//                         contactNotifications.map((notification) => (
//                           <NotificationItem
//                             key={notification.id}
//                             notification={notification}
//                             onMarkAsRead={markAsRead}
//                           />
//                         ))
//                       ) : (
//                         <div className="p-4 text-center text-muted-foreground">No message notifications</div>
//                       )}
//                     </ScrollArea>
//                   </TabsContent>
//                 </Tabs>
//               </DropdownMenuContent>
//             </DropdownMenu>

//             <Profile />
//             <div className="md:hidden ml-4">
//               <Button variant="ghost" size="icon" onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Toggle menu">
//                 {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
//               </Button>
//             </div>
//           </div>
//         </div>

//         {/* Mobile menu */}
//         {isMenuOpen && (
//           <div className="md:hidden">
//             <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
//               <Button variant="ghost" asChild>
//                 <Link href="/admin/rfq">RFQ</Link>
//               </Button>
//               <Button variant="ghost" className="w-full justify-start" asChild>
//                 <Link href="/admin/message">Messages</Link>
//               </Button>
//               <Button variant="ghost" className="w-full justify-start" asChild>
//                 <Link href="/admin/customer">Customers</Link>
//               </Button>
//               <Button variant="ghost" className="w-full justify-start" asChild>
//                 <Link href="/admin/trash">Trash</Link>
//               </Button>
//               <Button variant="ghost" className="w-full justify-start" asChild>
//                 <Link href="/admin/settings">Settings</Link>
//               </Button>
//             </div>
//           </div>
//         )}
//       </div>
//     </header>
//   )
// }

// // Update the NotificationItem component to handle the updated notification structure
// function NotificationItem({
//   notification,
//   onMarkAsRead,
// }: {
//   notification: Notification
//   onMarkAsRead: (id: string) => void
// }) {
//   return (
//     <DropdownMenuItem
//       className={`p-3 cursor-pointer ${notification.isRead ? "opacity-60" : ""}`}
//       onClick={() => {
//         onMarkAsRead(notification.id)
//         if (notification.type === "RFQ" && notification.rfqId) {
//           window.location.href = `/admin/rfq/${notification.rfqId}`
//         } else if (notification.type === "MESSAGE" && notification.contactId) {
//           window.location.href = `/admin/message/${notification.contactId}`
//         } else if (notification.link) {
//           window.location.href = notification.link
//         }
//       }}
//     >
//       <div className="flex flex-col w-full">
//         <div className="flex justify-between items-start">
//           <div className="flex items-start gap-2">
//             <div className="mt-0.5">
//               {notification.type === "RFQ" ? (
//                 <span className="text-xs bg-blue-100 text-blue-800 rounded px-1.5 py-0.5">RFQ</span>
//               ) : notification.type === "MESSAGE" ? (
//                 <span className="text-xs bg-green-100 text-green-800 rounded px-1.5 py-0.5">Message</span>
//               ) : null}
//             </div>
//             <span className="font-medium">{notification.message}</span>
//           </div>
//           {notification.isRead ? (
//             <CheckCheck className="h-4 w-4 text-green-500 ml-2 flex-shrink-0" />
//           ) : (
//             <div className="h-2 w-2 rounded-full bg-red-500 ml-2 flex-shrink-0" />
//           )}
//         </div>
//         <div className="flex justify-between text-xs text-muted-foreground mt-1">
//           <span>{formatDistanceToNow(new Date(notification.createdAt), { addSuffix: true })}</span>
//           <span>
//             {notification.date}, {notification.time}
//           </span>
//         </div>
//       </div>
//     </DropdownMenuItem>
//   )
// }












"use client"

import { useState, useEffect, ReactNode } from "react"
import { Profile } from "./profile"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Bell, CheckCheck, Menu, X } from "lucide-react"
import Image from "next/image"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuFooter,
} from "@/components/ui/dropdown-menu"
import { ScrollArea } from "@/components/ui/scroll-area"
import { formatDistanceToNow } from "date-fns"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

// Update the Notification interface to match the server response
interface Notification {
  date: ReactNode
  time: ReactNode

  id: string
  message: string
  createdAt: string
  isRead: boolean
  type: "RFQ" | "MESSAGE"
  rfqId?: string
  contactId?: string
  link?: string
  user: string
}

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [loading, setLoading] = useState(false)

  // Calculate total unread count
  const totalUnreadCount = notifications.filter((n) => !n.isRead).length

  // Filter notifications by type
  const rfqNotifications = notifications.filter((n) => n.type === "RFQ")
  const contactNotifications = notifications.filter((n) => n.type === "MESSAGE")
  const unreadRfqCount = rfqNotifications.filter((n) => !n.isRead).length
  const unreadContactCount = contactNotifications.filter((n) => !n.isRead).length

  // Fetch notifications when component mounts
  useEffect(() => {
    fetchNotifications()

    // Optional: Set up polling to refresh notifications periodically
    const intervalId = setInterval(fetchNotifications, 60000) // every minute

    return () => clearInterval(intervalId) // Clean up on unmount
  }, [])

  // Update the fetchNotifications function to use the correct API endpoint
  const fetchNotifications = async () => {
    setLoading(true)
    try {
      // Get the customer ID from localStorage or context
      const customerId = localStorage.getItem("customerId") || "default-customer-id"

      const response = await fetch(`https://server.networkpcb.com/notifications`)

      if (response.ok) {
        const data = await response.json()
        console.log("Fetched notifications:", data)

        // Sort notifications by date (newest first)
        const sortedNotifications = Array.isArray(data.data)
          ? data.data.sort((a: { createdAt: string | number | Date }, b: { createdAt: string | number | Date }) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
          : []

        setNotifications(sortedNotifications)
      }
    } catch (error) {
      console.error("Failed to fetch notifications:", error)
    } finally {
      setLoading(false)
    }
  }

  // Update the markAsRead function to use the correct API endpoint
  const markAsRead = async (notificationId: string) => {
    try {
      const response = await fetch(`https://server.networkpcb.com/notifications/${notificationId}/read`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
      })

      if (response.ok) {
        // Update local state to mark this notification as read
        setNotifications((prev) =>
          prev.map((notification) =>
            notification.id === notificationId ? { ...notification, isRead: true } : notification,
          ),
        )
      }
    } catch (error) {
      console.error("Failed to mark notification as read:", error)
    }
  }

  // Update the markAllAsRead function to use the correct API endpoint
  const markAllAsRead = async () => {
    try {
      const response = await fetch(`https://server.networkpcb.com/notifications/read/all`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
      })

      if (response.ok) {
        // Update local state to mark all notifications as read
        setNotifications((prev) => prev.map((notification) => ({ ...notification, isRead: true })))
      }
    } catch (error) {
      console.error("Failed to mark all notifications as read:", error)
    }
  }

  return (
    <header className="bg-green-50 border-b shadow-2xl shadow-green-100 py-2">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex flex-1 items-center">
            <div className="flex-grow flex items-center transition-all duration-300 py-2">
              <Link href="/admin">
                <Image src="/npcb_logo.png" alt="NPCB Logo" width={210} height={64} className="cursor-pointer" />
              </Link>
            </div>

            <nav className="hidden md:block ml-10">
              <div className="flex items-baseline space-x-4">
                <Button variant="ghost" asChild>
                  <Link href="/admin/rfq">RFQ</Link>
                </Button>
                <Button variant="ghost" asChild>
                  <Link href="/admin/message">Messages</Link>
                </Button>
                <Button variant="ghost" className="w-full justify-start" asChild>
                  <Link href="/admin/customer">Customers</Link>
                </Button>
                <Button variant="ghost" className="w-full justify-start" asChild>
                  <Link href="/admin/trash">Trash</Link>
                </Button>
                <Button variant="ghost" className="w-full justify-start" asChild>
                  <Link href="/admin/settings">Settings</Link>
                </Button>
              </div>
            </nav>
          </div>
          <div className="flex items-center py-8 gap-4">
            {/* Unified Notification Icon */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="relative" aria-label="Notifications">
                  <Bell className="h-5 w-5" />
                  {totalUnreadCount > 0 && (
                    <span className="absolute top-0 right-0 h-4 w-4 rounded-full bg-red-500 text-[10px] font-medium text-white flex items-center justify-center">
                      {totalUnreadCount > 99 ? "99+" : totalUnreadCount}
                    </span>
                  )}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-80" align="end">
                <div className="flex justify-between items-center px-2 py-1.5">
                  <DropdownMenuLabel className="p-0">Notifications</DropdownMenuLabel>
                  {totalUnreadCount > 0 && (
                    <Button variant="ghost" size="sm" className="h-8 text-xs" onClick={markAllAsRead}>
                      Mark all as read
                    </Button>
                  )}
                </div>
                <DropdownMenuSeparator />

                <Tabs defaultValue="all" className="w-full">
                  <TabsList className="grid grid-cols-3 mb-2">
                    <TabsTrigger value="all">
                      All
                      {totalUnreadCount > 0 && (
                        <span className="ml-1 text-xs bg-red-500 text-white rounded-full px-1.5 py-0.5">
                          {totalUnreadCount}
                        </span>
                      )}
                    </TabsTrigger>
                    <TabsTrigger value="rfq">
                      RFQ
                      {unreadRfqCount > 0 && (
                        <span className="ml-1 text-xs bg-red-500 text-white rounded-full px-1.5 py-0.5">
                          {unreadRfqCount}
                        </span>
                      )}
                    </TabsTrigger>
                    <TabsTrigger value="messages">
                      Messages
                      {unreadContactCount > 0 && (
                        <span className="ml-1 text-xs bg-red-500 text-white rounded-full px-1.5 py-0.5">
                          {unreadContactCount}
                        </span>
                      )}
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="all">
                    <ScrollArea className="h-[300px]">
                      {loading ? (
                        <div className="p-4 text-center text-muted-foreground">Loading notifications...</div>
                      ) : notifications.length > 0 ? (
                        notifications.map((notification) => (
                          <NotificationItem
                            key={notification.id}
                            notification={notification}
                            onMarkAsRead={markAsRead}
                          />
                        ))
                      ) : (
                        <div className="p-4 text-center text-muted-foreground">No notifications</div>
                      )}
                    </ScrollArea>
                  </TabsContent>

                  <TabsContent value="rfq">
                    <ScrollArea className="h-[300px]">
                      {loading ? (
                        <div className="p-4 text-center text-muted-foreground">Loading notifications...</div>
                      ) : rfqNotifications.length > 0 ? (
                        rfqNotifications.map((notification) => (
                          <NotificationItem
                            key={notification.id}
                            notification={notification}
                            onMarkAsRead={markAsRead}
                          />
                        ))
                      ) : (
                        <div className="p-4 text-center text-muted-foreground">No RFQ notifications</div>
                      )}
                    </ScrollArea>
                  </TabsContent>

                  <TabsContent value="messages">
                    <ScrollArea className="h-[300px]">
                      {loading ? (
                        <div className="p-4 text-center text-muted-foreground">Loading notifications...</div>
                      ) : contactNotifications.length > 0 ? (
                        contactNotifications.map((notification) => (
                          <NotificationItem
                            key={notification.id}
                            notification={notification}
                            onMarkAsRead={markAsRead}
                          />
                        ))
                      ) : (
                        <div className="p-4 text-center text-muted-foreground">No message notifications</div>
                      )}
                    </ScrollArea>
                  </TabsContent>
                </Tabs>

              </DropdownMenuContent>
            </DropdownMenu>

            <Profile />
            <div className="md:hidden ml-4">
              <Button variant="ghost" size="icon" onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Toggle menu">
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              <Button variant="ghost" asChild>
                <Link href="/admin/rfq">RFQ</Link>
              </Button>
              <Button variant="ghost" className="w-full justify-start" asChild>
                <Link href="/admin/message">Messages</Link>
              </Button>
              <Button variant="ghost" className="w-full justify-start" asChild>
                <Link href="/admin/customer">Customers</Link>
              </Button>
              <Button variant="ghost" className="w-full justify-start" asChild>
                <Link href="/admin/trash">Trash</Link>
              </Button>
              <Button variant="ghost" className="w-full justify-start" asChild>
                <Link href="/admin/settings">Settings</Link>
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}

// Update the NotificationItem component to handle the updated notification structure
function NotificationItem({
  notification,
  onMarkAsRead,
}: {
  notification: Notification
  onMarkAsRead: (id: string) => void
}) {
  return (
    <DropdownMenuItem
      className={`p-3 cursor-pointer ${notification.isRead ? "opacity-60" : ""}`}
      onClick={() => {
        onMarkAsRead(notification.id)
        if (notification.type === "RFQ" && notification.rfqId) {
          window.location.href = `/admin/rfq/${notification.rfqId}`
        } else if (notification.type === "MESSAGE" && notification.contactId) {
          window.location.href = `/admin/message/${notification.contactId}`
        } else if (notification.link) {
          window.location.href = notification.link
        }
      }}
    >
      <div className="flex flex-col w-full">
        <div className="flex justify-between items-start">
          <div className="flex items-start gap-2">
            <div className="mt-0.5">
              {notification.type === "RFQ" ? (
                <span className="text-xs bg-blue-100 text-blue-800 rounded px-1.5 py-0.5">RFQ</span>
              ) : notification.type === "MESSAGE" ? (
                <span className="text-xs bg-green-100 text-green-800 rounded px-1.5 py-0.5">Message</span>
              ) : null
              }
            </div>
            <span className="font-medium">{notification.message}</span>
          </div>
          {notification.isRead ? (
            <CheckCheck className="h-4 w-4 text-green-500 ml-2 flex-shrink-0" />
          ) : (
            <div className="h-2 w-2 rounded-full bg-red-500 ml-2 flex-shrink-0" />
          )}
        </div>
        <div className="flex justify-between text-xs text-muted-foreground mt-1">
          <span>{formatDistanceToNow(new Date(notification.createdAt), { addSuffix: true })}</span>
          <span>{notification.date}, {notification.time}</span>
        </div>

      </div>
    </DropdownMenuItem>
  )
}


















