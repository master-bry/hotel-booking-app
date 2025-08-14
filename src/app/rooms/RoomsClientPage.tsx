"use client";

import { useState } from 'react';
import RoomList from '@/components/RoomList';
import RoomFilter from '@/components/RoomFilter';
import BookingForm from '@/components/BookingForm';
import { Room } from '@prisma/client';

interface RoomsClientPageProps {
  initialRooms: Room[];
}

const RoomsClientPage = ({ initialRooms }: RoomsClientPageProps) => {
  const [filteredRooms, setFilteredRooms] = useState<Room[]>(initialRooms);
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-4xl font-bold text-center mb-8">Available Rooms</h1>
      <RoomFilter 
        rooms={initialRooms} 
        setFilteredRooms={setFilteredRooms} 
      />
      <RoomList 
        rooms={filteredRooms}
        onSelectRoom={setSelectedRoom} 
      />
      {selectedRoom && (
        <div className="mt-8">
          <h2 className="text-2xl font-semibold mb-4">Book {selectedRoom.name}</h2>
          <BookingForm room={selectedRoom} />
        </div>
      )}
    </div>
  );
};

export default RoomsClientPage;