import { Geist } from 'next/font/google';
import NextAuth from "next-auth";
import Google from "next-auth/providers/google";
import Resend from 'next-auth/providers/resend';
import { PrismaAdapter } from '@auth/prisma-adapter';
import { PrismaClient } from '@prisma/client';
import { adapter } from 'next/dist/server/web/adapter';

const prisma =new PrismaClient();
export const {handlers,signIn,signOut,auth}=NextAuth({
    adapter:PrismaAdapter(prisma),
    providers:[
        Google({
            clientId:process.env.GOOGLE_CLIENT_ID,
            clientSecret:process.env.GOOGLE_CLIENT_SECRET
        }),
        Resend({
            from:"onboarding@resend.dev"
        })
    ]
})