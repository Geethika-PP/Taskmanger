"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export default function SplashScreen() {
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  if (!showSplash) return null;

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-blue-900">
      {/* Logo with fade + c-shaped rotation */}
      <div className="animate-curveRotate">
        <Image
          src="/logo.png"
          alt="Taskify Logo"
          width={180}
          height={180}
        />
      </div>

      {/* Loading dots (closer spacing) */}
      <div className="mt-2 flex space-x-1.5">
        <span className="w-2.5 h-2.5 bg-white rounded-full animate-bounce delay-0" />
        <span className="w-2.5 h-2.5 bg-white rounded-full animate-bounce delay-150" />
        <span className="w-2.5 h-2.5 bg-white rounded-full animate-bounce delay-300" />
      </div>

      {/* Animations */}
      <style jsx global>{`
        .animate-curveRotate {
          animation: curveRotate 1.2s ease-out;
        }

        @keyframes curveRotate {
          0% {
            opacity: 0;
            transform: translateX(-100px) translateY(40px) rotate(-90deg);
          }
          100% {
            opacity: 1;
            transform: translateX(0) translateY(0) rotate(0deg);
          }
        }

        @keyframes bounce {
          0%, 80%, 100% {
            transform: scale(0);
          }
          40% {
            transform: scale(1);
          }
        }

        .animate-bounce {
          animation: bounce 1.4s infinite ease-in-out;
        }

        .delay-0 {
          animation-delay: 0ms;
        }

        .delay-150 {
          animation-delay: 150ms;
        }

        .delay-300 {
          animation-delay: 300ms;
        }
      `}</style>
    </div>
  );
}
