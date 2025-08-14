import { Booking } from '@/app/page';

interface BookingHistoryProps {
  bookings: Booking[];
}

const BookingHistory: React.FC<BookingHistoryProps> = ({ bookings }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      {bookings.length === 0 ? (
        <p className="text-gray-600">No bookings found.</p>
      ) : (
        <div className="space-y-4">
          {bookings.map(booking => (
            <div key={booking.id} className="border-b pb-4">
              <h3 className="text-lg font-semibold">{booking.roomName}</h3>
              <p className="text-gray-600">Check-In: {booking.checkIn}</p>
              <p className="text-gray-600">Check-Out: {booking.checkOut}</p>
              <p className="text-gray-600">Total: ${booking.totalPrice}</p>
              <p className="text-gray-600">Status: {booking.status}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default BookingHistory;