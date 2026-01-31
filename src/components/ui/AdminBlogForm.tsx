import { useState } from "react";
import { Blog } from "@/types/blog";

interface AdminBlogFormProps {
  onClose: () => void;
}

export default function AdminBlogForm({ onClose }: AdminBlogFormProps) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState<"Blog" | "Announcement">("Blog");

  const handlePublish = () => {
    if (!title || !content) return;

    const newBlog: Blog = {
      id: Date.now(),
      title,
      content,
      date: new Date().toISOString(),
      author: localStorage.getItem("adminEmail") || "Admin",
      category,
    };

    const existing: Blog[] = JSON.parse(localStorage.getItem("blogs") || "[]");
    localStorage.setItem("blogs", JSON.stringify([newBlog, ...existing]));

    // 🔔 Trigger BlogGrid to reload instantly
    window.dispatchEvent(new Event("blogsUpdated"));

    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-[10000]">
      <div className="bg-[#0b1220] w-full max-w-xl rounded-2xl p-8 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-white text-xl"
        >
          ✕
        </button>

        <h2 className="text-2xl text-white font-bold mb-6">
          Create Blog Post
        </h2>

        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Blog title"
          className="w-full mb-4 px-4 py-3 rounded-lg bg-[#1a2335] text-white outline-none"
        />

        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Blog content"
          rows={6}
          className="w-full mb-4 px-4 py-3 rounded-lg bg-[#1a2335] text-white outline-none"
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value as any)}
          className="w-full mb-6 px-4 py-3 rounded-lg bg-[#1a2335] text-white outline-none"
        >
          <option value="Blog">Blog</option>
          <option value="Announcement">Announcement</option>
        </select>

        <button
          onClick={handlePublish}
          className="w-full bg-yellow-400 text-black py-3 rounded-xl font-semibold"
        >
          Publish
        </button>
      </div>
    </div>
  );
}
