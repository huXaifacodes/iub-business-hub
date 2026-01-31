import { useEffect } from "react";
import { X } from "lucide-react";
import { Blog } from "@/types/blog";

interface BlogModalProps {
  blog: Blog;
  onClose: () => void;
}

export default function BlogModal({ blog, onClose }: BlogModalProps) {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center px-4"
      onClick={onClose}
    >
      <div
        className="relative bg-[#0b1220] w-full max-w-3xl rounded-2xl shadow-2xl max-h-[90vh] overflow-y-auto p-6 border border-gray-700"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-white/70 hover:text-white"
        >
          <X size={20} />
        </button>

        <h1 className="text-2xl md:text-3xl font-bold text-white mb-4">
          {blog.title}
        </h1>

        <div className="flex flex-wrap gap-4 text-sm text-gray-400 mb-8">
          <span>By {blog.author}</span>
          <span>{new Date(blog.date).toDateString()}</span>
          {blog.category && (
            <span className="bg-yellow-400/20 text-yellow-400 px-3 py-1 rounded-full text-xs font-semibold">
              {blog.category}
            </span>
          )}
        </div>

        <p className="text-gray-300 whitespace-pre-line leading-relaxed">
          {blog.content}
        </p>
      </div>
    </div>
  );
}
