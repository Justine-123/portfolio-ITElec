import { Navbar } from "@/components/common/navbar"
import { Footer } from "@/components/common/footer"
import { ProjectFilter } from "@/components/features/projects/project-filter"
import { projects, projectCategories } from "@/lib/data/projects"

export const metadata = {
  title: "Projects | Portfolio",
  description: "Explore my portfolio of web development projects.",
}

export default function ProjectsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-gray-50 dark:bg-gray-900">
      <Navbar />
      <main className="flex-1">
        <section className="py-20 sm:py-28 bg-gradient-to-b from-purple-50 to-white dark:from-gray-800 dark:to-gray-900">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            {/* Header */}
            <div className="mb-12 text-center">
              <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl text-purple-700 dark:text-purple-400">
                My Projects
              </h1>
              <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-600 dark:text-gray-300">
                "A curated showcase of my digital craft, ranging from complex full-stack systems to creative frontend experiments. Each project represents a step forward in my journey to master clean code and intuitive design."
              </p>
            </div>

            {/* Projects with Filter */}
            <ProjectFilter projects={projects} categories={projectCategories} />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}