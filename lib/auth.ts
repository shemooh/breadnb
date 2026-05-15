import { NextAuthOptions } from 'next-auth'
import CredentialsProvider from 'next-auth/providers/credentials'

export const authOptions: NextAuthOptions = {
  secret: process.env.NEXTAUTH_SECRET,
  session: { strategy: 'jwt', maxAge: 60 * 60 * 8 }, // 8 hours
  pages: {
    signIn: '/dashboard/login',
  },
  providers: [
    CredentialsProvider({
      name: 'credentials',
      credentials: {
        username: { label: 'Username', type: 'text' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        const adminUsername = process.env.DASHBOARD_USERNAME
        const adminPassword = process.env.DASHBOARD_PASSWORD

        if (!credentials?.username || !credentials?.password) return null
        if (
          credentials.username === adminUsername &&
          credentials.password === adminPassword
        ) {
          return { id: '1', name: 'Admin', email: 'admin@breadnb.com' }
        }
        return null
      },
    }),
  ],
  callbacks: {
    async jwt({ token }) { return token },
    async session({ session }) { return session },
  },
}
