"use client";

import Link from 'next/link';
import { useSession, signOut } from 'next-auth/react';
import { Button } from 'daisyui';

const Navbar = () => {
  const { data: session } = useSession();

  return (
    <div className="navbar bg-base-100 shadow-md">
      <div className="flex-1">
        <Link href="/rooms" className="btn btn-ghost normal-case text-xl">Hotel App</Link>
      </div>
      <div className="flex-none gap-2">
        <Link href="/rooms" className="btn btn-ghost">Rooms</Link>
        <Link href="/activities" className="btn btn-ghost">Activities</Link>
        {session ? (
          <>
            {session.user?.role === 'admin' && (
              <Link href="/admin" className="btn btn-ghost">Admin</Link>
            )}
            <Link href="/bookings" className="btn btn-ghost">Bookings</Link>
            <Button onClick={() => signOut()} className="btn btn-primary">
              Logout
            </Button>
          </>
        ) : (
          <>
            <Link href="/login" className="btn btn-ghost">Login</Link>
            <Link href="/signup" className="btn btn-ghost">Signup</Link>
          </>
        )}
      </div>
    </div>
  );
};

export default Navbar;