

// "use client";

// import { useState, useEffect } from "react";
// import { useRouter } from "next/navigation";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";
// import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
// import { toast } from "@/components/ui/toast";
// import { Loader2, Plus, Pencil, Trash2 } from "lucide-react";
// import { UserCreateForm } from "@/components/admin/users/user-create-form";
// import { UserEditForm } from "@/components/admin/users/user-edit-form";
// import { ConfirmDialog } from "@/components/ui/confirm-dialog";

// interface User {
//     id: string;
//     name: string;
//     email: string;
//     mobile: string;
//     username: string;
//     fullname: string;
//     userType: string;
//     isActive: boolean;
//     createdAt: string;
//     updatedAt: string;
//     roleId: string;
//     role: string;
// }

// export default function UserManagementPage() {
//     const [users, setUsers] = useState<User[]>([]);
//     const [loading, setLoading] = useState(true);
//     const [isCreateFormOpen, setIsCreateFormOpen] = useState(false);
//     const [editingUser, setEditingUser] = useState<User | null>(null);
//     const [deletingUser, setDeletingUser] = useState<User | null>(null);
//     const router = useRouter();

//     useEffect(() => {
//         fetchUsers();
//     }, []);

//     const fetchUsers = async () => {
//         setLoading(true);
//         try {
//             const response = await fetch("https://server.networkpcb.com/user");
//             if (!response.ok) throw new Error("Failed to fetch users");
//             const data = await response.json();
//             console.log("API response data:", data);
//             setUsers(Array.isArray(data) ? data : data.users || data.data || []);
//         } catch (error) {
//             console.error("Error fetching users:", error);
//             toast.error("Failed to load users");
//             setUsers([]);
//         } finally {
//             setLoading(false);
//         }
//     };

//     const handleCreateUser = async (userData: Omit<User, "id" | "createdAt" | "updatedAt">) => {
//         try {
//             const response = await fetch("https://server.networkpcb.com/user", {
//                 method: "POST",
//                 headers: { "Content-Type": "application/json" },
//                 body: JSON.stringify({
//                     ...userData,
//                     username: userData.username || userData.name.toLowerCase().replace(/\s/g, ""),
//                     fullname: userData.fullname || userData.name,
//                     mobile: userData.mobile || "0000000000",
//                     userType: userData.userType || "default",
//                     isActive: userData.isActive ?? true,
//                     roleId: userData.roleId || "default-role",
//                     createdAt: new Date().toISOString(),
//                     updatedAt: new Date().toISOString(),
//                 }),
//             });

//             if (!response.ok) throw new Error("Failed to create user");

//             toast.success("User created successfully");
//             setIsCreateFormOpen(false);
//             fetchUsers();
//         } catch (error) {
//             console.error("Error creating user:", error);
//             toast.error("Failed to create user");
//         }
//     };

//     const handleUpdateUser = async (userId: string, userData: Partial<User>) => {
//         try {
//             const response = await fetch(`https://server.networkpcb.com/user/${userId}`, {
//                 method: "PATCH",
//                 headers: { "Content-Type": "application/json" },
//                 body: JSON.stringify(userData),
//             });
//             if (!response.ok) throw new Error("Failed to update user");
//             toast.success("User updated successfully");
//             setEditingUser(null);
//             fetchUsers();
//         } catch (error) {
//             console.error("Error updating user:", error);
//             toast.error("Failed to update user");
//         }
//     };

//     const handleDeleteUser = async (userId: string) => {
//         try {
//             const response = await fetch(`https://server.networkpcb.com/user/${userId}`, {
//                 method: "DELETE",
//             });
//             if (!response.ok) throw new Error("Failed to delete user");
//             toast.success("User deleted successfully");
//             setDeletingUser(null);
//             fetchUsers();
//         } catch (error) {
//             console.error("Error deleting user:", error);
//             toast.error("Failed to delete user");
//         }
//     };

//     return (
//         <div className="container mx-auto p-4 min-h-screen">
//             <Card className="w-full">
//                 <CardHeader className="flex flex-row items-center justify-between">
//                     <CardTitle className="text-2xl font-bold">User Management</CardTitle>
//                     <Button onClick={() => setIsCreateFormOpen(true)}>
//                         <Plus className="mr-2 h-4 w-4" /> Add User
//                     </Button>
//                 </CardHeader>
//                 <CardContent>
//                     {loading ? (
//                         <div className="flex justify-center items-center h-64">
//                             <Loader2 className="h-8 w-8 animate-spin" />
//                         </div>
//                     ) : users.length === 0 ? (
//                         <div className="text-center py-4">No users found.</div>
//                     ) : (
//                         <Table>
//                             <TableHeader>
//                                 <TableRow>
//                                     <TableHead>Full Name</TableHead>
//                                     <TableHead>Username</TableHead>
//                                     <TableHead>Email</TableHead>
//                                     <TableHead>Mobile</TableHead>
//                                     <TableHead>User Type</TableHead>
//                                     <TableHead>Status</TableHead>
//                                     <TableHead>Actions</TableHead>
//                                 </TableRow>
//                             </TableHeader>
//                             <TableBody>
//                                 {users.map((user) => (
//                                     <TableRow key={user.id}>
//                                         <TableCell>{user.fullname}</TableCell>
//                                         <TableCell>{user.username}</TableCell>
//                                         <TableCell>{user.email}</TableCell>
//                                         <TableCell>{user.mobile}</TableCell>
//                                         <TableCell>{user.userType}</TableCell>
//                                         <TableCell>{user.isActive ? "Active" : "Inactive"}</TableCell>
//                                         <TableCell>
//                                             <Button variant="ghost" size="sm" onClick={() => setEditingUser(user)}>
//                                                 <Pencil className="h-4 w-4" />
//                                             </Button>
//                                             <Button variant="ghost" size="sm" onClick={() => setDeletingUser(user)}>
//                                                 <Trash2 className="h-4 w-4" />
//                                             </Button>
//                                         </TableCell>
//                                     </TableRow>
//                                 ))}
//                             </TableBody>
//                         </Table>
//                     )}
//                 </CardContent>
//             </Card>

//             {isCreateFormOpen && (
//                 <UserCreateForm
//                     onSubmit={(userData) =>
//                         handleCreateUser({
//                             ...userData,
//                             username: userData.username || userData.name.toLowerCase().replace(/\s/g, ""),
//                             fullname: userData.fullname || userData.name,
//                             mobile: userData.mobile || "0000000000",
//                             userType: userData.userType || "default",
//                             isActive: userData.isActive ?? true,
//                             roleId: userData.roleId || "default-role",
//                         })
//                     }
//                     onCancel={() => setIsCreateFormOpen(false)}
//                 />
//             )}

//             {editingUser && (
//                 <UserEditForm
//                     user={editingUser}
//                     onSubmit={(userData) => handleUpdateUser(editingUser.id, userData)}
//                     onCancel={() => setEditingUser(null)}
//                 />
//             )}

//             <ConfirmDialog
//                 isOpen={!!deletingUser}
//                 onClose={() => setDeletingUser(null)}
//                 onConfirm={() => deletingUser && handleDeleteUser(deletingUser.id)}
//                 title="Delete User"
//                 description="Are you sure you want to delete this user? This action cannot be undone."
//             />
//         </div>
//     );
// }



















// "use client"

// import { useState, useEffect } from "react"
// import { useRouter } from "next/navigation"
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
// import { Button } from "@/components/ui/button"
// import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
// import { toast } from "@/components/ui/toast"
// import { Loader2, Plus, Pencil, Trash2 } from "lucide-react"
// import { UserCreateForm } from "@/components/admin/users/user-create-form"
// import { UserEditForm } from "@/components/admin/users/user-edit-form"
// import { ConfirmDialog } from "@/components/ui/confirm-dialog"

// interface User {
//   id: string
//   name: string
//   email: string
//   mobile: string
//   username: string
//   fullname: string
//   userType: string
//   isActive: boolean
//   createdAt: string
//   updatedAt: string
//   roleId: string
//   role: string
// }

// export default function UserManagementPage() {
//   const [users, setUsers] = useState<User[]>([])
//   const [loading, setLoading] = useState(true)
//   const [isCreateFormOpen, setIsCreateFormOpen] = useState(false)
//   const [editingUser, setEditingUser] = useState<User | null>(null)
//   const [deletingUser, setDeletingUser] = useState<User | null>(null)
//   const router = useRouter()

//   useEffect(() => {
//     fetchUsers()
//   }, [])

//   const fetchUsers = async () => {
//     setLoading(true)
//     try {
//       const response = await fetch("https://server.networkpcb.com/user")
//       if (!response.ok) throw new Error("Failed to fetch users")
//       const data = await response.json()
//       console.log("API response data:", data)
//       setUsers(Array.isArray(data) ? data : data.users || data.data || [])
//     } catch (error) {
//       console.error("Error fetching users:", error)
//       toast.error("Failed to load users")
//       setUsers([])
//     } finally {
//       setLoading(false)
//     }
//   }

//   const handleCreateUser = async (userData: Omit<User, "id" | "createdAt" | "updatedAt">) => {
//     try {
//       const response = await fetch("https://server.networkpcb.com/user", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           ...userData,
//           username: userData.username || userData.name.toLowerCase().replace(/\s/g, ""),
//           fullname: userData.fullname || userData.name,
//           mobile: userData.mobile || "0000000000",
//           userType: userData.userType || "default",
//           isActive: userData.isActive ?? true,
//           roleId: userData.roleId || "default-role",
//           createdAt: new Date().toISOString(),
//           updatedAt: new Date().toISOString(),
//         }),
//       })

//       if (!response.ok) throw new Error("Failed to create user")

//       toast.success("User created successfully")
//       setIsCreateFormOpen(false)
//       fetchUsers()
//     } catch (error) {
//       console.error("Error creating user:", error)
//       toast.error("Failed to create user")
//     }
//   }

//   const handleUpdateUser = async (userId: string, userData: Partial<User>) => {
//     try {
//       const response = await fetch(`https://server.networkpcb.com/user/${userId}`, {
//         method: "PATCH",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(userData),
//       })
//       if (!response.ok) throw new Error("Failed to update user")
//       toast.success("User updated successfully")
//       setEditingUser(null)
//       fetchUsers()
//     } catch (error) {
//       console.error("Error updating user:", error)
//       toast.error("Failed to update user")
//     }
//   }

//   const handleDeleteUser = async (userId: string) => {
//     try {
//       const response = await fetch(`https://server.networkpcb.com/user/${userId}`, {
//         method: "DELETE",
//       })
//       if (!response.ok) throw new Error("Failed to delete user")
//       toast.success("User deleted successfully")
//       setDeletingUser(null)
//       fetchUsers()
//     } catch (error) {
//       console.error("Error deleting user:", error)
//       toast.error("Failed to delete user")
//     }
//   }

//   return (
//     <div className="container mx-auto p-4 min-h-screen">
//       <Card className="w-full shadow-sm">
//         <CardHeader className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
//           <CardTitle className="text-xl sm:text-2xl font-bold">User Management</CardTitle>
//           <Button onClick={() => setIsCreateFormOpen(true)}>
//             <Plus className="mr-2 h-4 w-4" /> Add User
//           </Button>
//         </CardHeader>
//         <CardContent>
//           {loading ? (
//             <div className="flex justify-center items-center h-64">
//               <Loader2 className="h-8 w-8 animate-spin" />
//             </div>
//           ) : users.length === 0 ? (
//             <div className="text-center py-4">No users found.</div>
//           ) : (
//             <div className="overflow-x-auto rounded-md border">
//               <Table>
//                 <TableHeader>
//                   <TableRow>
//                     <TableHead>Full Name</TableHead>
//                     <TableHead>Username</TableHead>
//                     <TableHead>Email</TableHead>
//                     <TableHead>Contact Number</TableHead>
//                     <TableHead>User Type</TableHead>
//                     <TableHead>Status</TableHead>
//                     <TableHead>Actions</TableHead>
//                   </TableRow>
//                 </TableHeader>
//                 <TableBody>
//                   {users.map((user) => (
//                     <TableRow key={user.id}>
//                       <TableCell>{user.fullname}</TableCell>
//                       <TableCell>{user.username}</TableCell>
//                       <TableCell>{user.email}</TableCell>
//                       <TableCell>{user.mobile}</TableCell>
//                       <TableCell>{user.userType}</TableCell>
//                       <TableCell>{user.isActive ? "Active" : "Inactive"}</TableCell>
//                       <TableCell>
//                         <div className="flex space-x-1">
//                           <Button variant="ghost" size="sm" onClick={() => setEditingUser(user)}>
//                             <Pencil className="h-4 w-4" />
//                           </Button>
//                           <Button variant="ghost" size="sm" onClick={() => setDeletingUser(user)}>
//                             <Trash2 className="h-4 w-4" />
//                           </Button>
//                         </div>
//                       </TableCell>
//                     </TableRow>
//                   ))}
//                 </TableBody>
//               </Table>
//             </div>
//           )}
//         </CardContent>
//       </Card>

//       {isCreateFormOpen && (
//         <UserCreateForm
//           onSubmit={(userData) =>
//             handleCreateUser({
//               ...userData,
//               username: userData.username || userData.name.toLowerCase().replace(/\s/g, ""),
//               fullname: userData.fullname || userData.name,
//               mobile: userData.mobile || "0000000000",
//               userType: userData.userType || "default",
//               isActive: userData.isActive ?? true,
//               roleId: userData.roleId || "default-role",
//             })
//           }
//           onCancel={() => setIsCreateFormOpen(false)}
//         />
//       )}

//       {editingUser && (
//         <UserEditForm
//           user={editingUser}
//           onSubmit={(userData) => handleUpdateUser(editingUser.id, userData)}
//           onCancel={() => setEditingUser(null)}
//         />
//       )}

//       <ConfirmDialog
//         isOpen={!!deletingUser}
//         onClose={() => setDeletingUser(null)}
//         onConfirm={() => deletingUser && handleDeleteUser(deletingUser.id)}
//         title="Delete User"
//         description="Are you sure you want to delete this user? This action cannot be undone."
//       />
//     </div>
//   )
// }


















"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { toast } from "@/components/ui/toast"
import { Loader2, Plus, Pencil, Trash2, Search, MoreHorizontal } from "lucide-react"
import { UserCreateForm } from "@/components/admin/users/user-create-form"
import { UserEditForm } from "@/components/admin/users/user-edit-form"
import { ConfirmDialog } from "@/components/ui/confirm-dialog"
import { Input } from "@/components/ui/input"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"

interface User {
  id: string
  name: string
  email: string
  mobile: string
  username: string
  fullname: string
  userType: string
  isActive: boolean
  createdAt: string
  updatedAt: string
  roleId: string
  role: string
}

export default function UserManagementPage() {
  const [users, setUsers] = useState<User[]>([])
  const [filteredUsers, setFilteredUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)
  const [isCreateFormOpen, setIsCreateFormOpen] = useState(false)
  const [editingUser, setEditingUser] = useState<User | null>(null)
  const [deletingUser, setDeletingUser] = useState<User | null>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [userTypeFilter, setUserTypeFilter] = useState<string>("all")
  const router = useRouter()

  useEffect(() => {
    fetchUsers()
  }, [])

  useEffect(() => {
    filterUsers()
  }, [users, searchTerm, statusFilter, userTypeFilter])

  const filterUsers = () => {
    let result = [...users]

    // Apply search filter
    if (searchTerm) {
      const term = searchTerm.toLowerCase()
      result = result.filter(
        (user) =>
          user.fullname?.toLowerCase().includes(term) ||
          user.username?.toLowerCase().includes(term) ||
          user.email?.toLowerCase().includes(term) ||
          user.mobile?.includes(term),
      )
    }

    // Apply status filter
    if (statusFilter !== "all") {
      const isActive = statusFilter === "active"
      result = result.filter((user) => user.isActive === isActive)
    }

    // Apply user type filter
    if (userTypeFilter !== "all") {
      result = result.filter((user) => user.userType === userTypeFilter)
    }

    setFilteredUsers(result)
  }

  const fetchUsers = async () => {
    setLoading(true)
    try {
      const response = await fetch("https://server.networkpcb.com/user")
      if (!response.ok) throw new Error("Failed to fetch users")
      const data = await response.json()
      console.log("API response data:", data)
      const usersData = Array.isArray(data) ? data : data.users || data.data || []
      setUsers(usersData)
      setFilteredUsers(usersData)
    } catch (error) {
      console.error("Error fetching users:", error)
      toast.error("Failed to load users")
      setUsers([])
      setFilteredUsers([])
    } finally {
      setLoading(false)
    }
  }

  const handleCreateUser = async (userData: Omit<User, "id" | "createdAt" | "updatedAt">) => {
    try {
      const response = await fetch("https://server.networkpcb.com/user", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...userData,
          username: userData.username || userData.name.toLowerCase().replace(/\s/g, ""),
          fullname: userData.fullname || userData.name,
          mobile: userData.mobile || "0000000000",
          userType: userData.userType || "default",
          isActive: userData.isActive ?? true,
          roleId: userData.roleId || "default-role",
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        }),
      })

      if (!response.ok) throw new Error("Failed to create user")

      toast.success("User created successfully")
      setIsCreateFormOpen(false)
      fetchUsers()
    } catch (error) {
      console.error("Error creating user:", error)
      toast.error("Failed to create user")
    }
  }

  const handleUpdateUser = async (userId: string, userData: Partial<User>) => {
    try {
      const response = await fetch(`https://server.networkpcb.com/user/${userId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(userData),
      })
      if (!response.ok) throw new Error("Failed to update user")
      toast.success("User updated successfully")
      setEditingUser(null)
      fetchUsers()
    } catch (error) {
      console.error("Error updating user:", error)
      toast.error("Failed to update user")
    }
  }

  const handleDeleteUser = async (userId: string) => {
    try {
      const response = await fetch(`https://server.networkpcb.com/user/${userId}`, {
        method: "DELETE",
      })
      if (!response.ok) throw new Error("Failed to delete user")
      toast.success("User deleted successfully")
      setDeletingUser(null)
      fetchUsers()
    } catch (error) {
      console.error("Error deleting user:", error)
      toast.error("Failed to delete user")
    }
  }

  const toggleUserStatus = async (user: User) => {
    try {
      await handleUpdateUser(user.id, { isActive: !user.isActive })
    } catch (error) {
      console.error("Error toggling user status:", error)
    }
  }

  // Get unique user types for filter
  const userTypes = Array.from(new Set(users.map((user) => user.userType))).filter(Boolean)

  return (
    <div className="container mx-auto p-4 min-h-screen">
      <Card className="w-full shadow-sm">
        <CardHeader className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <CardTitle className="text-xl sm:text-2xl font-bold">User Management</CardTitle>
            <CardDescription className="mt-1">Manage user accounts and permissions</CardDescription>
          </div>
         
        </CardHeader>
        <CardContent>
          <div className="mb-6 flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search users..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9"
              />
            </div>
             <Button onClick={() => setIsCreateFormOpen(true)}>
            <Plus className="mr-2 h-4 w-4" /> Add User
          </Button>
            
          </div>

          {loading ? (
            <div className="flex justify-center items-center h-64">
              <Loader2 className="h-8 w-8 animate-spin" />
            </div>
          ) : filteredUsers.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              {users.length === 0 ? "No users found." : "No users match your search criteria."}
            </div>
          ) : (
            <div className="overflow-x-auto rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="text-center">Full Name</TableHead>
                    <TableHead className="text-center">Username</TableHead>
                    <TableHead className="text-center">Email</TableHead>
                    <TableHead className="text-center">Contact Number</TableHead>
                    <TableHead className="text-center">User Type</TableHead>
                    <TableHead className="text-center">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredUsers.map((user) => (
                    <TableRow key={user.id}>
                      <TableCell className="text-center">{user.fullname}</TableCell>
                      <TableCell className="text-center">{user.username}</TableCell>
                      <TableCell className="text-center">{user.email}</TableCell>
                      <TableCell className="text-center">{user.mobile}</TableCell>
                      <TableCell className="text-center">{user.userType}
                      </TableCell>
                     
                      <TableCell className="text-center ">
                        
                            <Button onClick={() => setEditingUser(user)} className="bg-white text-center text-black border-2 border-gray-100">
                          
                              Edit
                            </Button>
                            
                            
                            <Button
                              onClick={() => setDeletingUser(user)}
                              className="bg-white text-black border-2 border-gray-100 ml-4 text-center"
                            >
                              Delete
                            </Button>
                      
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>

      {isCreateFormOpen && (
        <UserCreateForm
          onSubmit={(userData) =>
            handleCreateUser({
              ...userData,
              username: userData.username || userData.name.toLowerCase().replace(/\s/g, ""),
              fullname: userData.fullname || userData.name,
              mobile: userData.mobile || "0000000000",
              userType: userData.userType || "default",
              isActive: userData.isActive ?? true,
              roleId: userData.roleId || "default-role",
            })
          }
          onCancel={() => setIsCreateFormOpen(false)}
        />
      )}

      {editingUser && (
        <UserEditForm
          user={editingUser}
          onSubmit={(userData) => handleUpdateUser(editingUser.id, userData)}
          onCancel={() => setEditingUser(null)}
        />
      )}

      <ConfirmDialog
        isOpen={!!deletingUser}
        onClose={() => setDeletingUser(null)}
        onConfirm={() => deletingUser && handleDeleteUser(deletingUser.id)}
        title="Delete User"
        description="Are you sure you want to delete this user? This action cannot be undone."
      />
    </div>
  )
}

