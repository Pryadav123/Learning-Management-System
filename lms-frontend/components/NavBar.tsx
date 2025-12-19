"use client";
import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { getUser, clearAuth } from "@/lib/authStorage";

export default function NavBar() {
  const router = useRouter();
  const user = getUser();
  const [open, setOpen] = useState(false);

  function logout() {
    clearAuth();
    router.push("/login");
  }

  return (
    <header className="w-full bg-white border-b shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center gap-4">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-indigo-600 text-white flex items-center justify-center text-lg font-bold">L</div>
              <div className="hidden sm:block">
                <div className="font-semibold text-lg">Internship LMS</div>
                <div className="text-xs text-gray-500">Learn · Mentor · Certify</div>
              </div>
            </Link>
          </div>

          <div className="hidden md:flex md:items-center md:space-x-6">
            <nav aria-label="Primary" className="flex items-center space-x-4">
              <Link href="/student/dashboard" className="text-sm text-gray-700 hover:text-indigo-600">Student</Link>
              <Link href="/mentor/dashboard" className="text-sm text-gray-700 hover:text-indigo-600">Mentor</Link>
              <Link href="/courses" className="text-sm text-gray-700 hover:text-indigo-600">Courses</Link>
            </nav>

            <div className="relative">
              <input
                aria-label="Search courses"
                placeholder="Search courses, mentors..."
                className="w-64 px-3 py-2 border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden md:flex items-center gap-3">
              {user ? (
                <>
                  <Link href="/profile" className="text-sm text-gray-700 hover:text-indigo-600">{user.name}</Link>
                  <button onClick={logout} className="px-3 py-1 bg-indigo-600 text-white rounded-md text-sm">Logout</button>
                </>
              ) : (
                <>
                  <Link href="/login" className="text-sm text-gray-700 hover:text-indigo-600">Login</Link>
                  <Link href="/register" className="px-3 py-1 bg-indigo-600 text-white rounded-md text-sm">Sign up</Link>
                </>
              )}
            </div>

            <button
              onClick={() => setOpen(!open)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="md:hidden inline-flex items-center justify-center p-2 rounded-md text-gray-600 hover:bg-gray-100"
            >
              <span className="sr-only">Open menu</span>
              {open ? (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      <div id="mobile-menu" className={`${open ? "block" : "hidden"} md:hidden border-t`}>
        <div className="px-4 py-3 space-y-2">
          <Link href="/student/dashboard" className="block text-sm text-gray-700">Student</Link>
          <Link href="/mentor/dashboard" className="block text-sm text-gray-700">Mentor</Link>
          <Link href="/courses" className="block text-sm text-gray-700">Courses</Link>
          <div className="pt-2 border-t mt-2">
            {user ? (
              <>
                <Link href="/profile" className="block text-sm text-gray-700">{user.name}</Link>
                <button onClick={logout} className="mt-2 w-full text-left px-3 py-2 bg-indigo-600 text-white rounded-md">Logout</button>
              </>
            ) : (
              <>
                <Link href="/login" className="block text-sm text-gray-700">Login</Link>
                <Link href="/register" className="block mt-2 text-sm text-white bg-indigo-600 px-3 py-2 rounded-md">Sign up</Link>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
