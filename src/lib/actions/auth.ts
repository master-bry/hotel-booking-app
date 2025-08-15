'use server';

import { db } from '@/lib/prisma';
import bcrypt from 'bcryptjs';
import { signIn as authSignIn, signOut as authSignOut } from '@/auth';
import { AuthError } from 'next-auth';
import crypto from 'crypto';
import { sendEmail } from '@/lib/utils/email';

export async function signUp(prevState: any, formData: FormData) {
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;
  const name = formData.get('name') as string;

  const existingUser = await db.user.findUnique({ where: { email } });
  if (existingUser) return { error: 'Email already exists' };

  const hashedPassword = await bcrypt.hash(password, 10);
  const token = crypto.randomBytes(32).toString('hex');

  await db.user.create({
    data: {
      email,
      name,
      password: hashedPassword,
      emailVerifToken: token,
      role: 'user',
    },
  });

  await sendEmail({
    to: email,
    subject: 'Verify Your Email',
    html: `Click <a href="${process.env.NEXTAUTH_URL}/auth/verify?token=${token}">here</a> to verify your email.`,
  });

  return { success: true };
}

export async function verifyEmail(token: string) {
  const user = await db.user.findFirst({ where: { emailVerifToken: token } });
  if (!user) return { error: 'Invalid token' };

  await db.user.update({
    where: { id: user.id },
    data: { emailVerifiedAt: new Date(), emailVerifToken: null },
  });

  return { success: true };
}

export async function signIn(prevState: any, formData: FormData) {
  try {
    await authSignIn('credentials', {
      email: formData.get('email'),
      password: formData.get('password'),
      redirectTo: '/dashboard',
    });
  } catch (error) {
    if (error instanceof AuthError) {
      return { error: 'Invalid credentials' };
    }
    throw error;
  }
}

export async function signOut() {
  await authSignOut();
}