'use client';

import { FormEvent, useState } from 'react';
import { useRouter } from 'next/navigation';
import { apiFetch } from '@/lib/api';
import { saveAuth } from '@/lib/authStorage';


export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('prem@gmail.com');
  const [password, setPassword] = useState('prem');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [remember, setRemember] = useState(true);
  const [showPassword, setShowPassword] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await apiFetch('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      });

      const { token, user } = res;
      // saveAuth now supports an optional remember flag
      saveAuth(token, user, remember);

      if (user.role === 'student') {
        router.push('/student/dashboard');
      } else if (user.role === 'mentor') {
        router.push('/mentor/dashboard');
      } else if (user.role === 'admin') {
        router.push('/admin/dashboard');
      } else {
        router.push('/');
      }
    } catch (err: any) {
      setError(err.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex text-black items-center justify-center bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded shadow-md w-full max-w-sm"
      >
        <h1 className="text-xl font-semibold mb-4">Login</h1>
        {error && (
          <p className="mb-2 text-red-600 text-sm">
            {error}
          </p>
        )}
        <label className="block mb-2 text-sm">
          Email
          <input
            type="email"
            className="mt-1 w-full border rounded px-2 py-1"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
          />
        </label>
        <label className="block mb-2 text-sm">
          Password
          <div className="flex items-center gap-2">
            <input
              type={showPassword ? 'text' : 'password'}
              className="mt-1 w-full border rounded px-2 py-1"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
            />
            <button
              type="button"
              className="text-sm text-gray-600 ml-2"
              onClick={() => setShowPassword(s => !s)}
            >
              {showPassword ? 'Hide' : 'Show'}
            </button>
          </div>
        </label>

        <div className="flex items-center justify-between mb-4">
          <label className="inline-flex items-center text-sm">
            <input
              type="checkbox"
              className="mr-2"
              checked={remember}
              onChange={e => setRemember(e.target.checked)}
            />
            Remember me
          </label>
          <a className="text-sm text-blue-600" href="/register">Sign up</a>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 disabled:opacity-50"
        >
          {loading ? 'Logging in...' : 'Login'}
        </button>
      </form>
    </div>
  );
}
