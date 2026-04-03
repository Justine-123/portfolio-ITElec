<<<<<<< HEAD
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
=======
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
  Frontend: ["React", "Next.js", "TypeScript", "Tailwind CSS", "HTML/CSS"],
  Backend: ["Node.js", "Express", "PostgreSQL", "MongoDB", "REST APIs"],
  Tools: ["Git", "VS Code", "Figma", "Vercel", "Docker"],
}

const experience = [
  {
    title: "INTERNATIONAL INC.​",
    company: "FCO",
    period: "2025 - Present",
    description:
      "Worked at FCO to make a bags and wallets.",
  },
]

const education = [
  {
    degree: "Electrical Installation and Maintenance",
    school: "CNHS",
    period: "2022-2023",
    description:
      "Focused on installing, mantaining, and reparing residentail, commercial, and industrial electrical system.",
  },
]

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#0b0f19] text-white">
      <Navbar />
c
      <main className="flex-1">
        <section className="py-24">
          <div className="mx-auto max-w-6xl px-6">

            {/* HERO */}
            <div className="grid gap-12 lg:grid-cols-2 items-center">
              <div>
                <p className="text-sm uppercase tracking-widest text-cyan-400">
                  About Me
                </p>

                <h1 className="mt-4 text-5xl font-extrabold leading-tight">
                  <span className="bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                    I Create Modern Web Apps 💻
                  </span>
                </h1>

                <p className="mt-6 text-gray-400 text-lg leading-relaxed">
                  I build modern websites with clean code, simple design, and good performance.
                </p>
              </div>

              <div className="flex justify-center">
                <div className="relative h-64 w-64 rounded-3xl overflow-hidden border border-white/10 shadow-[0_0_40px_rgba(0,255,255,0.3)] hover:scale-105 transition">
                  <Image
                    src="/images/macan.jpg"
                    alt="Profile"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

            <p className="text-sm uppercase tracking-widest text-cyan-400">
                  WHO I AM
                </p>

             <div className="mt-20 text-gray-400 space-y-6 leading-relaxed max-w-3xl">
              <p>
               Hi, I'm Justine Keith Macan, a graduate of Cordova National High School. My name is Justine Macan, a Bachelor of Science in Information Technology (BSIT) student. passionate about technology. My journey began with a curiosity for computers and grew into a commitment to mastering programming, web development, databases, and networking. As a student, I've gained both technical and soft skills through hands-on projects and collaboration. Although the path is challenging, I stay motivated by the opportunities IT offers to innovate and solve real-world problems. My goal is to become a skilled IT professional ready to shape the digital future.
              </p>
             
            </div>

            {/* SKILLS */}
            <div className="mt-20">
              <h2 className="text-3xl font-bold mb-10">
                <span className="text-cyan-400">Skills</span> & Stack
              </h2>

              <div className="grid gap-6 md:grid-cols-3">
                {Object.entries(skills).map(([category, items]) => (
                  <Card
                    key={category}
                    className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-2xl hover:shadow-[0_0_20px_rgba(0,255,255,0.2)] transition"
                  >
                    <CardHeader>
                      <CardTitle className="text-white">
                        {category}
                      </CardTitle>
                    </CardHeader>

                    <CardContent>
                      <div className="flex flex-wrap gap-2">
                        {items.map((skill) => (
                          <Badge
                            key={skill}
                            className="bg-gradient-to-r from-cyan-500 to-purple-500 text-white border-0"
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

            {/* EXPERIENCE */}
            <div className="mt-20">
              <h2 className="text-3xl font-bold mb-10 text-cyan-400">
             Work Experience
              </h2>

              <div className="space-y-6">
                {experience.map((job, index) => (
                  <Card
                    key={index}
                    className="bg-white/5 border border-white/10 rounded-2xl hover:shadow-[0_0_20px_rgba(168,85,247,0.3)] transition"
                  >
                    <CardHeader>
                      <div className="flex justify-between flex-wrap gap-2">
                        <CardTitle>{job.title}</CardTitle>
                        <Badge variant="outline" className="text-gray-300">
                          {job.period}
                        </Badge>
                      </div>
                      <p className="text-purple-400 text-sm">
                        {job.company}
                      </p>
                    </CardHeader>

                    <CardContent>
                      <p className="text-gray-400">{job.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* EDUCATION */}
            <div className="mt-20">
              <h2 className="text-3xl font-bold mb-10 text-pink-400">
                Education
              </h2>

              <div className="space-y-6">
                {education.map((edu, index) => (
                  <Card
                    key={index}
                    className="bg-white/5 border border-white/10 rounded-2xl hover:shadow-[0_0_20px_rgba(236,72,153,0.3)] transition"
                  >
                    <CardHeader>
                      <div className="flex justify-between flex-wrap gap-2">
                        <CardTitle>{edu.degree}</CardTitle>
                        <Badge variant="outline" className="text-gray-300">
                          {edu.period}
                        </Badge>
                      </div>
                      <p className="text-pink-400 text-sm">{edu.school}</p>
                    </CardHeader>

                    <CardContent>
                      <p className="text-gray-400">{edu.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
>>>>>>> 03a0bbd8522c9c92c0137608473145c6142b2708
}