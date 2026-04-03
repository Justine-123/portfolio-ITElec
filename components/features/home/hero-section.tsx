<<<<<<< HEAD
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Github, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

const socialLinks = [
  { href: "https://github.com", label: "GitHub", icon: Github },
  { href: "https://linkedin.com", label: "LinkedIn", icon: Linkedin },
  { href: "mailto:hello@example.com", label: "Email", icon: Mail },
];

export function HeroSection() {
  return (
    <section className="relative py-24 bg-gradient-to-b from-teal-50 to-blue-50 dark:from-teal-900 dark:to-blue-900">
      <div className="mx-auto max-w-7xl px-6 lg:flex lg:items-center lg:gap-20">
        
        {/* Left: Text Content */}
        <div className="flex-1 text-center lg:text-left">
          <span className="text-sm font-semibold tracking-wide uppercase text-teal-600 dark:text-cyan-400">
            Hello, I'm Dave
          </span>
          <h1 className="mt-3 text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 dark:text-white">
            Web Developer & Designer
          </h1>
          <p className="mt-6 max-w-xl text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
            "I craft digital experiences where clean architecture meets creative storytelling. By prioritizing responsiveness and modern web standards, I build interactive solutions that are optimized for speed and designed for impact."
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-wrap justify-center lg:justify-start gap-4">
            <Button asChild size="lg" className="bg-gradient-to-r from-teal-500 to-blue-500 text-white hover:from-blue-500 hover:to-teal-500">
              <Link href="/projects">
                View My Projects <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-teal-500 text-teal-500 hover:bg-teal-500 hover:text-white">
              <Link href="/contact">Contact Me</Link>
            </Button>
          </div>

          {/* Social Links */}
          <div className="mt-8 flex justify-center lg:justify-start gap-6">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-gray-100 dark:bg-gray-700 hover:bg-gradient-to-r hover:from-teal-400 hover:to-blue-400 hover:text-white transition-all shadow-md"
                aria-label={social.label}
              >
                <social.icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>

        {/* Right: Profile Image */}
        <div className="relative mt-12 lg:mt-0 lg:flex-1 lg:flex lg:justify-end">
          <div className="relative h-64 w-64 sm:h-72 sm:w-72 lg:h-96 lg:w-96 rounded-full overflow-hidden border-4 border-gradient-to-tr from-teal-400 via-blue-400 to-cyan-500 shadow-2xl mx-auto lg:mx-0">
            <Image
              src="/images/profile.png"
              alt="Profile photo"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute -bottom-4 -right-4 h-12 w-12 rounded-full bg-gradient-to-r from-teal-400 to-blue-400 shadow-lg" />
          </div>
        </div>

      </div>
    </section>
  );
=======
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Github, Linkedin, Mail, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"

const socialLinks = [
  { href: "https://github.com", label: "GitHub", icon: Github },
  { href: "https://linkedin.com", label: "LinkedIn", icon: Linkedin },
  { href: "mailto:hello@example.com", label: "Email", icon: Mail },
]

export function HeroSection() {
  return (
    <section className="relative overflow-hidden py-24 lg:py-40">
      {/* Animated Background Glow */}
      <div className="absolute left-1/2 top-0 -z-10 h-[400px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-500/20 blur-[120px]" />
      
      <div className="mx-auto max-w-5xl px-6">
        <div className="flex flex-col items-center text-center">
          
          {/* Profile Image with Glow Ring */}
          <div className="group relative mb-10">
            <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 opacity-75 blur transition duration-1000 group-hover:opacity-100 group-hover:duration-200" />
            <div className="relative h-32 w-32 overflow-hidden rounded-full border-2 border-white/10 bg-slate-900 sm:h-40 sm:w-40">
              <Image
                src="/images/macan.jpg"
                alt="Profile photo"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
                priority
              />
            </div>
          </div>

          {/* Badge */}
          <div className="inline-flex items-center rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 text-sm font-medium text-indigo-400">
            <Sparkles className="mr-2 h-3.5 w-3.5" />
              Open to Collaborations and Roles        
                </div>

          {/* Hero Content */}
          <h1 className="mt-8 max-w-4xl text-pretty text-5xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50 sm:text-7xl">
            HELLO!   <span className="bg-gradient-to-r from-indigo-500 to-purple-600 bg-clip-text text-transparent">I'm Justine Keith B Macan</span>
          </h1>

          <p className="mt-8 max-w-2xl text-pretty text-lg leading-relaxed text-slate-600 dark:text-slate-400">
           A web developer skilled in bulding function, user-friendly, and visually appelaing digital 
           experience using React,Next.js, and modern UI/UX design practices.
            
           
          </p>

          {/* CTA Buttons */}
          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
            <Button asChild size="lg" className="rounded-full bg-indigo-600 px-8 hover:bg-indigo-700 shadow-lg shadow-indigo-500/20">
              <Link href="/projects">
                Explore My Work
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="ghost" size="lg" className="rounded-full">
              <Link href="/contact">Let's Talk</Link>
            </Button>
          </div>

          {/* Refined Social Links */}
          <div className="mt-12 flex items-center gap-6">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 transition-colors hover:text-indigo-500"
                aria-label={social.label}
              >
                <social.icon className="h-6 w-6" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
>>>>>>> 03a0bbd8522c9c92c0137608473145c6142b2708
}