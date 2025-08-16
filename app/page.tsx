"use client";

import Image from "next/image";
import Link from "next/link";
import SplashScreen from "./components/SplashScreen";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
// ⬇️ NEW IMPORTS
import { signIn, signOut, useSession } from "next-auth/react";

export default function Home() {
  // ⬇️ NEW: get session
  const { data: session } = useSession();

  return (
    <div className="min-h-screen bg-white">
      {/* Splash Screen */}
      <SplashScreen />

      {/* Header */}
      <header className="bg-blue-900 shadow-md">
        <div className="flex items-center justify-between h-20 px-4">
          {/* Logo */}
          <Image
            src="/logo.png"
            alt="Taskify Logo"
            width={160}
            height={80}
            priority
          />

          {/* Right-side Sheet for Options */}
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" className="text-white hover:text-gray-200">
                Menu
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <SheetHeader>
                <SheetTitle>User Menu</SheetTitle>
                <SheetDescription>
                  Quick access to help and profile.
                </SheetDescription>
              </SheetHeader>
              {/* ⬇️ UPDATED SECTION: Sign in / Sign out */}
              <div className="mt-6 space-y-4">
                {!session ? (
                  // If user is NOT signed in
                  <Button
                    onClick={() => signIn("github")}
                    className="w-full bg-black text-white"
                  >
                    Sign in with GitHub
                  </Button>
                ) : (
                  // If user IS signed in
                  <>
                    <p className="text-sm text-gray-600">
                      Signed in as <br />
                      <span className="font-semibold">
                        {session.user?.name}
                      </span>
                    </p>
                    {session.user?.image && (
                      <Image
                        src={session.user.image}
                        alt="profile"
                        width={48}
                        height={48}
                        className="rounded-full"
                      />
                    )}
                     <Button
                      onClick={() => signOut()}
                      className="w-full bg-red-500 text-white"
                    >
                      Sign out
                    </Button>
                  </>
                )}

                {/* Keep Help button */}
                <Button variant="outline" className="w-full">
                  Help?
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
        </header>


      {/* Main Content */}
      <main className="w-full flex flex-col items-center py-12 px-0">
        <Card className="w-full max-w-7xl p-6 shadow-lg">
          <CardContent className="grid md:grid-cols-2 items-center gap-10">
            {/* Left Image */}
            <div className="flex justify-center">
              <Image
                src="/trackify_pic.svg"
                alt="Taskify Illustration"
                width={500}
                height={500}
                className="w-full h-auto max-w-lg"
              />
            </div>

            {/* Right Text */}
            <div className="flex flex-col justify-center space-y-6 px-6 md:px-0">
              <h2 className="text-4xl md:text-5xl font-bold text-blue-700 leading-snug">
                Manage Tasks
                <br />
                Collaborate Better!
              </h2>
              <p className="text-gray-700 text-lg">
                Welcome to <span className="font-semibold">Taskify</span> — your all-in-one team task manager.
                Plan, assign, and track your tasks with ease.
              </p>

              {/* Buttons */}
              <div className="flex flex-wrap gap-4 mt-4">
                <Link href="/tasks/new">
                  <Button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2">
                    Create Task
                  </Button>
                </Link>
                <Link href="/tasks/list">
                  <Button className="bg-green-600 hover:bg-green-700 text-white px-6 py-2">
                    Task List
                  </Button>
                </Link>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
