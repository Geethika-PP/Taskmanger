"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";

export default function CreateTaskPage() {
  const [task, setTask] = useState({
    title: "",
    description: "",
    assignee: "",
    status: "To Do",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    comments: [],
  });

  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Task Created:", task);

    toast.success(" Task created successfully!");

    setTimeout(() => {
      router.push("/tasks/list");
    }, 1500); // Let user see the toast before redirect
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-100 to-blue-50 flex flex-col items-center py-12 px-4">
      <Card className="w-full max-w-xl shadow-xl">
        <CardContent className="p-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-3xl font-semibold text-blue-900">Create New Task</h2>
            {/* Back to Home Button */}
            <Link href="/">
              <Button variant="outline">← Back to Home</Button>
            </Link>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <Input
              type="text"
              placeholder="Title"
              value={task.title}
              onChange={(e) => setTask({ ...task, title: e.target.value })}
              required
            />

            <Textarea
              placeholder="Description"
              value={task.description}
              onChange={(e) => setTask({ ...task, description: e.target.value })}
              rows={4}
              required
            />

            <Input
              type="text"
              placeholder="Assignee"
              value={task.assignee}
              onChange={(e) => setTask({ ...task, assignee: e.target.value })}
              required
            />

            <select
              value={task.status}
              onChange={(e) => setTask({ ...task, status: e.target.value })}
              className="w-full p-3 border border-gray-300 rounded-md text-gray-800 focus:ring-2 focus:ring-blue-500"
            >
              <option value="To Do">To Do</option>
              <option value="In Progress">In Progress</option>
              <option value="Done">Done</option>
            </select>

            <Button type="submit" className="w-full">
               Create Task
            </Button>
          </form>
        </CardContent>
      </Card>
    </main>
  );
}


