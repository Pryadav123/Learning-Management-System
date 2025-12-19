"use client";
import React from "react";

type Props = { title: string; value: string | number; subtitle?: string };

export default function StatsCard({ title, value, subtitle }: Props) {
  return (
    <div className="p-4 bg-white rounded-lg shadow-sm border">
      <div className="text-sm text-gray-500">{title}</div>
      <div className="text-2xl font-semibold mt-2">{value}</div>
      {subtitle && <div className="text-xs text-gray-400 mt-1">{subtitle}</div>}
    </div>
  );
}
