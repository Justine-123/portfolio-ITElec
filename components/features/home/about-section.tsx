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
