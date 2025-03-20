// // "use client"

// // import type React from "react"

// // import { useState } from "react"
// // import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
// // import { Button } from "@/components/ui/button"
// // import { Input } from "@/components/ui/input"
// // import { Label } from "@/components/ui/label"
// // import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

// // // interface User {
// // //   id: string
// // //   name: string
// // //   email: string
// // //   role: string
// // // }



// // interface User {
// //     id: string
// //     name: string
// //     email: string
// //     role: string
// //     username: string
// //     fullname: string
// //     createdAt: string
// //     updatedAt: string
// //     roleId: string
// //     mobile: string
// //     userType: string
// //     isActive: boolean
// //   }
  

// // interface UserEditFormProps {
// //   user: User
// //   onSubmit: (userData: Partial<User>) => void
// //   onCancel: () => void
// // }

// // export function UserEditForm({ user, onSubmit, onCancel }: UserEditFormProps) {
// //   const [name, setName] = useState(user.name)
// //   const [email, setEmail] = useState(user.email)
// //   const [role, setRole] = useState(user.role)

// //   const handleSubmit = (e: React.FormEvent) => {
// //     e.preventDefault()
// //     onSubmit({ name, email, role })
// //   }

// //   return (
// //     <Dialog open={true} onOpenChange={onCancel}>
// //       <DialogContent>
// //         <DialogHeader>
// //           <DialogTitle>Edit User</DialogTitle>
// //         </DialogHeader>
// //         <form onSubmit={handleSubmit} className="space-y-4">
// //           <div>
// //             <Label htmlFor="name">Name</Label>
// //             <Input id="name" value={name} onChange={(e) => setName(e.target.value)} required />
// //           </div>
// //           <div>
// //             <Label htmlFor="email">Email</Label>
// //             <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
// //           </div>
// //           <div>
// //             <Label htmlFor="role">Role</Label>
// //             <Select value={role} onValueChange={setRole} required>
// //               <SelectTrigger>
// //                 <SelectValue placeholder="Select a role" />
// //               </SelectTrigger>
// //               <SelectContent>
// //                 <SelectItem value="user">User</SelectItem>
// //                 <SelectItem value="admin">Admin</SelectItem>
// //               </SelectContent>
// //             </Select>
// //           </div>
// //           <div className="flex justify-end space-x-2">
// //             <Button type="button" variant="outline" onClick={onCancel}>
// //               Cancel
// //             </Button>
// //             <Button type="submit">Update User</Button>
// //           </div>
// //         </form>
// //       </DialogContent>
// //     </Dialog>
// //   )
// // }















// "use client"

// import type React from "react"

// import { useState } from "react"
// import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
// import { Button } from "@/components/ui/button"
// import { Input } from "@/components/ui/input"
// import { Label } from "@/components/ui/label"
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

// interface User {
//   id: string
//   name: string
//   email: string
//   role: string
//   username: string
//   fullname: string
//   createdAt: string
//   updatedAt: string
//   roleId: string
//   mobile: string
//   userType: string
//   isActive: boolean
// }

// interface UserEditFormProps {
//   user: User
//   onSubmit: (userData: Partial<User>) => void
//   onCancel: () => void
// }

// export function UserEditForm({ user, onSubmit, onCancel }: UserEditFormProps) {
//   const [name, setName] = useState(user.name)
//   const [email, setEmail] = useState(user.email)
//   const [role, setRole] = useState(user.role)

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault()
//     onSubmit({ name, email, role })
//   }

//   return (
//     <Dialog open={true} onOpenChange={onCancel}>
//       <DialogContent className="sm:max-w-md w-[calc(100%-2rem)] p-4 sm:p-6">
//         <DialogHeader className="mb-4 sm:mb-6">
//           <DialogTitle className="text-lg sm:text-xl font-semibold">Edit User</DialogTitle>
//         </DialogHeader>
//         <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
//           <div className="space-y-2">
//             <Label htmlFor="name" className="text-sm sm:text-base">
//               Name
//             </Label>
//             <Input id="name" value={name} onChange={(e) => setName(e.target.value)} required className="h-9 sm:h-10" />
//           </div>
//           <div className="space-y-2">
//             <Label htmlFor="email" className="text-sm sm:text-base">
//               Email
//             </Label>
//             <Input
//               id="email"
//               type="email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               required
//               className="h-9 sm:h-10"
//             />
//           </div>
//           <div className="space-y-2">
//             <Label htmlFor="role" className="text-sm sm:text-base">
//               Role
//             </Label>
//             <Select value={role} onValueChange={setRole} required>
//               <SelectTrigger className="h-9 sm:h-10">
//                 <SelectValue placeholder="Select a role" />
//               </SelectTrigger>
//               <SelectContent>
//                 <SelectItem value="user">User</SelectItem>
//                 <SelectItem value="admin">Admin</SelectItem>
//               </SelectContent>
//             </Select>
//           </div>
//           <div className="flex justify-end space-x-2 pt-2 sm:pt-4">
//             <Button
//               type="button"
//               variant="outline"
//               onClick={onCancel}
//               className="h-9 sm:h-10 px-3 sm:px-4 text-sm sm:text-base"
//             >
//               Cancel
//             </Button>
//             <Button type="submit" className="h-9 sm:h-10 px-3 sm:px-4 text-sm sm:text-base">
//               Update User
//             </Button>
//           </div>
//         </form>
//       </DialogContent>
//     </Dialog>
//   )
// }




















"use client"

import type React from "react"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface User {
  id: string
  name: string
  email: string
  role: string
  username: string
  fullname: string
  createdAt: string
  updatedAt: string
  roleId: string
  mobile: string
  userType: string
  isActive: boolean
}

interface UserEditFormProps {
  user: User
  onSubmit: (userData: Partial<User>) => void
  onCancel: () => void
}

export function UserEditForm({ user, onSubmit, onCancel }: UserEditFormProps) {
  const [name, setName] = useState(user.name)
  const [email, setEmail] = useState(user.email)
  const [role, setRole] = useState(user.role)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit({ name, email, role })
  }

  return (
    <Dialog open={true} onOpenChange={onCancel}>
      <DialogContent className="sm:max-w-md w-[calc(100%-2rem)] p-4 sm:p-6">
        <DialogHeader className="mb-4 sm:mb-6">
          <DialogTitle className="text-lg sm:text-xl font-semibold">Edit User</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-sm sm:text-base">
              Name
            </Label>
            <Input id="name" value={name} onChange={(e) => setName(e.target.value)} required className="h-9 sm:h-10" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email" className="text-sm sm:text-base">
              Email
            </Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="h-9 sm:h-10"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="role" className="text-sm sm:text-base">
              Role
            </Label>
            <Select value={role} onValueChange={setRole} required>
              <SelectTrigger className="h-9 sm:h-10">
                <SelectValue placeholder="Select a role" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="user">User</SelectItem>
                <SelectItem value="admin">Admin</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex justify-end space-x-2 pt-2 sm:pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={onCancel}
              className="h-9 sm:h-10 px-3 sm:px-4 text-sm sm:text-base"
            >
              Cancel
            </Button>
            <Button type="submit" className="h-9 sm:h-10 px-3 sm:px-4 text-sm sm:text-base">
              Update User
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}

