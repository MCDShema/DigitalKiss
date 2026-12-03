import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { BLOG_POSTS } from "@/data/blogPosts";
import { Calendar, Clock } from "lucide-react";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) {
    return { title: "Стаття не знайдена | DigitalKiss" };
  }
  return {
    title: `${post.title} | DigitalKiss`,
    description: post.excerpt,
    alternates: {
      canonical: `/blog/${slug}`,
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    author: {
      "@type": "Organization",
      name: "DigitalKiss",
      url: "https://digitalkiss.pro",
    },
    publisher: {
      "@type": "Organization",
      name: "DigitalKiss",
      url: "https://digitalkiss.pro",
    },
    mainEntityOfPage: `https://digitalkiss.pro/blog/${post.slug}`,
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />
      <main className="flex-1 pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto w-full">
        <div className="mb-8">
          <Link
            href="/blog"
            className="text-xs uppercase tracking-widest text-cyan-400 hover:text-cyan-300 font-mono"
          >
            &larr; Всі статті блогу
          </Link>

          <div className="flex flex-wrap items-center gap-4 mt-5 text-xs text-zinc-400">
            <span className="px-2.5 py-1 rounded-md bg-zinc-900 text-cyan-400 border border-cyan-500/20 font-mono">
              {post.category}
            </span>
            <span className="flex items-center space-x-1">
              <Calendar size={13} />
              <span>{post.date}</span>
            </span>
            <span className="flex items-center space-x-1">
              <Clock size={13} />
              <span>{post.readTime}</span>
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-white mt-4 leading-tight">
            {post.title}
          </h1>
        </div>

        <article className="space-y-6 text-zinc-300 text-base sm:text-lg leading-relaxed bg-zinc-900/50 border border-zinc-800/80 rounded-3xl p-6 sm:p-10">
          {post.content.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </article>

        <div className="mt-10 p-6 rounded-3xl bg-zinc-900/60 border border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-white">Потрібна консультація щодо проєкту?</h2>
            <p className="text-sm text-zinc-400">
              Напишіть команді DigitalKiss для індивідуального прорахунку.
            </p>
          </div>
          <Link
            href="/contact"
            className="px-6 py-3 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold text-sm whitespace-nowrap hover:opacity-90 transition-opacity"
          >
            Зв&apos;язатися з нами
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
