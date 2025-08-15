import { db } from '@/lib/prisma';
import bcrypt from 'bcryptjs';
import crypto from 'crypto';
import { sendEmail } from '@/lib/utils/email';
import { z } from 'zod';

// Validation Schemas
const LoginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6)
});

const RegisterSchema = LoginSchema.extend({
  name: z.string().min(2)
});

const PasswordResetSchema = z.object({
  token: z.string(),
  password: z.string().min(6),
  confirmPassword: z.string()
}).refine(data => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"]
});

// Types
export type LoginData = z.infer<typeof LoginSchema>;
export type RegisterData = z.infer<typeof RegisterSchema>;
export type PasswordResetData = z.infer<typeof PasswordResetSchema>;

interface AuthResponse {
  success?: boolean;
  error?: string;
  fieldErrors?: Record<string, string[]>;
}

export async function loginUser(data: LoginData): Promise<AuthResponse> {
  try {
    const validatedData = LoginSchema.parse(data);
    const user = await db.user.findUnique({ 
      where: { email: validatedData.email } 
    });

    if (!user) return { error: "Invalid credentials" };

    const isValid = await bcrypt.compare(validatedData.password, user.password);
    if (!isValid) return { error: "Invalid credentials" };

    return { success: true };
  } catch (error) {
    if (error instanceof z.ZodError) {
      return { fieldErrors: error.flatten().fieldErrors };
    }
    return { error: "An error occurred" };
  }
}

export async function registerUser(data: RegisterData): Promise<AuthResponse> {
  try {
    const validatedData = RegisterSchema.parse(data);
    const existingUser = await db.user.findUnique({
      where: { email: validatedData.email }
    });

    if (existingUser) {
      return { 
        error: "Email already exists",
        fieldErrors: { email: ["Email already registered"] }
      };
    }

    const hashedPassword = await bcrypt.hash(validatedData.password, 10);
    const verificationToken = crypto.randomBytes(32).toString('hex');

    await db.user.create({
      data: {
        name: validatedData.name,
        email: validatedData.email,
        password: hashedPassword,
        emailVerificationToken: verificationToken,
        role: 'user'
      }
    });

    await sendEmail({
      to: validatedData.email,
      subject: "Verify Your Email",
      html: `Click <a href="${process.env.NEXTAUTH_URL}/auth/verify?token=${verificationToken}">here</a> to verify your email.`
    });

    return { success: true };
  } catch (error) {
    if (error instanceof z.ZodError) {
      return { fieldErrors: error.flatten().fieldErrors };
    }
    return { error: "An error occurred" };
  }
}