"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";

interface BackHeaderProps {
  title: string;
}

export default function BackHeader({ title }: BackHeaderProps) {
  const router = useRouter();

  return (
    <div className="flex items-center gap-3 py-4 px-4 shadow-sm bg-white border-b">
      <button
        onClick={() => router.back()}
        className="p-1 rounded-full hover:bg-gray-100 transition"
        aria-label="Go back"
      >
        <ArrowLeft className="w-5 h-5 text-blue-800" />
      </button>
      <h2 className="text-lg font-semibold text-blue-900">{title}</h2>
    </div>
  );
}
