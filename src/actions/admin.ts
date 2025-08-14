"use server";

import { db } from '@/lib/prisma';
import { z } from 'zod';

type FormState = {
  errors?: {
    [key: string]: string[];
  };
  success?: boolean;
};

export async function addRoom(prevState: FormState, formData: FormData): Promise<FormState> {
  const schema = z.object({
    name: z.string().min(1),
    price: z.number().positive(),
    size: z.string().min(1),
    amenities: z.string().transform(val => val.split(',').map(s => s.trim())),
    type: z.enum(['Single', 'Double', 'Suite']),
  });

  const data = schema.safeParse({
    name: formData.get('name'),
    price: Number(formData.get('price')),
    size: formData.get('size'),
    amenities: formData.get('amenities'),
    type: formData.get('type'),
  });

  if (!data.success) {
    return { errors: data.error.flatten().fieldErrors };
  }

  await db.room.create({
    data: {
      name: data.data.name,
      price: data.data.price,
      size: data.data.size,
      amenities: data.data.amenities,
      type: data.data.type,
    },
  });

  return { success: true };
}

export async function addActivity(prevState: FormState, formData: FormData): Promise<FormState> {
  const schema = z.object({
    name: z.string().min(1),
    date: z.string().min(1),
    description: z.string().min(1),
  });

  const data = schema.safeParse({
    name: formData.get('name'),
    date: formData.get('date'),
    description: formData.get('description'),
  });

  if (!data.success) return { errors: data.error.flatten().fieldErrors };

  await db.activity.create({
    data: {
      name: data.data.name,
      date: data.data.date,
      description: data.data.description,
    },
  });

  return { success: true };
}