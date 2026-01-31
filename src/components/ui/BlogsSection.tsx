import { useState } from "react";
import { blogs } from "@/data/blogs";
import { Blog } from "@/types/blog";
import BlogModal from "@/components/ui/BlogModal";
import NoticeBoard from "@/components/ui/NoticeBoard";

const BlogsSection = () => {
  const [selectedBlog, setSelectedBlog] = useState<Blog | null>(null);

  return (
    <section id="blogs" className="container mx-auto px-4 py-16">
      <NoticeBoard />

      <div className="grid md:grid-cols-2 gap-6">
        {blogs.map((blog) => (
          <div
            key={blog.id}
            onClick={() => setSelectedBlog(blog)}
            className="cursor-pointer bg-[#121b2e] border border-gray-700 rounded-xl p-5 hover:border-yellow-400 hover:shadow-lg transition"
          >
            <h3 className="text-lg font-semibold text-white mb-2">{blog.title}</h3>
            <p className="text-sm text-gray-400 mb-3">
              {blog.author} • {new Date(blog.date).toDateString()}
            </p>
            {blog.category && (
              <span className="text-xs bg-yellow-400/20 text-yellow-400 px-3 py-1 rounded-full">
                {blog.category}
              </span>
            )}
          </div>
        ))}
      </div>

      {selectedBlog && <BlogModal blog={selectedBlog} onClose={() => setSelectedBlog(null)} />}
    </section>
  );
};

export default BlogsSection;
