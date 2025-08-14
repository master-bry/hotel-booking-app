import { Room } from '@/app/page';

interface RoomListProps {
  rooms: Room[];
  onSelectRoom: (room: Room) => void;
}

const RoomList: React.FC<RoomListProps> = ({ rooms, onSelectRoom }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {rooms.map(room => (
        <div key={room.id} className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-xl font-bold">{room.name}</h3>
          <p className="text-gray-600">Price: ${room.price}/night</p>
          <p className="text-gray-600">Size: {room.size}</p>
          <p className="text-gray-600">Amenities: {room.amenities.join(', ')}</p>
          <p className="text-gray-600">Type: {room.type}</p>
          <button
            onClick={() => onSelectRoom(room)}
            className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            Book Now
          </button>
        </div>
      ))}
    </div>
  );
};

export default RoomList;