'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { signOut } from '@/lib/actions/auth';

export default function AdminSidebar() {
  const pathname = usePathname();

  const navItems = [
    { href: '/admin/dashboard', label: 'Dashboard', icon: 'dashboard' },
    { href: '/admin/rooms', label: 'Rooms', icon: 'bed' },
    { href: '/admin/users', label: 'Users', icon: 'users' },
    { href: '/admin/bookings', label: 'Bookings', icon: 'calendar' },
    { href: '/admin/settings', label: 'Settings', icon: 'settings' },
  ];

  return (
    <div className="w-64 bg-gray-800 text-white h-full flex flex-col">
      <div className="p-4 border-b border-gray-700">
        <h1 className="text-xl font-bold">Admin Panel</h1>
      </div>
      
      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className={`flex items-center p-2 rounded-md hover:bg-gray-700 ${
                  pathname === item.href ? 'bg-gray-700' : ''
                }`}
              >
                <span className="mr-3">{item.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      
      <div className="p-4 border-t border-gray-700">
        <button
          onClick={() => signOut()}
          className="w-full flex items-center p-2 rounded-md hover:bg-gray-700"
        >
          <span className="mr-3">Logout</span>
        </button>
      </div>
    </div>
  );
}