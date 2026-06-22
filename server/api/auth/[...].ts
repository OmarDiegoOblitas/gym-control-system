import GoogleProvider from 'next-auth/providers/google'
import { NuxtAuthHandler } from '#auth'

export default NuxtAuthHandler({
  secret: process.env.AUTH_SECRET,
  pages: {
    signIn: '/'
  },
  session: {
    strategy: 'jwt'
  },
  providers: [
    // `default` is required by the provider export shape in Nitro runtime.
    // @ts-ignore
    GoogleProvider.default({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      allowDangerousEmailAccountLinking: true
    })
  ],
  callbacks: {
    async jwt({ token, profile }) {
      if (profile && 'picture' in profile) {
        token.picture = (profile as { picture?: string }).picture
      }

      return token
    },
    async session({ session, token }) {
      if (session.user && typeof token.picture === 'string') {
        session.user.image = token.picture
      }

      return session
    }
  }
})
