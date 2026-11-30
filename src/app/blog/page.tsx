import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { BLOG_POSTS } from "@/data/blogPosts";
import { Calendar, Clock, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Блог про IT, веб-розробку, SEO та дизайн | DigitalKiss",
  description:
    "Корисні статті та експертні матеріали від команди DigitalKiss про створення сайтів, мобільних додатків, 3D-анімацію, UI/UX та SEO-просування.",
  alternates: {
    canonical: "/blog",
  },
};

export default function BlogIndexPage() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col">
      <Header />
      <main className="flex-1 pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto w-full">
        <div className="mb-12">
          <Link
            href="/"
            className="text-xs uppercase tracking-widest text-cyan-400 hover:text-cyan-300 font-mono"
          >
            &larr; На головну
          </Link>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white mt-4 mb-3">
            Блог DigitalKiss
          </h1>
          <p className="text-zinc-400 text-base max-w-2xl">
            Експертні статті про сучасну веб-розробку, мобільні додатки, 3D-графіку, UI/UX дизайн та пошукову оптимізацію.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {BLOG_POSTS.map((post) => (
            <article
              key={post.slug}
              className="p-6 rounded-3xl bg-zinc-900/70 border border-zinc-800 hover:border-cyan-500/40 transition-all duration-300 flex flex-col justify-between space-y-6 group"
            >
              <div className="space-y-4">
                <div className="flex justify-between items-center text-xs">
                  <span className="px-2.5 py-1 rounded-md bg-zinc-950 text-cyan-400 border border-cyan-500/20 font-mono">
                    {post.category}
                  </span>
                  <span className="flex items-center space-x-1 text-zinc-500">
                    <Clock size={12} />
                    <span>{post.readTime}</span>
                  </span>
                </div>

                <h2 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors">
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </h2>

                <p className="text-zinc-300 text-sm leading-relaxed">{post.excerpt}</p>
              </div>

              <div className="pt-4 border-t border-zinc-800 flex items-center justify-between">
                <span className="flex items-center space-x-1 text-xs text-zinc-500">
                  <Calendar size={12} />
                  <span>{post.date}</span>
                </span>
                <Link
                  href={`/blog/${post.slug}`}
                  className="text-xs font-bold uppercase tracking-wider text-white hover:text-cyan-400 flex items-center space-x-1 transition-colors"
                >
                  <span>Читати</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
