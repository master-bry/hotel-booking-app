"use server";

import { db } from '@/lib/prisma';
import bcrypt from 'bcryptjs';
import crypto from 'crypto';
import nodemailer from 'nodemailer';
import { z } from 'zod';

type AuthFormState = {
  errors?: {
    [key: string]: string[];
  };
  success?: boolean;
  error?: string;
};

export async function signUp(prevState: AuthFormState, formData: FormData): Promise<AuthFormState> {
  const schema = z.object({
    email: z.string().email(),
    password: z.string().min(6),
  });
  
  const data = schema.safeParse(Object.fromEntries(formData));
  
  if (!data.success) {
    return { errors: data.error.flatten().fieldErrors };
  }

  const existingUser = await db.user.findUnique({ where: { email: data.data.email } });
  if (existingUser) return { errors: { email: ['Email already exists'] } };

  const hashedPassword = await bcrypt.hash(data.data.password, 10);
  const token = crypto.randomBytes(32).toString('hex');

  await db.user.create({
    data: {
      email: data.data.email,
      password: hashedPassword,
      emailVerifToken: token,
      role: 'user',
    },
  });

  // Send verification email
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASSWORD,
    },
  });
  
  await transporter.sendMail({
    from: process.env.EMAIL_FROM,
    to: data.data.email,
    subject: 'Verify Your Email',
    html: `<p>Click <a href="http://localhost:3000/verify?token=${token}">here</a> to verify.</p>`,
  });

  return { success: true };
}

export async function verifyEmail(token: string): Promise<AuthFormState> {
  const user = await db.user.findFirst({ where: { emailVerifToken: token } });
  if (!user) return { error: 'Invalid token' };

  await db.user.update({
    where: { id: user.id },
    data: { emailVerifiedAt: new Date(), emailVerifToken: null },
  });

  return { success: true };
}