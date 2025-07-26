"use client";

import { useState } from "react";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
	
const mockTasks = [
  {
    id: 1,
    title: "Design Homepage",
    description: "Create a responsive homepage",
    assignee: "Alice",
    status: "To Do",
    createdAt: "2023-06-25",
    updatedAt: "2023-06-25",
    comments: ["Initial task created"],
  },
  {
    id: 2,
    title: "Setup Backend",
    description: "Configure Spring Boot with PostgreSQL",
    assignee: "Bob",
    status: "In Progress",
    createdAt: "2023-06-20",
    updatedAt: "2023-06-22",
    comments: ["Database schema ready"],
  },
];

export default function TaskListPage() {
  const [tasks, setTasks] = useState(mockTasks);
  const [filters, setFilters] = useState({
    status: "",
    assignee: "",
    created: "",
    updated: "",
  });
  const [newComments, setNewComments] = useState<Record<number, string>>({});
  const [editingCommentIndex, setEditingCommentIndex] = useState<Record<number, number | null>>({});
  const [editingCommentText, setEditingCommentText] = useState<Record<number, string>>({});

  const handleCommentChange = (id: number, text: string) => {
    setNewComments((prev) => ({ ...prev, [id]: text }));
  };

  const handleAddComment = (id: number) => {
    const comment = newComments[id]?.trim();
    if (!comment) return;
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, comments: [...task.comments, comment] } : task
      )
    );
    setNewComments((prev) => ({ ...prev, [id]: "" }));
  };

  const handleEditComment = (taskId: number, index: number) => {
    setEditingCommentIndex((prev) => ({ ...prev, [taskId]: index }));
    const originalComment = tasks.find((t) => t.id === taskId)?.comments[index] || "";
    setEditingCommentText((prev) => ({ ...prev, [taskId]: originalComment }));
  };

  const handleSaveEditedComment = (taskId: number) => {
    const index = editingCommentIndex[taskId];
    const updatedText = editingCommentText[taskId];
    if (index === null || index === undefined || !updatedText.trim()) return;

    setTasks((prev) =>
      prev.map((task) => {
        if (task.id !== taskId) return task;
        const updatedComments = [...task.comments];
        updatedComments[index] = updatedText;
        return { ...task, comments: updatedComments };
      })
    );

    setEditingCommentIndex((prev) => ({ ...prev, [taskId]: null }));
    setEditingCommentText((prev) => ({ ...prev, [taskId]: "" }));
  };

  const filteredTasks = tasks.filter((task) => {
    return (
      (!filters.status || task.status === filters.status) &&
      (!filters.assignee || task.assignee.toLowerCase().includes(filters.assignee.toLowerCase())) &&
      (!filters.created || task.createdAt.includes(filters.created)) &&
      (!filters.updated || task.updatedAt.includes(filters.updated))
    );
  });

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-100 to-blue-50 p-6">
      {/* 🔙 Back Navigation */}
      <div className="mb-6">
  <Link href="/">
    <Button variant="outline" className="text-sm">
      ← Back to Home
    </Button>
  </Link>
</div>

      <h2 className="text-4xl font-bold text-blue-900 mb-10 text-center tracking-tight">
        Task List
      </h2>

      {/* 🔍 Filters */}
      <Card className="mb-8">
        <CardContent className="grid gap-6 py-6">
          <div className="grid sm:grid-cols-2 gap-4">
            <Input
              placeholder="Filter by Assignee"
              value={filters.assignee}
              onChange={(e) => setFilters({ ...filters, assignee: e.target.value })}
            />
            <select
              value={filters.status}
              onChange={(e) => setFilters({ ...filters, status: e.target.value })}
              className="border p-2 rounded-md"
            >
              <option value="">All Status</option>
              <option value="To Do">To Do</option>
              <option value="In Progress">In Progress</option>
              <option value="Done">Done</option>
            </select>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <Label>Filter by Created Date</Label>
              <Input
                type="date"
                value={filters.created}
                onChange={(e) => setFilters({ ...filters, created: e.target.value })}
              />
            </div>
            <div>
              <Label>Filter by Updated Date</Label>
              <Input
                type="date"
                value={filters.updated}
                onChange={(e) => setFilters({ ...filters, updated: e.target.value })}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 📝 Task List */}
      {filteredTasks.map((task) => (
        <Card key={task.id} className="mb-6">
          <CardContent className="py-6 space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-2xl font-semibold text-gray-800">{task.title}</h3>
              <Link href={`/tasks/edit/${task.id}`} className="text-blue-600 text-sm hover:underline">
                Edit Task
              </Link>
            </div>

            <p className="text-gray-600">{task.description}</p>

            <div className="text-sm text-gray-700 space-y-1">
              <p><strong>Assignee:</strong> {task.assignee}</p>
              <p><strong>Status:</strong> {task.status}</p>
              <p className="text-gray-500"><strong>Created:</strong> {task.createdAt}</p>
              <p className="text-gray-500"><strong>Updated:</strong> {task.updatedAt}</p>
            </div>

            <Separator />

            <div>
              <h4 className="font-semibold text-gray-700 mb-2">Comments</h4>
              <ul className="space-y-2">
                {task.comments.map((comment, index) => (
                  <li key={index} className="flex items-center gap-2">
                    {editingCommentIndex[task.id] === index ? (
                      <>
                        <Input
                          value={editingCommentText[task.id] || ""}
                          onChange={(e) =>
                            setEditingCommentText((prev) => ({
                              ...prev,
                              [task.id]: e.target.value,
                            }))
                          }
                        />
                        <Button variant="link" onClick={() => handleSaveEditedComment(task.id)}>
                          Save
                        </Button>
                      </>
                    ) : (
                      <>
                        <span className="flex-1">{comment}</span>
                        <Button variant="link" onClick={() => handleEditComment(task.id, index)}>
                          Edit
                        </Button>
                      </>
                    )}
                  </li>
                ))}
              </ul>

              {/* ✍️ Add Comment with Textarea */}
              <div className="flex flex-col gap-2 mt-4">
                <Textarea
                  placeholder="Add a comment"
                  value={newComments[task.id] || ""}
                  onChange={(e) => handleCommentChange(task.id, e.target.value)}
                  className="min-h-[60px]"
                />
                <Button onClick={() => handleAddComment(task.id)} className="self-end">
                  Add
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}

      {/* 🚫 No Tasks */}
      {filteredTasks.length === 0 && (
        <p className="text-center text-gray-600 mt-10 text-lg">No tasks match the filters.</p>
      )}
    </main>
  );
}

