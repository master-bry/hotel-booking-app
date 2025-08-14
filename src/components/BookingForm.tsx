"use client";

import { useState } from 'react';
import { Room } from '@/app/page';

interface BookingFormProps {
  room: Room;
}

const BookingForm: React.FC<BookingFormProps> = ({ room }) => {
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(1);

  const handleSubmit = () => {
    // Mock payment integration (e.g., Stripe)
    alert(`Booking ${room.name} from ${checkIn} to ${checkOut} for ${guests} guests. Total: $${room.price * (new Date(checkOut).getDate() - new Date(checkIn).getDate())}. Redirecting to payment...`);
    // In a real app, integrate with a payment gateway like Stripe here
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h3 className="text-xl font-bold mb-4">Book {room.name}</h3>
      <div className="flex flex-col gap-4">
        <div>
          <label className="block text-gray-700">Check-In Date:</label>
          <input
            type="date"
            value={checkIn}
            onChange={e => setCheckIn(e.target.value)}
            className="border rounded p-2 w-full"
          />
        </div>
        <div>
          <label className="block text-gray-700">Check-Out Date:</label>
          <input
            type="date"
            value={checkOut}
            onChange={e => setCheckOut(e.target.value)}
            className="border rounded p-2 w-full"
          />
        </div>
        <div>
          <label className="block text-gray-700">Number of Guests:</label>
          <input
            type="number"
            value={guests}
            onChange={e => setGuests(Number(e.target.value))}
            className="border rounded p-2 w-full"
            min="1"
          />
        </div>
        <button
          onClick={handleSubmit}
          className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
        >
          Confirm Booking
        </button>
      </div>
    </div>
  );
};

export default BookingForm;