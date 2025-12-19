'use client';

import { useEffect, useState } from 'react';
import { apiFetch } from '@/lib/api';
import { getToken, getUser, clearAuth } from '@/lib/authStorage';
import { useRouter } from 'next/navigation';

interface Course {
  id: number;
  title: string;
  description: string;
}

export default function StudentDashboard() {
  const router = useRouter();
  const [courses, setCourses] = useState<Course[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [user, setUser] = useState<any | null>(null);

  useEffect(() => {
    const u = getUser();
    setUser(u);
    const token = getToken();
    if (!u || u.role !== 'student' || !token) {
      clearAuth();
      router.push('/login');
      return;
    }

    apiFetch('/api/student/courses/my', {}, token)
      .then(setCourses)
      .catch((err: any) => {
        setError(err.data?.message || 'Failed to load courses');
      });
  }, [router]);

  return (
    <div className="min-h-screen p-6 bg-gray-50">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold">Welcome{user?.name ? `, ${user.name}` : ''}</h1>
          <p className="text-sm text-gray-500">Your assigned courses</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            className="px-3 py-1 bg-red-600 text-white rounded"
            onClick={() => {
              clearAuth();
              router.push('/login');
            }}
          >
            Logout
          </button>
        </div>
      </div>
      {error && <p className="text-red-600 mb-2 text-sm">{error}</p>}
      {courses.length === 0 ? (
        <div className="mt-8 text-gray-600">No assigned courses yet.</div>
      ) : (
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {courses.map(c => (
            <li
              key={c.id}
              className="border rounded-lg p-4 bg-white hover:shadow-lg cursor-pointer transition"
              onClick={() => router.push(`/student/courses/${c.id}`)}
              role="button"
              tabIndex={0}
            >
              <div className="font-medium text-lg">{c.title}</div>
              <div className="text-sm text-gray-600 mt-1">{c.description}</div>
              <div className="mt-3 text-xs text-gray-500">Click to view course chapters</div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
    