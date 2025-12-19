"use client";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getToken, getUser, clearAuth } from "@/lib/authStorage";
import { apiFetch } from "@/lib/api";

type User = { id: number; name: string; email: string; role: string; is_mentor_approved?: boolean };

export default function AdminDashboard() {
  const router = useRouter();
  const token = getToken();
  const user = getUser();

  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!user || !token || user.role !== "admin") {
      router.replace("/login");
      return;
    }
    fetchUsers();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function fetchUsers() {
    setLoading(true);
    setError(null);
    try {
      const data = await apiFetch(`/api/admin/users`, {}, token);
      setUsers(Array.isArray(data) ? data : []);
    } catch (err: any) {
      setError(err?.data?.message || String(err));
    } finally {
      setLoading(false);
    }
  }

  async function approveMentor(id: number) {
    if (!token) return;
    setLoading(true);
    try {
      await apiFetch(`/api/admin/users/${id}/approve-mentor`, { method: "PUT" }, token);
      await fetchUsers();
    } catch (err: any) {
      setError(err?.data?.message || String(err));
    } finally {
      setLoading(false);
    }
  }

  async function deleteUser(id: number) {
    if (!token) return;
    if (user?.id === id) return;
    setLoading(true);
    try {
      await apiFetch(`/api/admin/users/${id}`, { method: "DELETE" }, token);
      await fetchUsers();
    } catch (err: any) {
      setError(err?.data?.message || String(err));
    } finally {
      setLoading(false);
    }
  }

  function logout() {
    clearAuth();
    router.replace("/login");
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Admin Dashboard</h1>
          <p className="text-sm text-gray-500">Manage users and mentor approvals.</p>
        </div>
        <div className="flex items-center gap-3">
          <input placeholder="Search users..." className="px-3 py-2 border rounded" />
          <button className="px-3 py-1 bg-red-600 text-white rounded" onClick={logout}>Logout</button>
        </div>
      </div>

      {loading && <div>Loading...</div>}
      {error && <div className="text-red-600">{error}</div>}

      <div className="overflow-x-auto">
        <table className="min-w-full border rounded-md overflow-hidden">
          <thead>
            <tr className="bg-gray-100 text-left">
              <th className="p-3 border-b">ID</th>
              <th className="p-3 border-b">Name</th>
              <th className="p-3 border-b">Email</th>
              <th className="p-3 border-b">Role</th>
              <th className="p-3 border-b">Mentor Approved</th>
              <th className="p-3 border-b">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id} className="odd:bg-white even:bg-gray-50">
                <td className="p-3 border-b align-top">{u.id}</td>
                <td className="p-3 border-b align-top">{u.name}</td>
                <td className="p-3 border-b align-top">{u.email}</td>
                <td className="p-3 border-b align-top">{u.role}</td>
                <td className="p-3 border-b align-top">{String(!!u.is_mentor_approved)}</td>
                <td className="p-3 border-b align-top">
                  <div className="flex gap-2">
                    {u.role === "mentor" && !u.is_mentor_approved && (
                      <button className="px-2 py-1 bg-green-600 text-white rounded" onClick={() => approveMentor(u.id)}>Approve</button>
                    )}
                    {user?.id !== u.id && (
                      <button className="px-2 py-1 bg-red-600 text-white rounded" onClick={() => deleteUser(u.id)}>Delete</button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
