'use client';

import { Room } from '@prisma/client';
import { useState, useEffect } from 'react';

interface RoomFilterProps {
  rooms: Room[];
  onFilter?: (filteredRooms: Room[]) => void;
}

interface FilterOptions {
  type: string;
  minPrice: number;
  maxPrice: number;
}

export default function RoomFilter({ rooms, onFilter = () => {} }: RoomFilterProps) {
  const [filters, setFilters] = useState<FilterOptions>({
    type: '',
    minPrice: 0,
    maxPrice: 1000,
  });

  useEffect(() => {
    const filtered = rooms.filter(room => {
      return (
        (filters.type === '' || room.type === filters.type) &&
        room.price >= filters.minPrice &&
        room.price <= filters.maxPrice
      );
    });
    onFilter(filtered);
  }, [filters, rooms, onFilter]);

  return (
    <div className="bg-base-200 p-4 rounded-lg">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="label">Room Type</label>
          <select
            className="select select-bordered w-full"
            value={filters.type}
            onChange={(e) => setFilters({...filters, type: e.target.value})}
          >
            <option value="">All Types</option>
            <option value="Single">Single</option>
            <option value="Double">Double</option>
            <option value="Suite">Suite</option>
          </select>
        </div>

        <div>
          <label className="label">Min Price (${filters.minPrice})</label>
          <input
            type="range"
            min="0"
            max="1000"
            value={filters.minPrice}
            onChange={(e) => setFilters({
              ...filters, 
              minPrice: parseInt(e.target.value)
            })}
            className="range range-primary"
          />
        </div>

        <div>
          <label className="label">Max Price (${filters.maxPrice})</label>
          <input
            type="range"
            min="0"
            max="1000"
            value={filters.maxPrice}
            onChange={(e) => setFilters({
              ...filters, 
              maxPrice: parseInt(e.target.value)
            })}
            className="range range-primary"
          />
        </div>
      </div>
    </div>
  );
}