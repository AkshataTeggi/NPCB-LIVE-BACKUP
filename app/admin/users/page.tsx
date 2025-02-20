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
//     id: string
//     name: string  // Add this
//     email: string
//     mobile: string
//     username: string
//     fullname: string
//     userType: string
//     isActive: boolean
//     createdAt: string
//     updatedAt: string
//     roleId: string
//     role: string // Add this
// }


// interface UserCreateFormProps {
//     onSubmit: (userData: Omit<User, "id">) => void
//     onCancel: () => void
// }



// interface UserEditFormProps {
//     user: User
//     onSubmit: (userData: Partial<User>) => void  // Ensure it matches
//     onCancel: () => void
// }




// export default function UserManagementPage() {
//     const [users, setUsers] = useState<User[]>([])
//     const [loading, setLoading] = useState(true)
//     const [isCreateFormOpen, setIsCreateFormOpen] = useState(false)
//     const [editingUser, setEditingUser] = useState<User | null>(null)
//     const [deletingUser, setDeletingUser] = useState<User | null>(null)
//     const router = useRouter()

//     useEffect(() => {
//         fetchUsers()
//     }, [])

//     const fetchUsers = async () => {
//         setLoading(true)
//         try {
//             const response = await fetch("https://server.networkpcb.com/user")
//             if (!response.ok) throw new Error("Failed to fetch users")
//             const data = await response.json()
//             console.log("API response data:", data)
//             // Check if data is an array, if not, look for a nested property that might contain the array
//             setUsers(Array.isArray(data) ? data : data.users || data.data || [])
//         } catch (error) {
//             console.error("Error fetching users:", error)
//             toast.error("Failed to load users")
//             setUsers([]) // Set to empty array in case of error
//         } finally {
//             setLoading(false)
//         }
//     }

//     // const handleCreateUser = async (userData: Omit<User, "id">) => {
//     //     try {
//     //         const response = await fetch("https://server.networkpcb.com/user", {
//     //             method: "POST",
//     //             headers: { "Content-Type": "application/json" },
//     //             body: JSON.stringify(userData),
//     //         })
//     //         if (!response.ok) throw new Error("Failed to create user")
//     //         toast.success("User created successfully")
//     //         setIsCreateFormOpen(false)
//     //         fetchUsers()
//     //     } catch (error) {
//     //         console.error("Error creating user:", error)
//     //         toast.error("Failed to create user")
//     //     }
//     // }



//     const handleCreateUser = async (userData: { name: string; email: string; role: string }) => {
//         try {
//           const response = await fetch("https://server.networkpcb.com/user", {
//             method: "POST",
//             headers: {
//               "Content-Type": "application/json",
//             },
//             body: JSON.stringify({
//               name: userData.name,
//               email: userData.email,
//               role: userData.role,
//               username: userData.name.toLowerCase().replace(/\s/g, ""), // Example placeholder
//               fullname: userData.name,
//               createdAt: new Date().toISOString(),
//               updatedAt: new Date().toISOString(),
//               roleId: "default-role", // Replace with actual roleId if available
//               mobile: "0000000000", // Placeholder, replace with real input
//               userType: "default", // Adjust as needed
//               isActive: true,
//             }),
//           })
      
//           if (!response.ok) {
//             throw new Error("Failed to create user")
//           }
      
//           const newUser = await response.json()
//           console.log("User created:", newUser)
          
//           // Optionally refresh user list or update UI
//         } catch (error) {
//           console.error("Error creating user:", error)
//         }
//       }
      

//     const handleUpdateUser = async (userId: string, userData: Partial<User>) => {
//         try {
//             const response = await fetch(`https://server.networkpcb.com/user/${userId}`, {
//                 method: "PATCH",
//                 headers: { "Content-Type": "application/json" },
//                 body: JSON.stringify(userData),
//             })
//             if (!response.ok) throw new Error("Failed to update user")
//             toast.success("User updated successfully")
//             setEditingUser(null)
//             fetchUsers()
//         } catch (error) {
//             console.error("Error updating user:", error)
//             toast.error("Failed to update user")
//         }
//     }

//     const handleDeleteUser = async (userId: string) => {
//         try {
//             const response = await fetch(`https://server.networkpcb.com/user/${userId}`, {
//                 method: "DELETE",
//             })
//             if (!response.ok) throw new Error("Failed to delete user")
//             toast.success("User deleted successfully")
//             setDeletingUser(null)
//             fetchUsers()
//         } catch (error) {
//             console.error("Error deleting user:", error)
//             toast.error("Failed to delete user")
//         }
//     }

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
//                     ) : !Array.isArray(users) || users.length === 0 ? (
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
//                                 {Array.isArray(users) &&
//                                     users.map((user) => (
//                                         <TableRow key={user.id}>
//                                             <TableCell>{user.fullname}</TableCell>
//                                             <TableCell>{user.username}</TableCell>
//                                             <TableCell>{user.email}</TableCell>
//                                             <TableCell>{user.mobile}</TableCell>
//                                             <TableCell>{user.userType}</TableCell>
//                                             <TableCell>{user.isActive ? "Active" : "Inactive"}</TableCell>
//                                             <TableCell>
//                                                 <Button variant="ghost" size="sm" onClick={() => setEditingUser(user)}>
//                                                     <Pencil className="h-4 w-4" />
//                                                 </Button>
//                                                 <Button variant="ghost" size="sm" onClick={() => setDeletingUser(user)}>
//                                                     <Trash2 className="h-4 w-4" />
//                                                 </Button>
//                                             </TableCell>
//                                         </TableRow>
//                                     ))}
//                             </TableBody>
//                         </Table>
//                     )}
//                 </CardContent>
//             </Card>

//             {/* {isCreateFormOpen && <UserCreateForm onSubmit={handleCreateUser} onCancel={() => setIsCreateFormOpen(false)} />} */}

//             {/* {editingUser && (
//         <UserEditForm
//           user={editingUser}
//           onSubmit={(userData) => handleUpdateUser(editingUser.id, userData)}
//           onCancel={() => setEditingUser(null)}
//         />
//       )} */}


// {isCreateFormOpen && (
//   <UserCreateForm
//     onSubmit={(userData) =>
//       handleCreateUser({
//         ...userData,
//         username: userData.username || "",  
//         fullname: userData.fullname || "",  
//         createdAt: new Date().toISOString(), 
//         updatedAt: new Date().toISOString(), 
//         roleId: userData.roleId || "",  
//         mobile: userData.mobile || "",  
//         userType: userData.userType || "",  
//         isActive: userData.isActive ?? true,  
//       })
//     }
//     onCancel={() => setIsCreateFormOpen(false)}
//   />
// )}


// {editingUser && (
//   <UserEditForm user={editingUser} onSubmit={handleUpdateUser} onCancel={closeForm} />
// )}





//             <ConfirmDialog
//                 isOpen={!!deletingUser}
//                 onClose={() => setDeletingUser(null)}
//                 onConfirm={() => deletingUser && handleDeleteUser(deletingUser.id)}
//                 title="Delete User"
//                 description="Are you sure you want to delete this user? This action cannot be undone."
//             />
//         </div>
//     )
// }



















"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { toast } from "@/components/ui/toast";
import { Loader2, Plus, Pencil, Trash2 } from "lucide-react";
import { UserCreateForm } from "@/components/admin/users/user-create-form";
import { UserEditForm } from "@/components/admin/users/user-edit-form";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";

interface User {
    id: string;
    name: string;
    email: string;
    mobile: string;
    username: string;
    fullname: string;
    userType: string;
    isActive: boolean;
    createdAt: string;
    updatedAt: string;
    roleId: string;
    role: string;
}

export default function UserManagementPage() {
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);
    const [isCreateFormOpen, setIsCreateFormOpen] = useState(false);
    const [editingUser, setEditingUser] = useState<User | null>(null);
    const [deletingUser, setDeletingUser] = useState<User | null>(null);
    const router = useRouter();

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        setLoading(true);
        try {
            const response = await fetch("https://server.networkpcb.com/user");
            if (!response.ok) throw new Error("Failed to fetch users");
            const data = await response.json();
            console.log("API response data:", data);
            setUsers(Array.isArray(data) ? data : data.users || data.data || []);
        } catch (error) {
            console.error("Error fetching users:", error);
            toast.error("Failed to load users");
            setUsers([]);
        } finally {
            setLoading(false);
        }
    };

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
            });

            if (!response.ok) throw new Error("Failed to create user");

            toast.success("User created successfully");
            setIsCreateFormOpen(false);
            fetchUsers();
        } catch (error) {
            console.error("Error creating user:", error);
            toast.error("Failed to create user");
        }
    };

    const handleUpdateUser = async (userId: string, userData: Partial<User>) => {
        try {
            const response = await fetch(`https://server.networkpcb.com/user/${userId}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(userData),
            });
            if (!response.ok) throw new Error("Failed to update user");
            toast.success("User updated successfully");
            setEditingUser(null);
            fetchUsers();
        } catch (error) {
            console.error("Error updating user:", error);
            toast.error("Failed to update user");
        }
    };

    const handleDeleteUser = async (userId: string) => {
        try {
            const response = await fetch(`https://server.networkpcb.com/user/${userId}`, {
                method: "DELETE",
            });
            if (!response.ok) throw new Error("Failed to delete user");
            toast.success("User deleted successfully");
            setDeletingUser(null);
            fetchUsers();
        } catch (error) {
            console.error("Error deleting user:", error);
            toast.error("Failed to delete user");
        }
    };

    return (
        <div className="container mx-auto p-4 min-h-screen">
            <Card className="w-full">
                <CardHeader className="flex flex-row items-center justify-between">
                    <CardTitle className="text-2xl font-bold">User Management</CardTitle>
                    <Button onClick={() => setIsCreateFormOpen(true)}>
                        <Plus className="mr-2 h-4 w-4" /> Add User
                    </Button>
                </CardHeader>
                <CardContent>
                    {loading ? (
                        <div className="flex justify-center items-center h-64">
                            <Loader2 className="h-8 w-8 animate-spin" />
                        </div>
                    ) : users.length === 0 ? (
                        <div className="text-center py-4">No users found.</div>
                    ) : (
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Full Name</TableHead>
                                    <TableHead>Username</TableHead>
                                    <TableHead>Email</TableHead>
                                    <TableHead>Mobile</TableHead>
                                    <TableHead>User Type</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead>Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {users.map((user) => (
                                    <TableRow key={user.id}>
                                        <TableCell>{user.fullname}</TableCell>
                                        <TableCell>{user.username}</TableCell>
                                        <TableCell>{user.email}</TableCell>
                                        <TableCell>{user.mobile}</TableCell>
                                        <TableCell>{user.userType}</TableCell>
                                        <TableCell>{user.isActive ? "Active" : "Inactive"}</TableCell>
                                        <TableCell>
                                            <Button variant="ghost" size="sm" onClick={() => setEditingUser(user)}>
                                                <Pencil className="h-4 w-4" />
                                            </Button>
                                            <Button variant="ghost" size="sm" onClick={() => setDeletingUser(user)}>
                                                <Trash2 className="h-4 w-4" />
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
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
    );
}
