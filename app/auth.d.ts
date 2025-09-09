import 'next-auth'
import { DefaultSession } from 'next-auth'

declare module 'next-auth' {
  // Extend the built-in session.user type
  interface Session {
    user?: {
      id: string
    } & DefaultSession['user']
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    id: string 
  }
}