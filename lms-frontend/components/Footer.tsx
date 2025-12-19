"use client";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full bg-neutral-900 text-neutral-100 mt-12">
      <div className="max-w-6xl mx-auto px-6 py-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <div className="text-lg font-semibold">Internship LMS</div>
          <div className="text-sm text-neutral-400 mt-1">Learn. Mentor. Certify.</div>
        </div>

        <div>
          <div className="font-medium mb-2">Company</div>
          <ul className="text-sm text-neutral-300 space-y-1">
            <li><Link href="/" className="hover:underline">Home</Link></li>
            <li><Link href="/student/dashboard" className="hover:underline">Students</Link></li>
            <li><Link href="/mentor/dashboard" className="hover:underline">Mentors</Link></li>
            <li><Link href="/admin/dashboard" className="hover:underline">Admin</Link></li>
          </ul>
        </div>

        <div>
          <div className="font-medium mb-2">Contact</div>
          <div className="text-sm text-neutral-300">support@internshiplms.example</div>
          <div className="mt-3 flex gap-3">
            <a href="#" className="w-8 h-8 rounded bg-white/10 flex items-center justify-center">T</a>
            <a href="#" className="w-8 h-8 rounded bg-white/10 flex items-center justify-center">L</a>
            <a href="#" className="w-8 h-8 rounded bg-white/10 flex items-center justify-center">G</a>
          </div>
        </div>
      </div>

      <div className="border-t border-neutral-800 text-center text-sm text-neutral-500 py-4">
        © {new Date().getFullYear()} Internship LMS — All rights reserved.
      </div>
    </footer>
  );
}
