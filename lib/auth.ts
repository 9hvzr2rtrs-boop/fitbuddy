import { PrismaAdapter } from '@next-auth/prisma-adapter';
import { NextAuthOptions } from 'next-auth';
import EmailProvider from 'next-auth/providers/email';
import GoogleProvider from 'next-auth/providers/google';
import { prisma } from './prisma';

export const authOptions: NextAuthOptions = {
  adapter: PrismaAdapter(prisma),
  session: { strategy: 'jwt' },
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID || 'demo-google-id',
      clientSecret: process.env.GOOGLE_CLIENT_SECRET || 'demo-google-secret'
    }),
    EmailProvider({
      server: process.env.EMAIL_SERVER || 'smtp://dev:dev@localhost:1025',
      from: process.env.EMAIL_FROM || 'noreply@fitbuddy.app'
    })
  ],
  pages: {
    signIn: '/auth/signin'
  }
};
