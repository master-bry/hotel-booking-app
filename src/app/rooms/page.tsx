import { db } from '@/lib/prisma';
import RoomsClientPage from './RoomsClientPage';

export default async function RoomsPage() {
  const initialRooms = await db.room.findMany();
  return <RoomsClientPage initialRooms={initialRooms} />;
}