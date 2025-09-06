import NextAuth, { DefaultSession, User as AuthUser } from 'next-auth';

export interface User extends AuthUser {
  username: string;
  // Add any other custom properties here
}

declare module "next-auth" {
  interface Session {
    user: User;
  }
}
