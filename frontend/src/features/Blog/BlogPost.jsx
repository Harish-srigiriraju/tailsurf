import React, { useMemo } from "react";
import { Link, useParams, Navigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { blogPosts } from "./blogData";
import { Logo } from "../../ui/ui/Logo";

const renderMarkdown = (text) => {
  if (!text) return null;

  const lines = text.split("\n");
  const elements = [];
  let inTable = false;
  let tableRows = [];
  let inList = false;
  let listItems = [];
  let listOrdered = false;

  const flushTable = () => {
    if (tableRows.length < 2) return;
    const headers = tableRows[0].split("|").map(c => c.trim()).filter(Boolean);
    const rows = tableRows.slice(2).map(r => r.split("|").map(c => c.trim()).filter(Boolean));
    elements.push(
      <div key={`table-${elements.length}`} className="overflow-x-auto my-6">
        <table className="w-full text-[14px]">
          <thead>
            <tr className="border-b-2 border-gray-200">
              {headers.map((h, i) => <th key={i} className="text-left px-3 py-2 font-semibold text-gray-700">{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, ri) => (
              <tr key={ri} className="border-b border-gray-100">
                {row.map((cell, ci) => <td key={ci} className="px-3 py-2 text-gray-600">{cell}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
    tableRows = [];
  };

  const flushList = () => {
    if (listItems.length === 0) return;
    const Tag = listOrdered ? "ol" : "ul";
    elements.push(
      <Tag key={`list-${elements.length}`} className={`my-4 space-y-2 ${listOrdered ? "list-decimal" : "list-disc"} list-inside text-[16px] text-gray-700 leading-relaxed`}>
        {listItems.map((item, i) => <li key={i}>{formatInline(item)}</li>)}
      </Tag>
    );
    listItems = [];
  };

  const formatInline = (text) => {
    const parts = [];
    let remaining = text;
    let key = 0;

    while (remaining.length > 0) {
      const boldMatch = remaining.match(/\*\*(.+?)\*\*/);
      const linkMatch = remaining.match(/\[([^\]]+)\]\(([^)]+)\)/);
      const codeMatch = remaining.match(/`([^`]+)`/);

      let firstMatch = null;
      let firstIdx = remaining.length;

      if (boldMatch && boldMatch.index < firstIdx) { firstMatch = "bold"; firstIdx = boldMatch.index; }
      if (linkMatch && linkMatch.index < firstIdx) { firstMatch = "link"; firstIdx = linkMatch.index; }
      if (codeMatch && codeMatch.index < firstIdx) { firstMatch = "code"; firstIdx = codeMatch.index; }

      if (!firstMatch) { parts.push(remaining); break; }

      if (firstIdx > 0) parts.push(remaining.substring(0, firstIdx));

      if (firstMatch === "bold") {
        parts.push(<strong key={key++} className="font-semibold text-gray-900">{boldMatch[1]}</strong>);
        remaining = remaining.substring(firstIdx + boldMatch[0].length);
      } else if (firstMatch === "link") {
        parts.push(<a key={key++} href={linkMatch[2]} className="text-[#43623D] underline" target="_blank" rel="noopener noreferrer">{linkMatch[1]}</a>);
        remaining = remaining.substring(firstIdx + linkMatch[0].length);
      } else if (firstMatch === "code") {
        parts.push(<code key={key++} className="px-1.5 py-0.5 bg-gray-100 rounded text-[13px] font-mono">{codeMatch[1]}</code>);
        remaining = remaining.substring(firstIdx + codeMatch[0].length);
      }
    }

    return parts;
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const trimmed = line.trim();

    if (trimmed.includes("|") && !trimmed.startsWith(">")) {
      if (!inTable) { flushList(); inTable = true; }
      tableRows.push(trimmed);
      continue;
    } else if (inTable) {
      inTable = false;
      flushTable();
    }

    if (trimmed.startsWith("- [ ] ") || trimmed.startsWith("- [x] ")) {
      flushList();
      const checked = trimmed.startsWith("- [x] ");
      const text = trimmed.replace(/^- \[.\] /, "");
      elements.push(
        <label key={`check-${elements.length}`} className="flex items-center gap-2 my-1.5 text-[15px] text-gray-700">
          <input type="checkbox" checked={checked} readOnly className="rounded" />
          {formatInline(text)}
        </label>
      );
      continue;
    }

    if (/^[-*] /.test(trimmed)) {
      if (!inList) { inList = true; listOrdered = false; }
      listItems.push(trimmed.replace(/^[-*] /, ""));
      continue;
    } else if (/^\d+\. /.test(trimmed)) {
      if (!inList) { inList = true; listOrdered = true; }
      listItems.push(trimmed.replace(/^\d+\. /, ""));
      continue;
    } else if (inList) {
      inList = false;
      flushList();
    }

    if (!trimmed) continue;

    if (trimmed.startsWith("## ")) {
      elements.push(<h2 key={`h2-${elements.length}`} className="text-[22px] font-bold text-gray-900 mt-10 mb-4">{trimmed.replace("## ", "")}</h2>);
    } else if (trimmed.startsWith("### ")) {
      elements.push(<h3 key={`h3-${elements.length}`} className="text-[18px] font-bold text-gray-900 mt-8 mb-3">{trimmed.replace("### ", "")}</h3>);
    } else if (trimmed.startsWith("> ")) {
      elements.push(
        <blockquote key={`bq-${elements.length}`} className="border-l-4 border-[#43623D] pl-5 my-6 py-2 text-[15px] text-gray-600 italic bg-gray-50 rounded-r-xl pr-5">
          {formatInline(trimmed.replace("> ", ""))}
        </blockquote>
      );
    } else {
      elements.push(<p key={`p-${elements.length}`} className="text-[16px] text-gray-700 leading-relaxed my-4">{formatInline(trimmed)}</p>);
    }
  }

  if (inTable) flushTable();
  if (inList) flushList();

  return elements;
};

const BlogPost = () => {
  const { slug } = useParams();
  const post = useMemo(() => blogPosts.find(p => p.slug === slug), [slug]);

  if (!post) return <Navigate to="/blog" replace />;

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    author: { "@type": "Organization", name: "Tailsurf" },
    publisher: { "@type": "Organization", name: "Tailsurf", url: "https://www.tailsurf.com" },
    datePublished: post.date,
    mainEntityOfPage: `https://www.tailsurf.com/blog/${post.slug}`,
  };

  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'SF Pro Text', Georgia, serif" }}>
      <Helmet>
        <title>{post.title} — Tailsurf Blog</title>
        <meta name="description" content={post.description} />
        <meta property="og:title" content={post.title} />
        <meta property="og:description" content={post.description} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={`https://www.tailsurf.com/blog/${post.slug}`} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={post.title} />
        <meta name="twitter:description" content={post.description} />
        <link rel="canonical" href={`https://www.tailsurf.com/blog/${post.slug}`} />
        <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
      </Helmet>

      {/* Nav */}
      <nav className="border-b border-gray-100 px-6 py-4">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <Link to="/"><Logo /></Link>
          <div className="flex items-center gap-4">
            <Link to="/blog" className="text-[13px] text-gray-500 hover:text-gray-900 transition">All articles</Link>
            <Link to="/register" className="text-[13px] font-semibold text-white bg-[#43623D] px-4 py-2 rounded-xl hover:bg-[#3a5535] transition">Get your free page</Link>
          </div>
        </div>
      </nav>

      {/* Article */}
      <article className="max-w-3xl mx-auto px-6 pt-12 pb-16">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-[12px] font-semibold text-[#43623D] bg-[#e8f0e6] px-2.5 py-1 rounded-lg">{post.category}</span>
            <span className="text-[13px] text-gray-400">{post.readTime}</span>
          </div>
          <h1 className="text-[34px] font-bold text-gray-900 leading-tight tracking-tight" style={{ fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Display', Inter, sans-serif" }}>{post.title}</h1>
          <p className="text-[17px] text-gray-500 mt-4 leading-relaxed">{post.description}</p>
          <div className="flex items-center gap-3 mt-6 pt-6 border-t border-gray-100">
            <div className="w-8 h-8 rounded-full bg-[#43623D] flex items-center justify-center text-white text-[11px] font-bold">T</div>
            <div>
              <p className="text-[13px] font-medium text-gray-900">{post.author}</p>
              <p className="text-[12px] text-gray-400">{new Date(post.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}</p>
            </div>
          </div>
        </div>

        <div className="prose-tailsurf" style={{ fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', Georgia, serif" }}>
          {renderMarkdown(post.content)}
        </div>

        {/* Tags */}
        <div className="mt-12 pt-6 border-t border-gray-100">
          <div className="flex flex-wrap gap-2">
            {post.tags.map(tag => (
              <span key={tag} className="px-3 py-1 rounded-lg bg-gray-50 text-[12px] text-gray-500">#{tag}</span>
            ))}
          </div>
        </div>
      </article>

      {/* CTA */}
      <div className="bg-[#43623D] py-14 px-6">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-[22px] font-bold text-white mb-3" style={{ fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Display', Inter, sans-serif" }}>Build your pet sitting business with Tailsurf</h2>
          <p className="text-[15px] text-white/70 mb-6">Create your free page in 5 minutes. Add services, collect reviews, and share one link everywhere.</p>
          <Link to="/register" className="inline-block px-6 py-3 rounded-xl text-[14px] font-semibold text-[#43623D] bg-white hover:bg-gray-100 transition">Get started free</Link>
        </div>
      </div>

      {/* More articles */}
      <div className="max-w-3xl mx-auto px-6 py-12">
        <h3 className="text-[18px] font-bold text-gray-900 mb-6" style={{ fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Display', Inter, sans-serif" }}>More articles</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {blogPosts.filter(p => p.slug !== slug).slice(0, 2).map(p => (
            <Link key={p.slug} to={`/blog/${p.slug}`} className="rounded-2xl border border-gray-100 p-5 hover:shadow-md transition group">
              <p className="text-[11px] font-semibold text-[#43623D] mb-2">{p.category}</p>
              <h4 className="text-[15px] font-semibold text-gray-900 group-hover:text-[#43623D] transition">{p.title}</h4>
              <p className="text-[13px] text-gray-400 mt-2">{p.readTime}</p>
            </Link>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-gray-100">
        <div className="max-w-3xl mx-auto flex items-center justify-between text-[12px] text-gray-400">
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

export default BlogPost;
