import { Navbar } from "@/components/common/navbar"
import { Footer } from "@/components/common/footer"
import { BlogList } from "@/components/features/blog/blog-list"
import { blogPosts, categories } from "@/lib/data/blog"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"

export const metadata = {
  title: "Blog | Portfolio",
  description: "Read my latest thoughts on web development, design, and technology.",
}

export default function BlogPage() {
  return (
    <div className="flex min-h-screen flex-col bg-gray-50 dark:bg-gray-900">
      <Navbar />
      <main className="flex-1">
        <section className="py-20 sm:py-28">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            {/* Header */}
            <div className="mb-12">
              <p className="text-sm font-medium uppercase tracking-widest text-purple-600 dark:text-purple-400">
                Blog
              </p>
              <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl text-gray-900 dark:text-white">
                Latest Articles
              </h1>
              <p className="mt-4 max-w-2xl text-lg text-gray-600 dark:text-gray-300">
                Thoughts, tutorials, and insights on web development, design, and technology.
              </p>
            </div>

            {/* Categories */}
            <div className="mb-12">
              <h2 className="mb-4 text-sm font-medium uppercase tracking-widest text-gray-500 dark:text-gray-400">
                Browse by Category
              </h2>
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <Link
                    key={category}
                    href={`/blog/category/${encodeURIComponent(category.toLowerCase())}`}
                  >
                    <Badge
                      variant="secondary"
                      className="cursor-pointer bg-purple-100 text-purple-800 dark:bg-purple-700 dark:text-purple-100 hover:bg-purple-200 hover:text-purple-900 dark:hover:bg-purple-600 dark:hover:text-white transition-colors"
                    >
                      {category}
                    </Badge>
                  </Link>
                ))}
              </div>
            </div>

            {/* Blog Posts */}
            <BlogList posts={blogPosts} />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}