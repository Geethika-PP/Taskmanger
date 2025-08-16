//import { handlers } from "@/auth"  // importing from auth.ts at project root

//export const { GET, POST } = handlers
import NextAuth from "next-auth"
import GithubProvider from "next-auth/providers/github"

const handler = NextAuth({
  providers: [
    GithubProvider({
      clientId: process.env.GITHUB_ID as string,
      clientSecret: process.env.GITHUB_SECRET as string,
    }),
  ],
})

export { handler as GET, handler as POST }

