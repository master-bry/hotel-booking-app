import { db } from '@/lib/prisma';
import DashboardCards from '@/components/DashboardCards';

export default async function AdminDashboard() {
  const [users, rooms, bookings] = await Promise.all([
    db.user.count(),
    db.room.count(),
    db.booking.count(),
  ]);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-8">Admin Dashboard</h1>
      <DashboardCards users={users} rooms={rooms} bookings={bookings} />
      
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
        <RecentBookings />
        <RecentUsers />
      </div>
    </div>
  );
}

async function RecentBookings() {
  const bookings = await db.booking.findMany({
    take: 5,
    orderBy: { createdAt: 'desc' },
    include: { user: true, room: true },
  });

  return (
    <div className="bg-white p-6 rounded-lg shadow">
      <h2 className="text-xl font-semibold mb-4">Recent Bookings</h2>
      {/* Render bookings */}
    </div>
  );
}

async function RecentUsers() {
  const users = await db.user.findMany({
    take: 5,
    orderBy: { createdAt: 'desc' },
  });

  return (
    <div className="bg-white p-6 rounded-lg shadow">
      <h2 className="text-xl font-semibold mb-4">Recent Users</h2>
      {/* Render users */}
    </div>
  );
}