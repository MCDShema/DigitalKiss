"use client";

import React from "react";
import Link from "next/link";
import { BookOpen, ArrowRight, Calendar } from "lucide-react";
import { BLOG_POSTS } from "@/data/blogPosts";

export default function BlogSection() {
  const featuredPosts = BLOG_POSTS.slice(0, 3);

  return (
    <section id="blog" className="py-20 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12 border-b border-zinc-800 pb-4">
          <div>
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs font-mono uppercase tracking-widest mb-2">
              <BookOpen size={14} />
              <span>НОВИНИ ТА БЛОГ</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold uppercase tracking-tight text-white">
              Blog &amp; Updates
            </h2>
          </div>
          <Link
            href="/blog"
            className="hidden sm:inline-flex items-center space-x-2 text-xs font-semibold uppercase tracking-wider text-rose-400 hover:text-rose-300 transition-colors"
          >
            <span>Усі статті</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredPosts.map((post) => (
            <article
              key={post.slug}
              className="p-6 rounded-3xl bg-zinc-950/80 border border-zinc-800/80 backdrop-blur-md hover:border-zinc-700 transition-all duration-300 flex flex-col justify-between space-y-6 group hover:-translate-y-1"
            >
              <div className="space-y-4">
                <div className="flex justify-between items-center text-xs">
                  <span className="px-2.5 py-1 rounded-md bg-zinc-900 text-rose-400 border border-rose-500/20 font-mono">
                    {post.category}
                  </span>
                  <span className="flex items-center space-x-1 text-zinc-500">
                    <Calendar size={12} />
                    <span>{post.date}</span>
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white tracking-wide group-hover:text-rose-400 transition-colors">
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </h3>

                <p className="text-zinc-300 text-sm leading-relaxed">
                  {post.excerpt}
                </p>
              </div>

              <div className="pt-4 border-t border-zinc-900 flex items-center justify-between">
                <Link
                  href={`/blog/${post.slug}`}
                  className="text-xs font-bold uppercase tracking-wider text-white hover:text-cyan-400 flex items-center space-x-1 transition-colors"
                >
                  <span>Читати статтю</span>
                  <ArrowRight size={12} />
                </Link>

                <span className="text-[10px] text-zinc-500 font-mono">
                  {post.readTime}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
