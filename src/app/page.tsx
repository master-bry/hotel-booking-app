"use client";

import { useState } from 'react';
import RoomList from '@/components/RoomList';
import RoomFilter from '@/components/RoomFilter';
import BookingForm from '@/components/BookingForm';
import ActivityList from '@/components/ActivityList';
import BookingHistory from '@/components/BookingHistory';

export interface Room {
  id: number;
  name: string;
  price: number;
  size: string;
  amenities: string[];
  type: 'Single' | 'Double' | 'Suite';
}

export interface Activity {
  id: number;
  name: string;
  date: string;
  description: string;
}

export interface Booking {
  id: number;
  roomId: number;
  roomName: string;
  checkIn: string;
  checkOut: string;
  totalPrice: number;
  status: 'Confirmed' | 'Pending' | 'Cancelled';
}

const mockRooms: Room[] = [
  { id: 1, name: 'Deluxe Single', price: 100, size: '20 sqm', amenities: ['WiFi', 'TV', 'Minibar'], type: 'Single' },
  { id: 2, name: 'Executive Double', price: 150, size: '30 sqm', amenities: ['WiFi', 'Balcony', 'Jacuzzi'], type: 'Double' },
  { id: 3, name: 'Luxury Suite', price: 250, size: '50 sqm', amenities: ['WiFi', 'Balcony', 'Minibar', 'Jacuzzi'], type: 'Suite' },
];

const mockActivities: Activity[] = [
  { id: 1, name: 'Wine Tasting', date: '2025-08-20', description: 'Exclusive wine tasting event.' },
  { id: 2, name: 'Spa Day', date: '2025-08-22', description: 'Relax with our premium spa services.' },
];

const mockBookings: Booking[] = [
  { id: 1, roomId: 1, roomName: 'Deluxe Single', checkIn: '2025-08-10', checkOut: '2025-08-12', totalPrice: 200, status: 'Confirmed' },
];

export default function Home() {
  const [filteredRooms, setFilteredRooms] = useState<Room[]>(mockRooms);
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);

  // Mock AI suggestion based on user preferences
  const getAISuggestions = (userPreferences: string[]) => {
    const suggestions = mockActivities.filter(activity =>
      userPreferences.some(pref => activity.description.toLowerCase().includes(pref.toLowerCase()))
    );
    return suggestions.length > 0 ? suggestions : mockActivities; // Fallback to all activities
  };

  const userPreferences = ['wine', 'relaxation']; // Mock user preferences
  const aiSuggestions = getAISuggestions(userPreferences);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-4xl font-bold text-center text-blue-600 mb-8">Hotel Booking App</h1>

      {/* Room Filtering */}
      <RoomFilter rooms={mockRooms} setFilteredRooms={setFilteredRooms} />

      {/* Room Listings */}
      <RoomList rooms={filteredRooms} onSelectRoom={setSelectedRoom} />

      {/* Booking Form */}
      {selectedRoom && (
        <div className="mt-8">
          <h2 className="text-2xl font-semibold mb-4">Book {selectedRoom.name}</h2>
          <BookingForm room={selectedRoom} />
        </div>
      )}

      {/* Activity Display */}
      <div className="mt-8">
        <h2 className="text-2xl font-semibold mb-4">Upcoming Activities</h2>
        <ActivityList activities={mockActivities} />
      </div>

      {/* AI Activity Suggestions */}
      <div className="mt-8">
        <h2 className="text-2xl font-semibold mb-4">AI Suggested Activities</h2>
        <ActivityList activities={aiSuggestions} />
      </div>

      {/* Booking History */}
      <div className="mt-8">
        <h2 className="text-2xl font-semibold mb-4">Your Booking History</h2>
        <BookingHistory bookings={mockBookings} />
      </div>
    </div>
  );
}