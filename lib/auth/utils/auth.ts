import NextAuth from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials"

import type { NextAuthConfig } from "next-auth"
import { authService } from "../services/authService"

export const authConfig: NextAuthConfig = {
    providers: [
        CredentialsProvider({
            name: "Credentials",
            credentials: {
                username: { label: "Username", type: "text", placeholder: "username" },
                password: { label: "Password", type: "password" },
            },
            async authorize(credentials: any) {
                if (!credentials?.username || !credentials?.password) return null

                return await authService.validateCredentials(credentials.username, credentials.password)
            },
        }),
    ],
    callbacks: {
        async jwt({ token, user }: any) {
            if (user) {
                token.id = user.id
                token.username = user.username
                token.role = user.role
                token.accessToken = user.accessToken
                token.refreshToken = user.refreshToken
            }
            return token
        },
        async session({ session, token }: any) {
            if (token && session.user) {
                session.user.id = token.id as string
                session.user.username = token.username as string
                session.user.role = token.role as string
                session.user.accessToken = token.accessToken as string
                session.user.refreshToken = token.refreshToken as string
            }
            return session
        },
    },
    pages: {
        signIn: "/auth/signin",
        error: "/auth/error",
    },

    trustHost: true,
    secret: process.env.NEXTAUTH_SECRET,
}

export const { handlers, auth, signIn, signOut } = NextAuth(authConfig)

export const { GET, POST } = handlers

