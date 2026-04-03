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
}