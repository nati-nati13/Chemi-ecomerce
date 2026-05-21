import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import Google from "next-auth/providers/google";
import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/db";
import { UserModel } from "@/models/User";
import { signInSchema } from "@/lib/validators";

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    Credentials({
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const parsed = signInSchema.safeParse(credentials);
        if (!parsed.success) return null;

        await connectDB();
        const user = await UserModel.findOne({ email: parsed.data.email })
          .select("+password")
          .lean<{
            _id: { toString(): string };
            email: string;
            name: string;
            image: string;
            role: string;
            password: string;
          }>();

        if (!user?.password) return null;

        const valid = await bcrypt.compare(parsed.data.password, user.password);
        if (!valid) return null;

        return {
          id: user._id.toString(),
          email: user.email,
          name: user.name || null,
          image: user.image || null,
          role: user.role,
        };
      },
    }),
    ...(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET
      ? [
          Google({
            clientId: process.env.GOOGLE_CLIENT_ID,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET,
          }),
        ]
      : []),
  ],

  callbacks: {
    async signIn({ user, account }) {
      if (account?.provider === "google") {
        try {
          await connectDB();
          await UserModel.findOneAndUpdate(
            { email: user.email },
            {
              $setOnInsert: {
                email: user.email,
                name: user.name,
                image: user.image,
                role: "user",
                emailVerified: new Date(),
              },
            },
            { upsert: true },
          );
        } catch (e) {
          console.error("OAuth signIn error", e);
          return false;
        }
      }
      return true;
    },

    async jwt({ token, user, account }) {
      if (user && account?.provider === "credentials") {
        token.id = user.id;
        token.role = (user as { role?: string }).role ?? "user";
      } else if (account?.provider === "google" && user?.email) {
        try {
          await connectDB();
          const dbUser = await UserModel.findOne({ email: user.email }).lean<{
            _id: { toString(): string };
            role: string;
          }>();
          if (dbUser) {
            token.id = dbUser._id.toString();
            token.role = dbUser.role ?? "user";
          }
        } catch {
          // non-fatal
        }
      }
      return token;
    },

    session({ session, token }) {
      if (token?.id && session.user) {
        session.user.id = token.id as string;
        (session.user as { role?: string }).role = (token.role as string) ?? "user";
      }
      return session;
    },
  },

  pages: { signIn: "/auth/signin" },
  session: { strategy: "jwt" },
});
