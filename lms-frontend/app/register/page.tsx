'use client';

import { FormEvent, useState } from 'react';
import { useRouter } from 'next/navigation';
import { apiFetch } from '@/lib/api';

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState('prem');
  const [email, setEmail] = useState('prem@gmail.com');
  const [password, setPassword] = useState('prem');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await apiFetch('/api/auth/register', {
        method: 'POST',
        body: JSON.stringify({ name, email, password }),
      });
      router.push('/login');
    } catch (err: any) {
      setError(err.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center text-black justify-center bg-gray-50 px-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md border border-gray-100"
      >
        <h1 className="text-2xl font-semibold mb-4">Create your account</h1>
        <p className="text-sm text-gray-500 mb-4">Join as a student to access assigned courses.</p>
        {error && (
          <p className="mb-2 text-red-600 text-sm">
            {error}
          </p>
        )}
        <label className="block mb-2 text-sm">
          Name
          <input
            type="text"
            className="mt-1 w-full border rounded px-2 py-1"
            value={name}
            onChange={e => setName(e.target.value)}
            required
          />
        </label>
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
        <label className="block mb-4 text-sm">
          Password
          <div className="flex items-center gap-2">
            <input
              type={showPassword ? 'text' : 'password'}
              className="mt-1 w-full border rounded px-2 py-1"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
            />
            <button type="button" className="text-sm text-gray-600 mt-1" onClick={() => setShowPassword(s => !s)}>
              {showPassword ? 'Hide' : 'Show'}
            </button>
          </div>
        </label>
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 disabled:opacity-50"
        >
          {loading ? 'Registering...' : 'Create account'}
        </button>

        <div className="mt-4 text-center text-sm text-gray-600">
          Already have an account? <a href="/login" className="text-blue-600">Log in</a>
        </div>
      </form>
    </div>
  );
}
