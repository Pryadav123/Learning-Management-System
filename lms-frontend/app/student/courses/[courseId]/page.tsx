"use client";
import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { getToken, getUser } from "@/lib/authStorage";
import { apiFetch } from "@/lib/api";

type Chapter = {
  id: number;
  title: string;
  description?: string;
  order_index: number;
  completed: boolean;
  image_url?: string;
  video_url?: string;
};

export default function CourseViewerPage() {
  const params = useParams();
  const router = useRouter();
  const courseId = params?.courseId as string | undefined;
  const token = getToken();
  const user = getUser();

  const [chapters, setChapters] = useState<Chapter[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [certInfo, setCertInfo] = useState<any | null>(null);

  useEffect(() => {
    if (!user || !token || user.role !== "student") {
      router.replace("/login");
      return;
    }

    if (!courseId) {
      setError("Missing course id");
      return;
    }

    fetchChapters();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [courseId]);

  async function fetchChapters() {
    setLoading(true);
    setError(null);
    try {
      const data = await apiFetch(`/api/student/courses/${courseId}/chapters`, {}, token);
      const arr = Array.isArray(data) ? data : [];
      arr.sort((a: any, b: any) => a.order_index - b.order_index);
      setChapters(arr);
    } catch (err: any) {
      setError(err?.data?.message || String(err));
    } finally {
      setLoading(false);
    }
  }

  const firstIncompleteIndex = (chapters || []).findIndex((c) => !c.completed);

  async function markComplete(chapterId: number) {
    if (!token) return;
    setLoading(true);
    try {
      await apiFetch(`/api/progress/${chapterId}/complete`, { method: "POST" }, token);
      await fetchChapters();
    } catch (err: any) {
      setError(err?.data?.message || String(err));
    } finally {
      setLoading(false);
    }
  }

  async function downloadCertificate() {
    if (!token) return;
    setLoading(true);
    try {
      const data = await apiFetch(`/api/certificates/${courseId}`, {}, token);
      setCertInfo(data);
    } catch (err: any) {
      setError(err?.data?.message || String(err));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-2xl font-bold">Course Chapters</h1>
          <p className="text-sm text-gray-500">Progress through the lessons to earn a certificate.</p>
        </div>
        <div>
          <button className="px-3 py-1 bg-gray-100 rounded" onClick={() => router.push('/student/dashboard')}>Back to dashboard</button>
        </div>
      </div>

      {loading && <div className="mb-4">Loading...</div>}
      {error && <div className="text-red-600 mb-4">{error}</div>}

      {!loading && chapters && (
        <div className="space-y-4">
          {chapters.map((ch, idx) => {
            const isCompleted = ch.completed;
            const isCurrent = idx === firstIncompleteIndex;
            const isLocked = firstIncompleteIndex !== -1 && idx > firstIncompleteIndex;

            return (
              <div
                key={ch.id}
                className={`p-4 border rounded flex items-center justify-between ${isCompleted ? "bg-green-50" : "bg-white"}`}
              >
                <div>
                  <div className="text-lg font-medium">{ch.order_index}. {ch.title}</div>
                  <div className="text-sm text-gray-600">{ch.description}</div>
                </div>

                <div className="flex items-center gap-3">
                  {isCompleted && <span className="text-green-700">Completed</span>}
                  {isLocked && <button className="px-3 py-1 bg-gray-200 text-gray-500 rounded" disabled>Locked</button>}
                  {isCurrent && !isCompleted && (
                    <button
                      className="px-3 py-1 bg-blue-600 text-white rounded"
                      onClick={() => markComplete(ch.id)}
                    >
                      Mark as complete
                    </button>
                  )}
                </div>
              </div>
            );
          })}

          {chapters.length > 0 && chapters.every((c) => c.completed) && (
            <div className="pt-4">
              <button className="px-4 py-2 bg-indigo-600 text-white rounded" onClick={downloadCertificate}>
                Download certificate
              </button>

              {certInfo && (
                <div className="mt-3 text-sm text-gray-700">Certificate: {certInfo.pdf_url || JSON.stringify(certInfo)}</div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
