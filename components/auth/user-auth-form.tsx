// "use client"

// import * as React from "react"
// import { signIn } from "next-auth/react"
// import { useRouter } from "next/navigation"
// import { Button } from "@/components/ui/button"
// import { Input } from "@/components/ui/input"
// import { Label } from "@/components/ui/label"
// import { Card } from "@/components/ui/card"
// import { AlertCircle } from "lucide-react"
// import { LoadingDots } from "@/components/auth/loading-dots"
// import { cn } from "@/lib/utils"

// export function UserAuthForm() {
//   const [isLoading, setIsLoading] = React.useState<boolean>(false)
//   const [error, setError] = React.useState<string | null>(null)
//   const router = useRouter()

//   async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
//     event.preventDefault()
//     setIsLoading(true)
//     setError(null)

//     const formData = new FormData(event.currentTarget)
//     const username = formData.get("username") as string
//     const password = formData.get("password") as string

//     try {
//       const result = await signIn("credentials", {
//         username,
//         password,
//         redirect: false,
//       })

//       if (result?.error) {
//         setError("Invalid username or password")
//       } else {
//         router.push("/admin")
//       }
//     } catch (error) {
//       setError("An unexpected error occurred")
//     } finally {
//       setIsLoading(false)
//     }
//   }

//   return (
//     <Card className="p-6 bg-green-50 border-green-200">
//       <form onSubmit={onSubmit} className="space-y-4">
//         <div className="space-y-2">
//           <Label htmlFor="username" className="text-green-700">
//             Username
//           </Label>
//           <Input
//             id="username"
//             name="username"
//             type="text"
//             placeholder="Enter your username"
//             required
//             className="border-green-300 focus:border-green-500 focus:ring-green-500"
//             disabled={isLoading}
//           />
//         </div>
//         <div className="space-y-2">
//           <Label htmlFor="password" className="text-green-700">
//             Password
//           </Label>
//           <Input
//             id="password"
//             name="password"
//             type="password"
//             placeholder="Enter your password"
//             required
//             className="border-green-300 focus:border-green-500 focus:ring-green-500"
//             disabled={isLoading}
//           />
//         </div>
//         {error && (
//           <div className="flex items-center space-x-2 text-red-600 bg-red-50 p-2 rounded">
//             <AlertCircle className="h-5 w-5" />
//             <p className="text-sm">{error}</p>
//           </div>
//         )}
//         <Button
//           type="submit"
//           className={cn(
//             "w-full bg-green-600 hover:bg-green-700 focus:ring-green-500",
//             "transition-all duration-300 ease-in-out",
//             isLoading && "animate-pulse",
//           )}
//           disabled={isLoading}
//         >
//           {isLoading ? (
//             <div className="flex items-center justify-center space-x-2">
//               <LoadingDots />
//               <span>Signing in...</span>
//             </div>
//           ) : (
//             "Sign in"
//           )}
//         </Button>
//       </form>
      
//     </Card>
//   )
// }






"use client"

import * as React from "react"
import { signIn } from "next-auth/react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card } from "@/components/ui/card"
import { AlertCircle, Home } from "lucide-react"
import { LoadingDots } from "@/components/auth/loading-dots"
import { cn } from "@/lib/utils"

export function UserAuthForm() {
  const [isLoading, setIsLoading] = React.useState<boolean>(false)
  const [error, setError] = React.useState<string | null>(null)
  const router = useRouter()

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setIsLoading(true)
    setError(null)

    const formData = new FormData(event.currentTarget)
    const username = formData.get("username") as string
    const password = formData.get("password") as string

    try {
      const result = await signIn("credentials", {
        username,
        password,
        redirect: false,
      })

      if (result?.error) {
        setError("Invalid username or password")
      } else {
        router.push("/admin")
      }
    } catch (error) {
      setError("An unexpected error occurred")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="w-full max-w-md mx-auto">
      <Card className="p-6 bg-green-50 border-green-200 w-full max-w-md mx-auto">
        <form onSubmit={onSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="username" className="text-green-700">
              Username
            </Label>
            <Input
              id="username"
              name="username"
              type="text"
              placeholder="Enter your username"
              required
              className="border-green-300 focus:border-green-500 focus:ring-green-500"
              disabled={isLoading}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password" className="text-green-700">
              Password
            </Label>
            <Input
              id="password"
              name="password"
              type="password"
              placeholder="Enter your password"
              required
              className="border-green-300 focus:border-green-500 focus:ring-green-500"
              disabled={isLoading}
            />
          </div>
          {error && (
            <div className="flex items-center space-x-2 text-red-600 bg-red-50 p-2 rounded">
              <AlertCircle className="h-5 w-5" />
              <p className="text-sm">{error}</p>
            </div>
          )}
          <Button
            type="submit"
            className={cn(
              "w-full bg-green-600 hover:bg-green-700 focus:ring-green-500",
              "transition-all duration-300 ease-in-out",
              isLoading && "animate-pulse",
            )}
            disabled={isLoading}
          >
            {isLoading ? (
              <div className="flex items-center justify-center space-x-2">
                <LoadingDots />
                <span>Signing in...</span>
              </div>
            ) : (
              "Sign in"
            )}
          </Button>
        </form>

        <div className="mt-6">
          <Button
            onClick={() => router.push("/")}
            variant="outline"
            className="w-full border-green-300 text-green-700 hover:bg-green-100"
          >
            <Home className="mr-2 h-4 w-4" />
            Back to Home
          </Button>
        </div>
      </Card>
    </div>
  )
}

