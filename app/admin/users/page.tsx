// "use client"

// import { useState, useEffect } from "react"
// import { Search, RefreshCw, CheckCircle, XCircle } from "lucide-react"
// import { Button } from "@/components/ui/button"
// import { Input } from "@/components/ui/input"
// import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
// import { Badge } from "@/components/ui/badge"
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
// import { USER_API } from "@/lib/constants"
// import { useToast } from "@/app/hooks/use-toast"

// interface User {
//   id: string
//   email: string
//   fullname: string
//   mobile?: string
//   username: string
//   isActive: boolean
//   userType: string
//   createdAt: string
//   updatedAt: string
// }

// // Simplified component to only fetch and display users
// const UsersPage = () => {
//   const { toast } = useToast()
//   const [users, setUsers] = useState<User[]>([])
//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState<string | null>(null)
//   const [searchQuery, setSearchQuery] = useState("")

//   // Fetch users
//   const fetchUsers = async () => {
//     try {
//       setLoading(true)
//       setError(null)

//       const response = await fetch(USER_API, {
//         method: "GET",
//         headers: {
//           "Content-Type": "application/json",
//         },
//       })

//       if (!response.ok) {
//         throw new Error(`Failed to fetch users. Status: ${response.status}`)
//       }

//       const data = await response.json()
//       console.log("API Response for users:", data)

//       // Check if data is an array, otherwise handle different response structures
//       if (Array.isArray(data)) {
//         setUsers(data)
//       } else if (data && typeof data === "object") {
//         // If the API returns an object with a data/items/users property
//         if (Array.isArray(data.data)) {
//           setUsers(data.data)
//         } else if (Array.isArray(data.items)) {
//           setUsers(data.items)
//         } else if (Array.isArray(data.users)) {
//           setUsers(data.users)
//         } else {
//           // If we can't find an array in the response, set an empty array
//           console.error("Unexpected API response format:", data)
//           setUsers([])
//           setError("Received unexpected data format from API")
//         }
//       } else {
//         // Fallback to empty array if response is not as expected
//         console.error("Unexpected API response:", data)
//         setUsers([])
//         setError("Received unexpected data from API")
//       }
//     } catch (error) {
//       console.error("Error fetching users:", error)
//       setError(error instanceof Error ? error.message : "An unknown error occurred")
//       setUsers([]) // Ensure users is an array even on error
//       toast({
//         title: "Error",
//         description: "Failed to load users. Please try again.",
//         variant: "destructive",
//       })
//     } finally {
//       setLoading(false)
//     }
//   }

//   // Initial data load
//   useEffect(() => {
//     fetchUsers()
//   }, [])

//   const formatDate = (dateString: string) => {
//     return new Date(dateString).toLocaleDateString("en-US", {
//       year: "numeric",
//       month: "short",
//       day: "numeric",
//     })
//   }

//   // Filter users based on search query
//   const filteredUsers = users.filter(
//     (user) =>
//       user.fullname.toLowerCase().includes(searchQuery.toLowerCase()) ||
//       user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
//       user.username.toLowerCase().includes(searchQuery.toLowerCase()),
//   )

//   return (
//     <div className="container mx-auto py-10">
//       <Card>
//         <CardHeader>
//           <div className="flex justify-between items-center">
//             <div>
//               <CardTitle>User Management</CardTitle>
//               <CardDescription>View all users in the system.</CardDescription>
//             </div>
//             <div>
//               <Button variant="outline" onClick={fetchUsers} disabled={loading}>
//                 <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
//                 <span className="ml-2">Refresh</span>
//               </Button>
//             </div>
//           </div>
//         </CardHeader>
//         <CardContent>
//           <div className="mb-4">
//             <div className="flex items-center gap-2">
              
//               <Input
//                 placeholder="Search users..."
//                 className="max-w-sm"
//                 value={searchQuery}
//                 onChange={(e) => setSearchQuery(e.target.value)}
//               />
//             </div>
//           </div>

//           {loading ? (
//             <div className="text-center py-4">Loading users...</div>
//           ) : error ? (
//             <div className="text-center py-4 text-red-500">{error}</div>
//           ) : (
//             <div className="rounded-md border">
//               <Table>
//                 <TableHeader>
//                   <TableRow>
//                     <TableHead>Name</TableHead>
//                     <TableHead>Email</TableHead>
//                     <TableHead>Username</TableHead>
//                     <TableHead>Status</TableHead>
//                     <TableHead>User Type</TableHead>
//                     <TableHead>Created</TableHead>
//                   </TableRow>
//                 </TableHeader>
//                 <TableBody>
//                   {filteredUsers.length === 0 ? (
//                     <TableRow>
//                       <TableCell colSpan={6} className="text-center">
//                         No users found
//                       </TableCell>
//                     </TableRow>
//                   ) : (
//                     filteredUsers.map((user) => (
//                       <TableRow key={user.id}>
//                         <TableCell className="font-medium">{user.fullname}</TableCell>
//                         <TableCell>{user.email}</TableCell>
//                         <TableCell>{user.username}</TableCell>
//                         <TableCell>
                          
//                             {user.isActive ? "Active" : "Inactive"}
                         
//                         </TableCell>
//                         <TableCell>
                         
//                             {user.userType}
                          
//                         </TableCell>
//                         <TableCell>{formatDate(user.createdAt)}</TableCell>
//                       </TableRow>
//                     ))
//                   )}
//                 </TableBody>
//               </Table>
//             </div>
//           )}
//         </CardContent>
//       </Card>
//     </div>
//   )
// }

// export default UsersPage















"use client"

import { useState, useEffect } from "react"
import { Search, RefreshCw, CheckCircle, XCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { USER_API } from "@/lib/constants"
import { useToast } from "@/app/hooks/use-toast"

interface User {
  id: string
  email: string
  fullname: string
  mobile?: string
  username: string
  isActive: boolean
  userType: string
  createdAt: string
  updatedAt: string
}

const UsersPage = () => {
  const { toast } = useToast()
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState("")

  const fetchUsers = async () => {
    try {
      setLoading(true)
      setError(null)

      const response = await fetch(USER_API, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      })

      if (!response.ok) {
        throw new Error(`Failed to fetch users. Status: ${response.status}`)
      }

      const data = await response.json()
      console.log("API Response for users:", data)

      if (Array.isArray(data)) {
        setUsers(data)
      } else if (data && typeof data === "object") {
        if (Array.isArray(data.data)) {
          setUsers(data.data)
        } else if (Array.isArray(data.items)) {
          setUsers(data.items)
        } else if (Array.isArray(data.users)) {
          setUsers(data.users)
        } else {
          console.error("Unexpected API response format:", data)
          setUsers([])
          setError("Received unexpected data format from API")
        }
      } else {
        console.error("Unexpected API response:", data)
        setUsers([])
        setError("Received unexpected data from API")
      }
    } catch (error) {
      console.error("Error fetching users:", error)
      setError(error instanceof Error ? error.message : "An unknown error occurred")
      setUsers([])
      toast({
        title: "Error",
        description: "Failed to load users. Please try again.",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchUsers()
  }, [])

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    })
  }

  const filteredUsers = users.filter(
    (user) =>
      user.fullname.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.username.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  return (
    <div className="container mx-auto py-10">
      <Card>
        <CardHeader>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <CardTitle>User Management</CardTitle>
              <CardDescription>View all users in the system.</CardDescription>
            </div>
            <div className="w-full md:w-auto">
              <Button variant="outline" onClick={fetchUsers} disabled={loading} className="w-full md:w-auto">
                <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
                <span className="ml-2">Refresh</span>
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="mb-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2">
              <Input
                placeholder="Search users..."
                className="w-full max-w-sm"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          {loading ? (
            <div className="text-center py-4">Loading users...</div>
          ) : error ? (
            <div className="text-center py-4 text-red-500">{error}</div>
          ) : (
            <div className="rounded-md border overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Username</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>User Type</TableHead>
                    <TableHead>Created</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredUsers.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={6} className="text-center">
                        No users found
                      </TableCell>
                    </TableRow>
                  ) : (
                    filteredUsers.map((user) => (
                      <TableRow key={user.id}>
                        <TableCell className="font-medium">{user.fullname}</TableCell>
                        <TableCell>{user.email}</TableCell>
                        <TableCell>{user.username}</TableCell>
                        <TableCell>{user.isActive ? "Active" : "Inactive"}</TableCell>
                        <TableCell>{user.userType}</TableCell>
                        <TableCell>{formatDate(user.createdAt)}</TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

export default UsersPage
