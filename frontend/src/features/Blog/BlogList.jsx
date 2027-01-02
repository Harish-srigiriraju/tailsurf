import React from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { blogPosts } from "./blogData";
import { Logo } from "../../ui/ui/Logo";

const CATEGORY_COLORS = {
  Business: { text: "#43623D", bg: "#e8f0e6" },
  Legal: { text: "#655CBC", bg: "#f0edf8" },
  Marketing: { text: "#E8945A", bg: "#fef3e8" },
  Growth: { text: "#3B5AE6", bg: "#e8ecfd" },
};

const BlogList = () => {
  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'SF Pro Text', Inter, sans-serif" }}>
      <Helmet>
        <title>Blog — Tailsurf | Pet Sitter Business Tips & Insights</title>
        <meta name="description" content="Practical advice for pet sitters: pricing, marketing, client management, insurance, and building a thriving pet care business. Written by pet care professionals." />
        <meta property="og:title" content="Tailsurf Blog — Pet Sitter Business Tips" />
        <meta property="og:description" content="Practical advice for pet sitters: pricing, marketing, client management, and building a thriving pet care business." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.tailsurf.com/blog" />
        <link rel="canonical" href="https://www.tailsurf.com/blog" />
      </Helmet>

      {/* Nav */}
      <nav className="border-b border-gray-100 px-6 py-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <Link to="/"><Logo /></Link>
          <div className="flex items-center gap-4">
            <Link to="/" className="text-[13px] text-gray-500 hover:text-gray-900 transition">Home</Link>
            <Link to="/register" className="text-[13px] font-semibold text-white bg-[#43623D] px-4 py-2 rounded-xl hover:bg-[#3a5535] transition">Get your free page</Link>
          </div>
        </div>
      </nav>

      {/* Header */}
      <div className="max-w-4xl mx-auto px-6 pt-16 pb-10">
        <h1 className="text-[36px] font-bold text-gray-900 tracking-tight">The Tailsurf Blog</h1>
        <p className="text-[17px] text-gray-500 mt-3 max-w-xl">Honest advice for pet sitters building a real business. No fluff, no filler — just what actually works.</p>
      </div>

      {/* Posts */}
      <div className="max-w-4xl mx-auto px-6 pb-20">
        <div className="space-y-6">
          {blogPosts.map((post) => {
            const catColor = CATEGORY_COLORS[post.category] || { text: "#6B7280", bg: "#f3f4f6" };
            return (
              <Link key={post.slug} to={`/blog/${post.slug}`}
                className="block bg-white rounded-2xl border border-gray-100 shadow-[0_2px_8px_rgba(0,0,0,0.04)] hover:shadow-[0_4px_16px_rgba(0,0,0,0.08)] hover:-translate-y-0.5 transition-all duration-200 p-7 group">
                <div className="flex items-center gap-3 mb-3">
                  <span className="px-2.5 py-1 rounded-lg text-[11px] font-semibold" style={{ color: catColor.text, background: catColor.bg }}>{post.category}</span>
                  <span className="text-[12px] text-gray-400">{post.readTime}</span>
                </div>
                <h2 className="text-[20px] font-bold text-gray-900 group-hover:text-[#43623D] transition mb-2">{post.title}</h2>
                <p className="text-[15px] text-gray-500 leading-relaxed">{post.description}</p>
                <div className="flex items-center gap-3 mt-4">
                  <span className="text-[12px] text-gray-400">{new Date(post.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}</span>
                  <span className="text-[12px] text-gray-300">·</span>
                  <span className="text-[12px] text-gray-400">{post.author}</span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* CTA */}
      <div className="bg-[#43623D] py-16 px-6">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-[24px] font-bold text-white mb-3">Ready to build your pet sitting business?</h2>
          <p className="text-[15px] text-white/70 mb-6">Create your free Tailsurf page. List your services, collect reviews, and share one link everywhere.</p>
          <Link to="/register" className="inline-block px-6 py-3 rounded-xl text-[14px] font-semibold text-[#43623D] bg-white hover:bg-gray-100 transition">Get your free page</Link>
        </div>
      </div>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-gray-100">
        <div className="max-w-4xl mx-auto flex items-center justify-between text-[12px] text-gray-400">
          <p>&copy; {new Date().getFullYear()} Tailsurf LLC. All rights reserved.</p>
          <div className="flex gap-4">
            <Link to="/terms" className="hover:text-gray-700 transition">Terms</Link>
            <Link to="/privacy" className="hover:text-gray-700 transition">Privacy</Link>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default BlogList;
