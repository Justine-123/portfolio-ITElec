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
}