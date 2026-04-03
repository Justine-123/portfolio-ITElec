<<<<<<< HEAD
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Badge } from "@/components/ui/badge"

const skills = [
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "Tailwind CSS",
  "HTML/CSS",
  "Git",
]

export function AboutSection() {
  return (
    <section className="py-24 bg-gradient-to-b from-blue-50 to-teal-50 dark:from-blue-900 dark:to-teal-900">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col lg:flex-row lg:gap-16 gap-12">
          
          {/* Section Header */}
          <div className="lg:w-1/3">
            <p className="text-sm font-semibold uppercase tracking-widest text-teal-600 dark:text-cyan-400">
              About Me
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white">
              Background
            </h2>
          </div>

          {/* Content Card */}
          <div className="lg:w-2/3 bg-white dark:bg-gray-800 rounded-3xl shadow-lg p-8 sm:p-12 flex flex-col gap-6">
            
            {/* About Text */}
            <div className="space-y-4 text-gray-700 dark:text-gray-300 text-lg leading-relaxed">
              <p>
                "I am a frontend developer dedicated to crafting immersive and accessible digital products. By merging technical logic with a deep appreciation for design, I transform complex requirements into elegant, high-performing websites."
              </p>
              <p>
                "I value modular architecture and semantic code that stands the test of time. Outside of my editor, I’m usually experimenting with UI/UX trends, capturing moments through photography, or diving into the world of technopreneurship."
              </p>
            </div>

            {/* Skills */}
            <div className="mt-6">
              <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-gray-900 dark:text-white">
                Technologies I Work With
              </h3>
              <div className="flex flex-wrap gap-3">
                {skills.map((skill) => (
                  <Badge
                    key={skill}
                    variant="outline"
                    className="px-3 py-1 rounded-lg border-teal-500 dark:border-cyan-400 text-teal-600 dark:text-cyan-400 font-medium"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Link to full about page */}
            <div className="mt-6">
              <Link
                href="/about"
                className="inline-flex items-center text-sm font-medium text-teal-600 dark:text-cyan-400 transition-colors hover:text-teal-500 dark:hover:text-cyan-300"
              >
                Learn more about me
                <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}
=======
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Badge } from "@/components/ui/badge"

const skills = [
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "Tailwind CSS",
  "HTML/CSS",
  "Git",
]

export function AboutSection() {
  return (
    <section className="border-t border-border/40 py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="flex flex-col gap-12 lg:flex-row lg:gap-16">
          {/* Section Header */}
          <div className="lg:w-1/3">
            <p className="text-sm font-medium uppercase tracking-widest text-primary">
              Who I Am
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
              About Me
            </h2>
          </div>

          {/* Content */}
          <div className="lg:w-2/3">
            <div className="space-y-6 text-muted-foreground">
              <p className="text-lg leading-relaxed">
                Hi, I'm Justine Keith Macan, a graduate of Cordova National High School. My name is Justine Macan, a Bachelor of Science in Information Technology (BSIT) student. passionate about technology. My journey began with a curiosity for computers and grew into a commitment to mastering programming, web development, databases, and networking. As a student, I've gained both technical and soft skills through hands-on projects and collaboration. Although the path is challenging, I stay motivated by the opportunities IT offers to innovate and solve real-world problems. My goal is to become a skilled IT professional ready to shape the digital future.
              </p>
             
            </div>

            {/* Skills */}
            <div className="mt-8">
              <h3 className="mb-4 text-sm font-medium uppercase tracking-widest text-foreground">
                Technologies I Work With
              </h3>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <Badge key={skill} variant="secondary" className="px-3 py-1">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Link to full about page */}
            <Link
              href="/about"
              className="mt-8 inline-flex items-center text-sm font-medium text-primary transition-colors hover:text-primary/80"
            >
              Learn more about me
              <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
>>>>>>> 03a0bbd8522c9c92c0137608473145c6142b2708
