"use client";

import { useState } from 'react';
import { Room } from '@/app/page';

interface RoomFilterProps {
  rooms: Room[];
  setFilteredRooms: (rooms: Room[]) => void;
}

const RoomFilter: React.FC<RoomFilterProps> = ({ rooms, setFilteredRooms }) => {
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 500]);
  const [amenities, setAmenities] = useState<string[]>([]);
  const [roomType, setRoomType] = useState<string>('');

  const handleFilter = () => {
    const filtered = rooms.filter(room => {
      const matchesPrice = room.price >= priceRange[0] && room.price <= priceRange[1];
      const matchesAmenities = amenities.length === 0 || amenities.every(amenity => room.amenities.includes(amenity));
      const matchesType = roomType === '' || room.type === roomType;
      return matchesPrice && matchesAmenities && matchesType;
    });
    setFilteredRooms(filtered);
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md mb-8">
      <h2 className="text-xl font-semibold mb-4">Filter Rooms</h2>
      <div className="flex flex-col gap-4">
        <div>
          <label className="block text-gray-700">Price Range ($):</label>
          <input
            type="number"
            value={priceRange[0]}
            onChange={e => setPriceRange([Number(e.target.value), priceRange[1]])}
            className="border rounded p-2"
            placeholder="Min Price"
          />
          <input
            type="number"
            value={priceRange[1]}
            onChange={e => setPriceRange([priceRange[0], Number(e.target.value)])}
            className="border rounded p-2 ml-2"
            placeholder="Max Price"
          />
        </div>
        <div>
          <label className="block text-gray-700">Amenities:</label>
          {['WiFi', 'TV', 'Minibar', 'Balcony', 'Jacuzzi'].map(amenity => (
            <label key={amenity} className="inline-flex items-center mr-4">
              <input
                type="checkbox"
                value={amenity}
                onChange={e => {
                  if (e.target.checked) {
                    setAmenities([...amenities, amenity]);
                  } else {
                    setAmenities(amenities.filter(a => a !== amenity));
                  }
                }}
                className="mr-2"
              />
              {amenity}
            </label>
          ))}
        </div>
        <div>
          <label className="block text-gray-700">Room Type:</label>
          <select
            value={roomType}
            onChange={e => setRoomType(e.target.value)}
            className="border rounded p-2"
          >
            <option value="">All</option>
            <option value="Single">Single</option>
            <option value="Double">Double</option>
            <option value="Suite">Suite</option>
          </select>
        </div>
        <button
          onClick={handleFilter}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Apply Filters
        </button>
      </div>
    </div>
  );
};

export default RoomFilter;