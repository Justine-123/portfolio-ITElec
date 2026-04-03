import Image from "next/image"
import { Navbar } from "@/components/common/navbar"
import { Footer } from "@/components/common/footer"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export const metadata = {
  title: "About | Portfolio",
  description: "Learn more about me, my background, and my experience.",
}

const skills = {
  "Frontend": ["React", "Next.js", "TypeScript", "Tailwind CSS", "HTML/CSS"],
  "Backend": ["Node.js", "PostgreSQL"],
  "Tools": ["Git", "VS Code", "Figma", "Vercel"],
}

const experience = [
  {
    title: "Web Developer",
    company: "Freelance",
    period: "2026 - Present",
    description:"Engineering end-to-end web applications with a focus on clean architecture and modern tech stacks. I transform client visions into functional, secure, and highly-optimized digital experiences.",
  },
  {
    title: "Frontend Developer Intern",
    company: "Tech Company",
    period: "2023 - 2024",
    description:"Engineered responsive user interfaces while actively refining design system components to ensure visual consistency and code reusability across the platform.",
  },
]

const education = [
  {
    degree: "Bachelor of Science in Computer Science",
    school: "University",
    period: "2020 - 2024",
    description: "Deepening my expertise in web development and software engineering, with a dedicated focus on the principles of user experience design. I strive to build systems that are as technically sound as they are intuitive.",
  },
]

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-b from-blue-50 to-teal-50 dark:from-blue-900 dark:to-teal-900">
      <Navbar />
      <main className="flex-1">
        <section className="py-20 sm:py-28 px-6 max-w-7xl mx-auto">

          {/* Profile & Intro */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:gap-12 gap-10">
            <div className="relative h-56 w-56 mx-auto lg:mx-0 overflow-hidden rounded-xl shadow-2xl border-4 border-gradient-to-tr from-teal-400 via-blue-400 to-cyan-500">
              <Image
                src="/images/profile.png"
                alt="Profile photo"
                fill
                className="object-cover"
                priority
              />
            </div>
            <div className="text-center lg:text-left">
              <p className="text-sm font-semibold uppercase tracking-wide text-teal-600 dark:text-cyan-400">
                About Me
              </p>
              <h1 className="mt-3 text-4xl sm:text-5xl font-extrabold text-gray-900 dark:text-white">
                Hello, I'm Dave a Web Developer
              </h1>
              <p className="mt-4 text-gray-700 dark:text-gray-300 max-w-2xl leading-relaxed text-lg">
                "I specialize in building user-friendly web applications where performance meets aesthetics. My goal is to deliver clean, maintainable code paired with an engaging visual experience."
              </p>
            </div>
          </div>

          {/* Bio */}
          <div className="mt-16 space-y-6 text-gray-700 dark:text-gray-300">
            <p>
             "I first realized the potential of the web during my studies, sparked by the intersection of design and logic. I’ve continuously evolved my process, shifting my focus toward writing semantic code and building interfaces that are inclusive and lightning-fast."
            </p>
            <p>
              "I believe that great software starts with organized, meaningful code. When I'm not architecting components, I’m deep-diving into UI trends and accessibility standards to bridge the gap between complex logic and intuitive design."
            </p>
          </div>

          {/* Skills */}
          <div className="mt-16">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Skills & Technologies
            </h2>
            <div className="grid gap-6 md:grid-cols-3">
              {Object.entries(skills).map(([category, items]) => (
                <Card
                  key={category}
                  className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition-shadow"
                >
                  <CardHeader>
                    <CardTitle className="text-lg text-teal-600 dark:text-cyan-400">{category}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {items.map((skill) => (
                        <Badge
                          key={skill}
                          variant="outline"
                          className="text-teal-600 dark:text-cyan-400 border-teal-600 dark:border-cyan-400 px-3 py-1 rounded-lg font-medium"
                        >
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Experience */}
          <div className="mt-16">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Experience
            </h2>
            <div className="space-y-6">
              {experience.map((job, idx) => (
                <Card
                  key={idx}
                  className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition-shadow"
                >
                  <CardHeader>
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1">
                      <CardTitle className="text-lg">{job.title}</CardTitle>
                      <Badge variant="outline" className="border-teal-600 dark:border-cyan-400 text-teal-600 dark:text-cyan-400">
                        {job.period}
                      </Badge>
                    </div>
                    <p className="text-sm text-teal-600 dark:text-cyan-400">{job.company}</p>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-700 dark:text-gray-300">{job.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Education */}
          <div className="mt-16">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Education
            </h2>
            <div className="space-y-6">
              {education.map((edu, idx) => (
                <Card
                  key={idx}
                  className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition-shadow"
                >
                  <CardHeader>
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1">
                      <CardTitle className="text-lg">{edu.degree}</CardTitle>
                      <Badge variant="outline" className="border-teal-600 dark:border-cyan-400 text-teal-600 dark:text-cyan-400">
                        {edu.period}
                      </Badge>
                    </div>
                    <p className="text-sm text-teal-600 dark:text-cyan-400">{edu.school}</p>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-700 dark:text-gray-300">{edu.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

        </section>
      </main>
      <Footer />
    </div>
  )
}