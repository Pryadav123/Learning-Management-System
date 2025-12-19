"use client";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getToken, getUser } from "@/lib/authStorage";
import { apiFetch } from "@/lib/api";

type Course = { id: number; title: string; description?: string };
type Chapter = { id: number; title: string; description?: string; image_url?: string; video_url?: string; order_index?: number };

export default function MentorDashboard() {
  const router = useRouter();
  const token = getToken();
  const user = getUser();

  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [chapters, setChapters] = useState<Chapter[]>([]);

  const [chTitle, setChTitle] = useState("");
  const [chDescription, setChDescription] = useState("");
  const [chImage, setChImage] = useState("");
  const [chVideo, setChVideo] = useState("");
  const [chOrder, setChOrder] = useState<number>(1);

  const [assignInput, setAssignInput] = useState("");

  useEffect(() => {
    if (!user || !token || user.role !== "mentor") {
      router.replace("/login");
      return;
    }
    fetchCourses();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function fetchCourses() {
    setLoading(true);
    setError(null);
    try {
      const data = await apiFetch(`/api/courses/my`, {}, token);
      setCourses(Array.isArray(data) ? data : []);
    } catch (err: any) {
      setError(err?.data?.message || String(err));
    } finally {
      setLoading(false);
    }
  }

  async function createCourse(e: React.FormEvent) {
    e.preventDefault();
    if (!token) return;
    setLoading(true);
    try {
      await apiFetch(`/api/courses`, { method: "POST", body: JSON.stringify({ title, description }) }, token);
      setTitle("");
      setDescription("");
      await fetchCourses();
    } catch (err: any) {
      setError(err?.data?.message || String(err));
    } finally {
      setLoading(false);
    }
  }

  async function selectCourse(c: Course) {
    setSelectedCourse(c);
    await fetchChapters(c.id);
  }

  async function fetchChapters(courseId: number) {
    setLoading(true);
    setError(null);
    try {
      const data = await apiFetch(`/api/courses/${courseId}/chapters`, {}, token);
      setChapters(Array.isArray(data) ? data : []);
    } catch (err: any) {
      setError(err?.data?.message || String(err));
    } finally {
      setLoading(false);
    }
  }

  async function addChapter(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedCourse || !token) return;
    setLoading(true);
    try {
      await apiFetch(
        `/api/courses/${selectedCourse.id}/chapters`,
        {
          method: "POST",
          body: JSON.stringify({ title: chTitle, description: chDescription, imageUrl: chImage, videoUrl: chVideo, orderIndex: chOrder }),
        },
        token
      );
      setChTitle("");
      setChDescription("");
      setChImage("");
      setChVideo("");
      setChOrder(1);
      await fetchChapters(selectedCourse.id);
    } catch (err: any) {
      setError(err?.data?.message || String(err));
    } finally {
      setLoading(false);
    }
  }

  async function assignStudents(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedCourse || !token) return;
    const ids = assignInput.split(",").map((s) => Number(s.trim())).filter(Boolean);
    setLoading(true);
    try {
      await apiFetch(`/api/courses/${selectedCourse.id}/assign`, { method: "POST", body: JSON.stringify({ studentIds: ids }) }, token);
      setAssignInput("");
    } catch (err: any) {
      setError(err?.data?.message || String(err));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Mentor Dashboard</h1>
        <div className="text-sm text-gray-500">Welcome, {user?.name}</div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="col-span-2 grid grid-cols-2 gap-4">
          <div className="p-4 bg-white rounded-lg shadow"> 
            <div className="text-sm text-gray-500">Your Courses</div>
            <div className="mt-3">
              {courses.length === 0 ? (
                <div className="text-gray-600">No courses yet.</div>
              ) : (
                <ul className="space-y-2">
                  {courses.map(c => (
                    <li key={c.id} className="p-2 border rounded flex justify-between items-center">
                      <div>
                        <div className="font-medium">{c.title}</div>
                        <div className="text-sm text-gray-600">{c.description}</div>
                      </div>
                      <button className="ml-2 px-2 py-1 bg-blue-600 text-white rounded" onClick={() => selectCourse(c)}>Manage</button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          <div className="p-4 bg-white rounded-lg shadow">
            <div className="text-sm text-gray-500">Quick Actions</div>
            <div className="mt-3 flex flex-col gap-2">
              <button onClick={() => router.push('/mentor/dashboard')} className="px-3 py-2 bg-indigo-600 text-white rounded">Create Course</button>
              <button onClick={() => router.push('/mentor/dashboard')} className="px-3 py-2 bg-green-600 text-white rounded">Add Chapter</button>
            </div>
          </div>
        </div>

        <div className="col-span-1 space-y-4">
          <div className="p-4 bg-white rounded-lg shadow">
            <div className="text-sm text-gray-500">Manage Selected</div>
            {selectedCourse ? (
              <div className="mt-3">
                <div className="font-medium">{selectedCourse.title}</div>
                <div className="text-sm text-gray-600">{selectedCourse.description}</div>
              </div>
            ) : (
              <div className="text-gray-600 mt-2">Select a course to manage</div>
            )}
          </div>

          <div className="p-4 bg-white rounded-lg shadow">
            <div className="text-sm text-gray-500">Statistics</div>
            <div className="mt-3 grid grid-cols-2 gap-3">
              <div className="p-3 bg-gray-50 rounded">Courses<br/><strong>{courses.length}</strong></div>
              <div className="p-3 bg-gray-50 rounded">Students<br/><strong>-</strong></div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="col-span-3">
          {loading && <div>Loading...</div>}
          {error && <div className="text-red-600">{error}</div>}

          <div className="p-4 bg-white rounded-lg shadow mt-3">
            <h2 className="font-semibold">Create Course</h2>
            <form onSubmit={createCourse} className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-3">
              <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" className="p-2 border rounded col-span-2" />
              <button className="px-3 py-2 bg-green-600 text-white rounded">Create</button>
              <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Description" className="p-2 border rounded col-span-3" />
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
