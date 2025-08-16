import NextAuth from "next-auth"
import GitHub from "next-auth/providers/github"

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    GitHub({
      clientId: process.env.GITHUB_ID!,       // ✅ updated
      clientSecret: process.env.GITHUB_SECRET!, // ✅ updated
    }),
  ],
  secret: process.env.NEXTAUTH_SECRET, // ✅ updated
})
