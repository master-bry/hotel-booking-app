import { db } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';

interface RoomData {
  name: string;
  price: number;
  size: string;
  amenities: string[];
  type: string;
}

export async function createRoom(formData: FormData): Promise<void> {
  const data: RoomData = {
    name: formData.get('name') as string,
    price: parseFloat(formData.get('price') as string),
    size: formData.get('size') as string,
    amenities: (formData.get('amenities') as string).split(',').map(s => s.trim()),
    type: formData.get('type') as string,
  };

  await db.room.create({ data });
  revalidatePath('/admin/rooms');
}

export async function updateRoom(
  id: string, 
  formData: FormData
): Promise<void> {
  const data: RoomData = {
    name: formData.get('name') as string,
    price: parseFloat(formData.get('price') as string),
    size: formData.get('size') as string,
    amenities: (formData.get('amenities') as string).split(',').map(s => s.trim()),
    type: formData.get('type') as string,
  };

  await db.room.update({ 
    where: { id }, 
    data 
  });
  revalidatePath('/admin/rooms');
}