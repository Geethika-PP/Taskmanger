"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

export default function EditTaskPage() {
  const params = useSearchParams();
  const id = params.get("id");
  const router = useRouter();

  const [task, setTask] = useState({
    title: "",
    description: "",
    assignee: "",
    status: "To Do",
  });

  useEffect(() => {
    // Simulated fetch
    setTask({
      title: "Sample Task",
      description: "A task for demo",
      assignee: "Alice",
      status: "In Progress",
    });
  }, [id]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Updated task:", task);
    toast.success("Task updated successfully!");
    setTimeout(() => router.push("/tasks/list"), 1000); // delay for toast to show
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-100 to-blue-50 p-6 flex justify-center items-start">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-xl border border-blue-100">

       

        <h2 className="text-3xl font-bold text-blue-900 mb-8 text-center">Edit Task</h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Title</label>
            <input
              type="text"
              value={task.title}
              onChange={(e) => setTask({ ...task, title: e.target.value })}
              className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none transition"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Description</label>
            <textarea
              value={task.description}
              onChange={(e) => setTask({ ...task, description: e.target.value })}
              className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none transition resize-none"
              rows={4}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Assignee</label>
            <input
              type="text"
              value={task.assignee}
              onChange={(e) => setTask({ ...task, assignee: e.target.value })}
              className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none transition"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Status</label>
            <select
              value={task.status}
              onChange={(e) => setTask({ ...task, status: e.target.value })}
              className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none transition"
              required
            >
              <option value="To Do">To Do</option>
              <option value="In Progress">In Progress</option>
              <option value="Done">Done</option>
            </select>
          </div>

          <div className="text-right pt-4">
            <Button type="submit">Update Task</Button>
          </div>
        </form>
      </div>
    </main>
  );
}


