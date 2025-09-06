 
import { redirect } from "next/navigation"
import { User } from "./user.types"
import { auth } from "./auth"
 

export async function protectRoute(): Promise<{ user: User }> {
  const session = await auth()

  if (!session || !session.user) {
    redirect("/auth/signin")
  }

  return { user: session.user }
}

