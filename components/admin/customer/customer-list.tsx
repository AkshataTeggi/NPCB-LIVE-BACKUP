// "use client"

// import { useState, useEffect } from "react"
// import { Loader2, Search, RefreshCw, Trash2, Pencil, Eye } from "lucide-react"
// import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
// import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
// import { Input } from "@/components/ui/input"
// import { Button } from "@/components/ui/button"
// import {
//   AlertDialog,
//   AlertDialogAction,
//   AlertDialogCancel,
//   AlertDialogContent,
//   AlertDialogDescription,
//   AlertDialogFooter,
//   AlertDialogHeader,
//   AlertDialogTitle,
// } from "@/components/ui/alert-dialog"
// import { toast } from "@/components/ui/toast"
// import Link from "next/link"
// import type { Customer } from "@/components/admin/customer/customer.type"
// import { useRouter } from "next/navigation"

// const API_BASE_URL = "https://server.networkpcb.com"

// export default function CustomerList() {
//   const router = useRouter()
//   const [customers, setCustomers] = useState<Customer[]>([])
//   const [isLoading, setIsLoading] = useState(true)
//   const [error, setError] = useState<string | null>(null)
//   const [searchTerm, setSearchTerm] = useState("")
//   const [isDeleting, setIsDeleting] = useState(false)
//   const [customerToDelete, setCustomerToDelete] = useState<Customer | null>(null)

//   const fetchCustomers = async () => {
//     setIsLoading(true)
//     try {
//       const response = await fetch(`${API_BASE_URL}/customer`)
//       if (!response.ok) {
//         throw new Error("Failed to fetch customers")
//       }
//       const data = await response.json()
//       setCustomers(data.data)
//       setError(null)
//     } catch (err) {
//       setError(err instanceof Error ? err.message : "An unexpected error occurred")
//       toast.error("Failed to fetch customers. Please try again.")
//     } finally {
//       setIsLoading(false)
//     }
//   }

//   useEffect(() => {
//     fetchCustomers()
//   }, []) //Added dependency array to fix the lint error

//   const filteredCustomers = customers.filter(
//     (customer: Customer) =>
//       customer.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       customer.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       customer.mobile?.toLowerCase().includes(searchTerm.toLowerCase()),
//   )

//   const handleRefresh = () => {
//     fetchCustomers()
//   }

//   const handleDeleteClick = (customer: Customer) => {
//     setCustomerToDelete(customer)
//   }

//   const handleDeleteConfirm = async () => {
//     if (!customerToDelete) return

//     setIsDeleting(true)
//     try {
//       const response = await fetch(`${API_BASE_URL}/customer/${customerToDelete.id}`, {
//         method: "DELETE",
//       })

//       if (!response.ok) {
//         throw new Error("Failed to delete customer")
//       }

//       toast.success(`${customerToDelete.name} has been successfully deleted.`)

//       fetchCustomers()
//     } catch (error) {
//       toast.error("Failed to delete customer. Please try again.")
//     } finally {
//       setIsDeleting(false)
//       setCustomerToDelete(null)
//     }
//   }

//   const handleDeleteCancel = () => {
//     setCustomerToDelete(null)
//   }

//   if (isLoading) {
//     return (
//       <div className="flex justify-center items-center h-[50vh]">
//         <Loader2 className="h-8 w-8 animate-spin text-primary" />
//         <span className="ml-2">Loading customers...</span>
//       </div>
//     )
//   }

//   return (
//     <>
//       <Card className="shadow-sm">
//         <CardHeader className="pb-3">
//           <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
//             <div>
//               <CardTitle className="text-2xl font-bold">Customers List</CardTitle>
//               <CardDescription>Manage and view all customer information</CardDescription>
//             </div>
//             <Button onClick={handleRefresh} variant="outline" size="sm" className="gap-1">
//               <RefreshCw className="h-4 w-4" />
//               Refresh
//             </Button>
//           </div>
//         </CardHeader>
//         <CardContent>
//           <div className="mb-4 relative">
//             <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
//             <Input
//               placeholder="Search customers..."
//               value={searchTerm}
//               onChange={(e) => setSearchTerm(e.target.value)}
//               className="pl-9 max-w-md"
//             />
//           </div>

//           {error ? (
//             <div className="bg-destructive/10 p-4 rounded-md text-destructive">
//               <p className="font-medium">Failed to load customers</p>
//               <p className="text-sm">{error || "Please try again later"}</p>
//             </div>
//           ) : filteredCustomers.length === 0 ? (
//             <div className="text-center py-8 text-muted-foreground">
//               {searchTerm ? "No customers match your search" : "No customers found"}
//             </div>
//           ) : (
//             <div className="rounded-md border overflow-hidden">
//               <Table>
//                 <TableHeader>
//                   <TableRow>
//                     <TableHead>Name</TableHead>
//                     <TableHead>Email</TableHead>
//                     <TableHead>Mobile</TableHead>
//                     <TableHead className="text-right">Actions</TableHead>
//                   </TableRow>
//                 </TableHeader>
//                 <TableBody>
//                   {filteredCustomers.map((customer: Customer) => (
//                     <TableRow key={customer.id}>
//                       <TableCell className="font-medium">{customer.name || "—"}</TableCell>
//                       <TableCell>{customer.email || "—"}</TableCell>
//                       <TableCell>{customer.mobile || "—"}</TableCell>
//                       <TableCell className="text-right">
//                         <div className="flex justify-end items-center space-x-2">
//                           <Link href={`/admin/customer/${customer.id}`} className="text-primary hover:text-primary/80">
//                             <Eye className="h-4 w-4" />
//                           </Link>
//                           <Button
//                             variant="ghost"
//                             size="icon"
//                             className="h-8 w-8 text-blue-600 hover:text-blue-800"
//                             onClick={() => router.push(`/admin/customer/${customer.id}/edit`)}
//                           >
//                             <Pencil className="h-4 w-4" />
//                           </Button>
//                           <Button
//                             variant="ghost"
//                             size="icon"
//                             className="h-8 w-8 text-destructive hover:text-destructive/90"
//                             onClick={() => handleDeleteClick(customer)}
//                           >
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

//       <AlertDialog open={!!customerToDelete} onOpenChange={(open) => !open && handleDeleteCancel()}>
//         <AlertDialogContent>
//           <AlertDialogHeader>
//             <AlertDialogTitle>Are you sure?</AlertDialogTitle>
//             <AlertDialogDescription>
//               This will delete the customer {customerToDelete?.name}. This action cannot be undone.
//             </AlertDialogDescription>
//           </AlertDialogHeader>
//           <AlertDialogFooter>
//             <AlertDialogCancel disabled={isDeleting}>Cancel</AlertDialogCancel>
//             <AlertDialogAction
//               onClick={handleDeleteConfirm}
//               disabled={isDeleting}
//               className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
//             >
//               {isDeleting ? (
//                 <>
//                   <Loader2 className="mr-2 h-4 w-4 animate-spin" />
//                   Deleting...
//                 </>
//               ) : (
//                 "Delete"
//               )}
//             </AlertDialogAction>
//           </AlertDialogFooter>
//         </AlertDialogContent>
//       </AlertDialog>
//     </>
//   )
// }












// "use client"

// import type React from "react"

// import { useState, useEffect } from "react"
// import { Loader2, Search, RefreshCw, Trash2, Pencil, Eye, Plus, Paperclip } from "lucide-react"
// import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
// import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
// import { Input } from "@/components/ui/input"
// import { Button } from "@/components/ui/button"
// import {
//   AlertDialog,
//   AlertDialogAction,
//   AlertDialogCancel,
//   AlertDialogContent,
//   AlertDialogDescription,
//   AlertDialogFooter,
//   AlertDialogHeader,
//   AlertDialogTitle,
// } from "@/components/ui/alert-dialog"
// import { toast } from "@/components/ui/toast"
// import Link from "next/link"
// import type { Customer } from "@/components/admin/customer/customer.type"
// import { useRouter } from "next/navigation"

// const API_BASE_URL = "https://server.networkpcb.com"

// export default function CustomerList() {
//   const router = useRouter()
//   const [customers, setCustomers] = useState<Customer[]>([])
//   const [isLoading, setIsLoading] = useState(true)
//   const [error, setError] = useState<string | null>(null)
//   const [searchTerm, setSearchTerm] = useState("")
//   const [isDeleting, setIsDeleting] = useState(false)
//   const [customerToDelete, setCustomerToDelete] = useState<Customer | null>(null)
//   const [isAttaching, setIsAttaching] = useState(false)
//   const [selectedCustomerId, setSelectedCustomerId] = useState<string | null>(null)

//   const fetchCustomers = async () => {
//     setIsLoading(true)
//     try {
//       const response = await fetch(`${API_BASE_URL}/customer`)
//       if (!response.ok) {
//         throw new Error("Failed to fetch customers")
//       }
//       const data = await response.json()
//       setCustomers(data.data)
//       setError(null)
//     } catch (err) {
//       setError(err instanceof Error ? err.message : "An unexpected error occurred")
//       toast.error("Failed to fetch customers. Please try again.")
//     } finally {
//       setIsLoading(false)
//     }
//   }

//   useEffect(() => {
//     fetchCustomers()
//   }, []) //Added dependency array to fix the lint error

//   const filteredCustomers = customers.filter(
//     (customer: Customer) =>
//       customer.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       customer.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       customer.mobile?.toLowerCase().includes(searchTerm.toLowerCase()),
//   )

//   const handleRefresh = () => {
//     fetchCustomers()
//   }

//   const handleDeleteClick = (customer: Customer) => {
//     setCustomerToDelete(customer)
//   }

//   const handleDeleteConfirm = async () => {
//     if (!customerToDelete) return

//     setIsDeleting(true)
//     try {
//       const response = await fetch(`${API_BASE_URL}/customer/${customerToDelete.id}`, {
//         method: "DELETE",
//       })

//       if (!response.ok) {
//         throw new Error("Failed to delete customer")
//       }

//       toast.success(`${customerToDelete.name} has been successfully deleted.`)

//       fetchCustomers()
//     } catch (error) {
//       toast.error("Failed to delete customer. Please try again.")
//     } finally {
//       setIsDeleting(false)
//       setCustomerToDelete(null)
//     }
//   }

//   const handleDeleteCancel = () => {
//     setCustomerToDelete(null)
//   }

//   const handleAttachmentClick = (customerId: string) => {
//     setSelectedCustomerId(customerId)
//     setIsAttaching(true)
//   }

//   const handleAttachmentUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
//     if (!selectedCustomerId || !event.target.files || event.target.files.length === 0) return

//     const file = event.target.files[0]
//     const formData = new FormData()
//     formData.append("file", file)

//     try {
//       setIsAttaching(true)
//       const response = await fetch(`${API_BASE_URL}/customer/${selectedCustomerId}/attachments`, {
//         method: "POST",
//         body: formData,
//       })

//       if (!response.ok) {
//         throw new Error("Failed to upload attachment")
//       }

//       toast.success("Attachment uploaded successfully")
//       // Optionally refresh customer data to show updated attachments
//       fetchCustomers()
//     } catch (error) {
//       toast.error("Failed to upload attachment. Please try again.")
//     } finally {
//       setIsAttaching(false)
//       setSelectedCustomerId(null)
//     }
//   }

//   if (isLoading) {
//     return (
//       <div className="flex justify-center items-center h-[50vh]">
//         <Loader2 className="h-8 w-8 animate-spin text-primary" />
//         <span className="ml-2">Loading customers...</span>
//       </div>
//     )
//   }

//   return (
//     <>
//       <Card className="shadow-sm">
//         <CardHeader className="pb-3">
//           <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
//             <div>
//               <CardTitle className="text-2xl font-bold">Customers List</CardTitle>
//               <CardDescription>Manage and view all customer information</CardDescription>
//             </div>
//             <div className="flex items-center gap-2">
//               <Button onClick={() => router.push("/admin/customer/create")} size="sm" className="gap-1">
//                 <Plus className="h-4 w-4" />
//                 Create Customer
//               </Button>
//               <Button onClick={handleRefresh} variant="outline" size="sm" className="gap-1">
//                 <RefreshCw className="h-4 w-4" />
//                 Refresh
//               </Button>
//             </div>
//           </div>
//         </CardHeader>
//         <CardContent>
//           <div className="mb-4 relative">
//             <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
//             <Input
//               placeholder="Search customers..."
//               value={searchTerm}
//               onChange={(e) => setSearchTerm(e.target.value)}
//               className="pl-9 max-w-md"
//             />
//           </div>

//           {error ? (
//             <div className="bg-destructive/10 p-4 rounded-md text-destructive">
//               <p className="font-medium">Failed to load customers</p>
//               <p className="text-sm">{error || "Please try again later"}</p>
//             </div>
//           ) : filteredCustomers.length === 0 ? (
//             <div className="text-center py-8 text-muted-foreground">
//               {searchTerm ? "No customers match your search" : "No customers found"}
//             </div>
//           ) : (
//             <div className="rounded-md border overflow-hidden">
//               <Table>
//                 <TableHeader>
//                   <TableRow>
//                     <TableHead>Name</TableHead>
//                     <TableHead>Email</TableHead>
//                     <TableHead>Mobile</TableHead>
//                     <TableHead className="text-right">Actions</TableHead>
//                   </TableRow>
//                 </TableHeader>
//                 <TableBody>
//                   {filteredCustomers.map((customer: Customer) => (
//                     <TableRow key={customer.id}>
//                       <TableCell className="font-medium">{customer.name || "—"}</TableCell>
//                       <TableCell>{customer.email || "—"}</TableCell>
//                       <TableCell>{customer.mobile || "—"}</TableCell>
//                       <TableCell className="text-right">
//                         <div className="flex justify-end items-center space-x-2">
//                           <Link href={`/admin/customer/${customer.id}`} className="text-primary hover:text-primary/80">
//                             <Eye className="h-4 w-4" />
//                           </Link>
//                           <Button
//                             variant="ghost"
//                             size="icon"
//                             className="h-8 w-8 text-blue-600 hover:text-blue-800"
//                             onClick={() => router.push(`/admin/customer/${customer.id}/edit`)}
//                           >
//                             <Pencil className="h-4 w-4" />
//                           </Button>
                         
//                           <Button
//                             variant="ghost"
//                             size="icon"
//                             className="h-8 w-8 text-destructive hover:text-destructive/90"
//                             onClick={() => handleDeleteClick(customer)}
//                           >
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

//       <AlertDialog open={!!customerToDelete} onOpenChange={(open) => !open && handleDeleteCancel()}>
//         <AlertDialogContent>
//           <AlertDialogHeader>
//             <AlertDialogTitle>Are you sure?</AlertDialogTitle>
//             <AlertDialogDescription>
//               This will delete the customer {customerToDelete?.name}. This action cannot be undone.
//             </AlertDialogDescription>
//           </AlertDialogHeader>
//           <AlertDialogFooter>
//             <AlertDialogCancel disabled={isDeleting}>Cancel</AlertDialogCancel>
//             <AlertDialogAction
//               onClick={handleDeleteConfirm}
//               disabled={isDeleting}
//               className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
//             >
//               {isDeleting ? (
//                 <>
//                   <Loader2 className="mr-2 h-4 w-4 animate-spin" />
//                   Deleting...
//                 </>
//               ) : (
//                 "Delete"
//               )}
//             </AlertDialogAction>
//           </AlertDialogFooter>
//         </AlertDialogContent>
//       </AlertDialog>

//       {/* Attachment Upload Dialog */}
//       <AlertDialog open={isAttaching} onOpenChange={(open) => !open && setIsAttaching(false)}>
//         <AlertDialogContent>
//           <AlertDialogHeader>
//             <AlertDialogTitle>Upload Attachment</AlertDialogTitle>
//             <AlertDialogDescription>Select a file to attach to this customer record.</AlertDialogDescription>
//           </AlertDialogHeader>
//           <div className="py-4">
//             <Input type="file" onChange={handleAttachmentUpload} className="cursor-pointer" />
//           </div>
//           <AlertDialogFooter>
//             <AlertDialogCancel disabled={isAttaching}>Cancel</AlertDialogCancel>
//           </AlertDialogFooter>
//         </AlertDialogContent>
//       </AlertDialog>
//     </>
//   )
// }















// "use client"

// import type React from "react"

// import { useState, useEffect } from "react"
// import { Loader2, Search, RefreshCw, Trash2, Pencil, Eye, Plus } from "lucide-react"
// import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
// import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
// import { Input } from "@/components/ui/input"
// import { Button } from "@/components/ui/button"
// import {
//   AlertDialog,
//   AlertDialogAction,
//   AlertDialogCancel,
//   AlertDialogContent,
//   AlertDialogDescription,
//   AlertDialogFooter,
//   AlertDialogHeader,
//   AlertDialogTitle,
// } from "@/components/ui/alert-dialog"
// import { toast } from "@/components/ui/toast"
// import Link from "next/link"
// import type { Customer } from "@/components/admin/customer/customer.type"
// import { useRouter } from "next/navigation"

// const API_BASE_URL = "https://server.networkpcb.com"

// export default function CustomerList() {
//   const router = useRouter()
//   const [customers, setCustomers] = useState<Customer[]>([])
//   const [isLoading, setIsLoading] = useState(true)
//   const [error, setError] = useState<string | null>(null)
//   const [searchTerm, setSearchTerm] = useState("")
//   const [isDeleting, setIsDeleting] = useState(false)
//   const [customerToDelete, setCustomerToDelete] = useState<Customer | null>(null)
//   const [isAttaching, setIsAttaching] = useState(false)
//   const [selectedCustomerId, setSelectedCustomerId] = useState<string | null>(null)

//   const fetchCustomers = async () => {
//     setIsLoading(true)
//     try {
//       const response = await fetch(`${API_BASE_URL}/customer`)
//       if (!response.ok) {
//         throw new Error("Failed to fetch customers")
//       }
//       const data = await response.json()
//       setCustomers(data.data)
//       setError(null)
//     } catch (err) {
//       setError(err instanceof Error ? err.message : "An unexpected error occurred")
//       toast.error("Failed to fetch customers. Please try again.")
//     } finally {
//       setIsLoading(false)
//     }
//   }

//   useEffect(() => {
//     fetchCustomers()
//   }, []) //Added dependency array to fix the lint error

//   const filteredCustomers = customers.filter(
//     (customer: Customer) =>
//       customer.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       customer.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       customer.mobile?.toLowerCase().includes(searchTerm.toLowerCase()),
//   )

//   const handleRefresh = () => {
//     fetchCustomers()
//   }

//   const handleDeleteClick = (customer: Customer) => {
//     setCustomerToDelete(customer)
//   }

//   const handleDeleteConfirm = async () => {
//     if (!customerToDelete) return

//     setIsDeleting(true)
//     try {
//       const response = await fetch(`${API_BASE_URL}/customer/${customerToDelete.id}`, {
//         method: "DELETE",
//       })

//       if (!response.ok) {
//         throw new Error("Failed to delete customer")
//       }

//       toast.success(`${customerToDelete.name} has been successfully deleted.`)

//       fetchCustomers()
//     } catch (error) {
//       toast.error("Failed to delete customer. Please try again.")
//     } finally {
//       setIsDeleting(false)
//       setCustomerToDelete(null)
//     }
//   }

//   const handleDeleteCancel = () => {
//     setCustomerToDelete(null)
//   }

//   const handleAttachmentClick = (customerId: string) => {
//     setSelectedCustomerId(customerId)
//     setIsAttaching(true)
//   }

//   const handleAttachmentUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
//     if (!selectedCustomerId || !event.target.files || event.target.files.length === 0) return

//     const file = event.target.files[0]
//     const formData = new FormData()
//     formData.append("file", file)

//     try {
//       setIsAttaching(true)
//       const response = await fetch(`${API_BASE_URL}/customer/${selectedCustomerId}/attachments`, {
//         method: "POST",
//         body: formData,
//       })

//       if (!response.ok) {
//         throw new Error("Failed to upload attachment")
//       }

//       toast.success("Attachment uploaded successfully")
//       // Optionally refresh customer data to show updated attachments
//       fetchCustomers()
//     } catch (error) {
//       toast.error("Failed to upload attachment. Please try again.")
//     } finally {
//       setIsAttaching(false)
//       setSelectedCustomerId(null)
//     }
//   }

//   if (isLoading) {
//     return (
//       <div className="flex justify-center items-center h-[50vh]">
//         <Loader2 className="h-8 w-8 animate-spin text-primary" />
//         <span className="ml-2">Loading customers...</span>
//       </div>
//     )
//   }

//   return (
//     <>
//       <Card className="shadow-sm">
//         <CardHeader className="pb-3">
//           <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
//             <div>
//               <CardTitle className="text-2xl font-bold">Customers List</CardTitle>
//               <CardDescription>Manage and view all customer information</CardDescription>
//             </div>
//             <div className="flex items-center gap-2">
//               <Button onClick={() => router.push("/admin/customer/create")} size="sm" className="gap-1">
//                 <Plus className="h-4 w-4" />
//                 Create Customer
//               </Button>
//               <Button onClick={handleRefresh} variant="outline" size="sm" className="gap-1 hidden sm:inline-flex">
//                 <RefreshCw className="h-4 w-4" />
//                 Refresh
//               </Button>
//             </div>
//           </div>
//         </CardHeader>
//         <CardContent className="px-4 sm:px-6">
//           <div className="mb-4 relative">
//             <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
//             <Input
//               placeholder="Search customers..."
//               value={searchTerm}
//               onChange={(e) => setSearchTerm(e.target.value)}
//               className="pl-9 max-w-md"
//             />
//           </div>

//           {error ? (
//             <div className="bg-destructive/10 p-4 rounded-md text-destructive">
//               <p className="font-medium">Failed to load customers</p>
//               <p className="text-sm">{error || "Please try again later"}</p>
//             </div>
//           ) : filteredCustomers.length === 0 ? (
//             <div className="text-center py-8 text-muted-foreground">
//               {searchTerm ? "No customers match your search" : "No customers found"}
//             </div>
//           ) : (
//             <div className="rounded-md border overflow-x-auto">
//               <Table className="min-w-full">
//                 <TableHeader>
//                   <TableRow>
//                     <TableHead className="w-1/4">Name</TableHead>
//                     <TableHead className="w-1/3">Email</TableHead>
//                     <TableHead className="w-1/6">Mobile</TableHead>
//                     <TableHead className="text-right w-1/6">Actions</TableHead>
//                   </TableRow>
//                 </TableHeader>
//                 <TableBody>
//                   {filteredCustomers.map((customer: Customer) => (
//                     <TableRow key={customer.id}>
//                       <TableCell className="font-medium">{customer.name || "—"}</TableCell>
//                       <TableCell>{customer.email || "—"}</TableCell>
//                       <TableCell>{customer.mobile || "—"}</TableCell>
//                       <TableCell className="text-right">
//                         <div className="flex justify-end items-center space-x-2 md:space-x-3">
//                           <Link href={`/admin/customer/${customer.id}`} className="text-primary hover:text-primary/80">
//                             <Eye className="h-4 w-4" />
//                           </Link>
//                           <Button
//                             variant="ghost"
//                             size="icon"
//                             className="h-8 w-8 md:h-9 md:w-9 text-blue-600 hover:text-blue-800"
//                             onClick={() => router.push(`/admin/customer/${customer.id}/edit`)}
//                           >
//                             <Pencil className="h-4 w-4" />
//                           </Button>

//                           <Button
//                             variant="ghost"
//                             size="icon"
//                             className="h-8 w-8 md:h-9 md:w-9 text-destructive hover:text-destructive/90"
//                             onClick={() => handleDeleteClick(customer)}
//                           >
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

//       <AlertDialog open={!!customerToDelete} onOpenChange={(open) => !open && handleDeleteCancel()}>
//         <AlertDialogContent>
//           <AlertDialogHeader>
//             <AlertDialogTitle>Are you sure?</AlertDialogTitle>
//             <AlertDialogDescription>
//               This will delete the customer {customerToDelete?.name}. This action cannot be undone.
//             </AlertDialogDescription>
//           </AlertDialogHeader>
//           <AlertDialogFooter>
//             <AlertDialogCancel disabled={isDeleting}>Cancel</AlertDialogCancel>
//             <AlertDialogAction
//               onClick={handleDeleteConfirm}
//               disabled={isDeleting}
//               className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
//             >
//               {isDeleting ? (
//                 <>
//                   <Loader2 className="mr-2 h-4 w-4 animate-spin" />
//                   Deleting...
//                 </>
//               ) : (
//                 "Delete"
//               )}
//             </AlertDialogAction>
//           </AlertDialogFooter>
//         </AlertDialogContent>
//       </AlertDialog>

//       {/* Attachment Upload Dialog */}
//       <AlertDialog open={isAttaching} onOpenChange={(open) => !open && setIsAttaching(false)}>
//         <AlertDialogContent>
//           <AlertDialogHeader>
//             <AlertDialogTitle>Upload Attachment</AlertDialogTitle>
//             <AlertDialogDescription>Select a file to attach to this customer record.</AlertDialogDescription>
//           </AlertDialogHeader>
//           <div className="py-4">
//             <Input type="file" onChange={handleAttachmentUpload} className="cursor-pointer" />
//           </div>
//           <AlertDialogFooter>
//             <AlertDialogCancel disabled={isAttaching}>Cancel</AlertDialogCancel>
//           </AlertDialogFooter>
//         </AlertDialogContent>
//       </AlertDialog>
//     </>
//   )
// }

















// "use client"

// import type React from "react"

// import { useState, useEffect } from "react"
// import { Loader2, Search, RefreshCw, Trash2, Pencil, Eye, Plus } from "lucide-react"
// import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
// import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
// import { Input } from "@/components/ui/input"
// import { Button } from "@/components/ui/button"
// import {
//   AlertDialog,
//   AlertDialogAction,
//   AlertDialogCancel,
//   AlertDialogContent,
//   AlertDialogDescription,
//   AlertDialogFooter,
//   AlertDialogHeader,
//   AlertDialogTitle,
// } from "@/components/ui/alert-dialog"
// import { toast } from "@/components/ui/toast"
// import Link from "next/link"
// import type { Customer } from "@/components/admin/customer/customer.type"
// import { useRouter } from "next/navigation"

// const API_BASE_URL = "https://server.networkpcb.com"

// export default function CustomerList() {
//   const router = useRouter()
//   const [customers, setCustomers] = useState<Customer[]>([])
//   const [isLoading, setIsLoading] = useState(true)
//   const [error, setError] = useState<string | null>(null)
//   const [searchTerm, setSearchTerm] = useState("")
//   const [isDeleting, setIsDeleting] = useState(false)
//   const [customerToDelete, setCustomerToDelete] = useState<Customer | null>(null)
//   const [isAttaching, setIsAttaching] = useState(false)
//   const [selectedCustomerId, setSelectedCustomerId] = useState<string | null>(null)

//   const fetchCustomers = async () => {
//     setIsLoading(true)
//     try {
//       const response = await fetch(`${API_BASE_URL}/customer`)
//       if (!response.ok) {
//         throw new Error("Failed to fetch customers")
//       }
//       const data = await response.json()
//       setCustomers(data.data)
//       setError(null)
//     } catch (err) {
//       setError(err instanceof Error ? err.message : "An unexpected error occurred")
//       toast.error("Failed to fetch customers. Please try again.")
//     } finally {
//       setIsLoading(false)
//     }
//   }

//   useEffect(() => {
//     fetchCustomers()
//   }, []) //Added dependency array to fix the lint error

//   const filteredCustomers = customers.filter(
//     (customer: Customer) =>
//       customer.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       customer.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       customer.mobile?.toLowerCase().includes(searchTerm.toLowerCase()),
//   )

//   const handleRefresh = () => {
//     fetchCustomers()
//   }

//   const handleDeleteClick = (customer: Customer) => {
//     setCustomerToDelete(customer)
//   }

//   const handleDeleteConfirm = async () => {
//     if (!customerToDelete) return

//     setIsDeleting(true)
//     try {
//       const response = await fetch(`${API_BASE_URL}/customer/${customerToDelete.id}`, {
//         method: "DELETE",
//       })

//       if (!response.ok) {
//         throw new Error("Failed to delete customer")
//       }

//       toast.success(`${customerToDelete.name} has been successfully deleted.`)

//       fetchCustomers()
//     } catch (error) {
//       toast.error("Failed to delete customer. Please try again.")
//     } finally {
//       setIsDeleting(false)
//       setCustomerToDelete(null)
//     }
//   }

//   const handleDeleteCancel = () => {
//     setCustomerToDelete(null)
//   }

//   const handleAttachmentClick = (customerId: string) => {
//     setSelectedCustomerId(customerId)
//     setIsAttaching(true)
//   }

//   const handleAttachmentUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
//     if (!selectedCustomerId || !event.target.files || event.target.files.length === 0) return

//     const file = event.target.files[0]
//     const formData = new FormData()
//     formData.append("file", file)

//     try {
//       setIsAttaching(true)
//       const response = await fetch(`${API_BASE_URL}/customer/${selectedCustomerId}/attachments`, {
//         method: "POST",
//         body: formData,
//       })

//       if (!response.ok) {
//         throw new Error("Failed to upload attachment")
//       }

//       toast.success("Attachment uploaded successfully")
//       // Optionally refresh customer data to show updated attachments
//       fetchCustomers()
//     } catch (error) {
//       toast.error("Failed to upload attachment. Please try again.")
//     } finally {
//       setIsAttaching(false)
//       setSelectedCustomerId(null)
//     }
//   }

//   if (isLoading) {
//     return (
//       <div className="flex justify-center items-center h-[50vh]">
//         <Loader2 className="h-8 w-8 animate-spin text-primary" />
//         <span className="ml-2">Loading customers...</span>
//       </div>
//     )
//   }

//   return (
//     <>
//       <Card className="shadow-sm">
//         <CardHeader className="pb-3">
//           <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
//             <div>
//               <CardTitle className="text-2xl font-bold">Customers List</CardTitle>
//               <CardDescription>Manage and view all customer information</CardDescription>
//             </div>
//             <div className="flex items-center gap-2">
//               <Button onClick={() => router.push("/admin/customer/create")} size="sm" className="gap-1">
//                 <Plus className="h-4 w-4" />
//                 Create Customer
//               </Button>
//               <Button onClick={handleRefresh} variant="outline" size="sm" className="gap-1 hidden sm:inline-flex">
//                 <RefreshCw className="h-4 w-4" />
//                 Refresh
//               </Button>
//             </div>
//           </div>
//         </CardHeader>
//         <CardContent className="px-4 sm:px-6">
//           <div className="mb-4 relative">
//             <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
//             <Input
//               placeholder="Search customers..."
//               value={searchTerm}
//               onChange={(e) => setSearchTerm(e.target.value)}
//               className="pl-9 max-w-md"
//             />
//           </div>

//           {error ? (
//             <div className="bg-destructive/10 p-4 rounded-md text-destructive">
//               <p className="font-medium">Failed to load customers</p>
//               <p className="text-sm">{error || "Please try again later"}</p>
//             </div>
//           ) : filteredCustomers.length === 0 ? (
//             <div className="text-center py-8 text-muted-foreground">
//               {searchTerm ? "No customers match your search" : "No customers found"}
//             </div>
//           ) : (
//             <div className="rounded-md border overflow-x-auto">
//               <Table className="min-w-full">
//                 <TableHeader>
//                   <TableRow>
//                     <TableHead className="w-1/4">Name</TableHead>
//                     <TableHead className="w-1/3">Email</TableHead>
//                     <TableHead className="w-1/6">Mobile</TableHead>
//                     <TableHead className="w-1/6">Newsletter</TableHead>
//                     <TableHead className="text-right w-1/6">Actions</TableHead>
//                   </TableRow>
//                 </TableHeader>
//                 <TableBody>
//                   {filteredCustomers.map((customer: Customer) => (
//                     <TableRow key={customer.id}>
//                       <TableCell className="font-medium">{customer.name || "—"}</TableCell>
//                       <TableCell>{customer.email || "—"}</TableCell>
//                       <TableCell>{customer.mobile || "—"}</TableCell>
//                       <TableCell>
//                         {customer.newsletter ? (
//                           <span className="inline-flex items-center">
//                             Subscribed
//                           </span>
//                         ) : (
//                           <span className="text-gray-500 ">—</span>
//                         )}
//                       </TableCell>
//                       <TableCell className="text-right">
//                         <div className="flex justify-end items-center space-x-2 md:space-x-3">
//                           <Link href={`/admin/customer/${customer.id}`} className="text-primary hover:text-primary/80">
//                             <Eye className="h-4 w-4" />
//                           </Link>
//                           <Button
//                             variant="ghost"
//                             size="icon"
//                             className="h-8 w-8 md:h-9 md:w-9 text-blue-600 hover:text-blue-800"
//                             onClick={() => router.push(`/admin/customer/${customer.id}/edit`)}
//                           >
//                             <Pencil className="h-4 w-4" />
//                           </Button>

//                           <Button
//                             variant="ghost"
//                             size="icon"
//                             className="h-8 w-8 md:h-9 md:w-9 text-destructive hover:text-destructive/90"
//                             onClick={() => handleDeleteClick(customer)}
//                           >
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

//       <AlertDialog open={!!customerToDelete} onOpenChange={(open) => !open && handleDeleteCancel()}>
//         <AlertDialogContent>
//           <AlertDialogHeader>
//             <AlertDialogTitle>Are you sure?</AlertDialogTitle>
//             <AlertDialogDescription>
//               This will delete the customer {customerToDelete?.name}. This action cannot be undone.
//             </AlertDialogDescription>
//           </AlertDialogHeader>
//           <AlertDialogFooter>
//             <AlertDialogCancel disabled={isDeleting}>Cancel</AlertDialogCancel>
//             <AlertDialogAction
//               onClick={handleDeleteConfirm}
//               disabled={isDeleting}
//               className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
//             >
//               {isDeleting ? (
//                 <>
//                   <Loader2 className="mr-2 h-4 w-4 animate-spin" />
//                   Deleting...
//                 </>
//               ) : (
//                 "Delete"
//               )}
//             </AlertDialogAction>
//           </AlertDialogFooter>
//         </AlertDialogContent>
//       </AlertDialog>

//       {/* Attachment Upload Dialog */}
//       <AlertDialog open={isAttaching} onOpenChange={(open) => !open && setIsAttaching(false)}>
//         <AlertDialogContent>
//           <AlertDialogHeader>
//             <AlertDialogTitle>Upload Attachment</AlertDialogTitle>
//             <AlertDialogDescription>Select a file to attach to this customer record.</AlertDialogDescription>
//           </AlertDialogHeader>
//           <div className="py-4">
//             <Input type="file" onChange={handleAttachmentUpload} className="cursor-pointer" />
//           </div>
//           <AlertDialogFooter>
//             <AlertDialogCancel disabled={isAttaching}>Cancel</AlertDialogCancel>
//           </AlertDialogFooter>
//         </AlertDialogContent>
//       </AlertDialog>
//     </>
//   )
// }

















"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Loader2, Search, RefreshCw, Trash2, Pencil, Eye, Plus, ChevronLeft, ChevronRight } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { toast } from "@/components/ui/toast"
import Link from "next/link"
import type { Customer } from "@/components/admin/customer/customer.type"
import { useRouter } from "next/navigation"

const API_BASE_URL = "https://server.networkpcb.com"

export default function CustomerList() {
  const router = useRouter()
  const [customers, setCustomers] = useState<Customer[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [isDeleting, setIsDeleting] = useState(false)
  const [customerToDelete, setCustomerToDelete] = useState<Customer | null>(null)
  const [isAttaching, setIsAttaching] = useState(false)
  const [selectedCustomerId, setSelectedCustomerId] = useState<string | null>(null)
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 10 // Fixed at 10 items per page

  const fetchCustomers = async () => {
    setIsLoading(true)
    try {
      const response = await fetch(`${API_BASE_URL}/customer`)
      if (!response.ok) {
        throw new Error("Failed to fetch customers")
      }
      const data = await response.json()
      setCustomers(data.data)
      setError(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : "An unexpected error occurred")
      toast.error("Failed to fetch customers. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchCustomers()
  }, []) //Added dependency array to fix the lint error

  const filteredCustomers = customers.filter(
    (customer: Customer) =>
      customer.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.mobile?.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const handleRefresh = () => {
    fetchCustomers()
  }

  const handleDeleteClick = (customer: Customer) => {
    setCustomerToDelete(customer)
  }

  const handleDeleteConfirm = async () => {
    if (!customerToDelete) return

    setIsDeleting(true)
    try {
      const response = await fetch(`${API_BASE_URL}/customer/${customerToDelete.id}`, {
        method: "DELETE",
      })

      if (!response.ok) {
        throw new Error("Failed to delete customer")
      }

      toast.success(`${customerToDelete.name} has been successfully deleted.`)

      fetchCustomers()
    } catch (error) {
      toast.error("Failed to delete customer. Please try again.")
    } finally {
      setIsDeleting(false)
      setCustomerToDelete(null)
    }
  }

  const handleDeleteCancel = () => {
    setCustomerToDelete(null)
  }

  const handleAttachmentClick = (customerId: string) => {
    setSelectedCustomerId(customerId)
    setIsAttaching(true)
  }

  const handleAttachmentUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    if (!selectedCustomerId || !event.target.files || event.target.files.length === 0) return

    const file = event.target.files[0]
    const formData = new FormData()
    formData.append("file", file)

    try {
      setIsAttaching(true)
      const response = await fetch(`${API_BASE_URL}/customer/${selectedCustomerId}/attachments`, {
        method: "POST",
        body: formData,
      })

      if (!response.ok) {
        throw new Error("Failed to upload attachment")
      }

      toast.success("Attachment uploaded successfully")
      // Optionally refresh customer data to show updated attachments
      fetchCustomers()
    } catch (error) {
      toast.error("Failed to upload attachment. Please try again.")
    } finally {
      setIsAttaching(false)
      setSelectedCustomerId(null)
    }
  }

  useEffect(() => {
    setCurrentPage(1)
  }, [searchTerm])

  // Pagination logic
  const indexOfLastItem = currentPage * itemsPerPage
  const indexOfFirstItem = indexOfLastItem - itemsPerPage
  const currentItems = filteredCustomers.slice(indexOfFirstItem, indexOfLastItem)
  const totalPages = Math.ceil(filteredCustomers.length / itemsPerPage)

  const getPageNumbers = () => {
    const pagesPerGroup = 4 // Number of pages to show in a group
    const result = []

    // When clicking on page 4, we want to show pages 4, 5, 6, 7
    // So we need to make the current page the first page of its group
    let startPage

    // If current page is a multiple of pagesPerGroup, it should be the first page of the next group
    if (currentPage % pagesPerGroup === 0) {
      startPage = currentPage
    } else {
      // Otherwise, find the first page of the current group
      startPage = Math.floor((currentPage - 1) / pagesPerGroup) * pagesPerGroup + 1
    }

    const endPage = Math.min(startPage + pagesPerGroup - 1, totalPages)

    // Add first page if we're not in the first group
    if (startPage > 1) {
      result.push(1)
      // Add ellipsis if there's a gap
      if (startPage > 2) {
        result.push("ellipsis-start")
      }
    }

    // Add pages for the current group
    for (let i = startPage; i <= endPage; i++) {
      result.push(i)
    }

    // Add ellipsis and last page if there are more groups after this one
    if (endPage < totalPages) {
      if (endPage < totalPages - 1) {
        result.push("ellipsis-end")
      }
      if (endPage !== totalPages) {
        result.push(totalPages)
      }
    }

    return result
  }

  // Update the paginate function to ensure it updates the page correctly
  const paginate = (pageNumber: number) => {
    if (pageNumber > 0 && pageNumber <= totalPages) {
      setCurrentPage(pageNumber)
    }
  }

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-[50vh]">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <span className="ml-2">Loading customers...</span>
      </div>
    )
  }

  return (
    <>
      <Card className="shadow-sm">
        <CardHeader className="pb-3">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <CardTitle className="text-2xl font-bold">Customers List</CardTitle>
              <CardDescription>Manage and view all customer information</CardDescription>
            </div>
            <div className="flex items-center gap-2">
              <Button onClick={() => router.push("/admin/customer/create")} size="sm" className="gap-1">
                <Plus className="h-4 w-4" />
                Create Customer
              </Button>
              <Button onClick={handleRefresh} variant="outline" size="sm" className="gap-1 hidden sm:inline-flex">
                <RefreshCw className="h-4 w-4" />
                Refresh
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="px-4 sm:px-6">
          <div className="mb-4 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search customers..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 max-w-md"
            />
          </div>

          {error ? (
            <div className="bg-destructive/10 p-4 rounded-md text-destructive">
              <p className="font-medium">Failed to load customers</p>
              <p className="text-sm">{error || "Please try again later"}</p>
            </div>
          ) : filteredCustomers.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              {searchTerm ? "No customers match your search" : "No customers found"}
            </div>
          ) : (
            <div className="rounded-md border overflow-x-auto">
              <Table className="min-w-full">
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-1/4">Name</TableHead>
                    <TableHead className="w-1/3">Email</TableHead>
                    <TableHead className="w-1/6">Mobile</TableHead>
                    <TableHead className="w-1/6">Newsletter</TableHead>
                    <TableHead className="text-right w-1/6">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {currentItems.map((customer: Customer) => (
                    <TableRow key={customer.id}>
                      <TableCell className="font-medium">{customer.name || "—"}</TableCell>
                      <TableCell>{customer.email || "N/A"}</TableCell>
                      <TableCell>{customer.mobile || "N/A"}</TableCell>
                      <TableCell>
                        {customer.newsletter ? (
                          <span className="inline-flex items-center">Subscribed</span>
                        ) : (
                          <span className="text-gray-500 ">N/A</span>
                        )}
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end items-center space-x-2 md:space-x-3">
                          <Link href={`/admin/customer/${customer.id}`} className="text-primary hover:text-primary/80">
                            <Eye className="h-4 w-4" />
                          </Link>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 md:h-9 md:w-9 text-blue-600 hover:text-blue-800"
                            onClick={() => router.push(`/admin/customer/${customer.id}/edit`)}
                          >
                            <Pencil className="h-4 w-4" />
                          </Button>

                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 md:h-9 md:w-9 text-destructive hover:text-destructive/90"
                            onClick={() => handleDeleteClick(customer)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
          {filteredCustomers.length > 0 && (
            <div className="mt-4">
              {/* Pagination info */}
              <div className="text-sm text-muted-foreground text-center mt-2 mb-3">
                Showing {indexOfFirstItem + 1}-{Math.min(indexOfLastItem, filteredCustomers.length)} of{" "}
                {filteredCustomers.length} customers
              </div>

              {/* Pagination controls */}
              {totalPages > 1 && (
                <div className="flex justify-center items-center gap-1 mt-4">
                  <Button
                    variant="outline"
                    size="icon"
                    className="h-8 w-8"
                    onClick={() => paginate(currentPage - 1)}
                    disabled={currentPage === 1}
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </Button>

                  {getPageNumbers().map((page, index) => {
                    if (page === "ellipsis-start" || page === "ellipsis-end") {
                      return (
                        <div key={`ellipsis-${index}`} className="px-2">
                          ...
                        </div>
                      )
                    }

                    return (
                      <Button
                        key={`page-${page}`}
                        variant={currentPage === page ? "default" : "outline"}
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => paginate(page as number)}
                      >
                        {page}
                      </Button>
                    )
                  })}

                  <Button
                    variant="outline"
                    size="icon"
                    className="h-8 w-8"
                    onClick={() => paginate(currentPage + 1)}
                    disabled={currentPage === totalPages}
                  >
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      <AlertDialog open={!!customerToDelete} onOpenChange={(open) => !open && handleDeleteCancel()}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This will delete the customer {customerToDelete?.name}. This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isDeleting}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteConfirm}
              disabled={isDeleting}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              {isDeleting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Deleting...
                </>
              ) : (
                "Delete"
              )}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Attachment Upload Dialog */}
      <AlertDialog open={isAttaching} onOpenChange={(open) => !open && setIsAttaching(false)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Upload Attachment</AlertDialogTitle>
            <AlertDialogDescription>Select a file to attach to this customer record.</AlertDialogDescription>
          </AlertDialogHeader>
          <div className="py-4">
            <Input type="file" onChange={handleAttachmentUpload} className="cursor-pointer" />
          </div>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isAttaching}>Cancel</AlertDialogCancel>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
