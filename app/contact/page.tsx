import { Navbar } from "@/components/common/navbar"
import { Footer } from "@/components/common/footer"
import { ContactForm } from "@/components/features/contact/contact-form"
import { Mail, MapPin, Github, Linkedin } from "lucide-react"

export const metadata = {
  title: "Contact | Portfolio",
  description: "Reach out for collaborations, projects, or general inquiries.",
}

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "gmail.com",
    href: "https://mail.google.com/mail/u/0/#inbox",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Bangbang, Cordova, Cebu",
    href: null,
  },
  {
    icon: Github,
    label: "GitHub",
    value: "github.com",
    href: "https://github.com/DaveDev1008",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "linkedin.com/in/username",
    href: "https://linkedin.com",
  },
]

export default function ContactPage() {
  return (
    <div className="flex min-h-screen flex-col bg-gray-50 dark:bg-gray-900">
      <Navbar />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-teal-500 to-purple-600 py-28 text-white">
        <div className="absolute inset-0 bg-[url('/contact-bg.svg')] bg-no-repeat bg-right opacity-10"></div>
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          
          <h1 className="mt-2 text-4xl sm:text-5xl font-bold">
            Let&apos;s Connect
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg sm:text-xl text-teal-100">
            "Lets build something amazing. If you have a project that needs a creative touch or just want to talk shop about the latest in tech, don't hesitate to drop a message. I’m always on the lookout for fresh challenges and meaningful connections."


          </p>
        </div>
      </section>

      <main className="flex-1 py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-5">

            {/* Contact Form */}
            <div className="lg:col-span-3">
              <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl p-8 sm:p-10 hover:shadow-purple-400/30 transition-shadow">
                <ContactForm />
              </div>
            </div>

            {/* Contact Info */}
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl p-8 sm:p-10">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  Contact Information
                </h2>
                <p className="text-gray-600 dark:text-gray-300 mb-6">
                  "My inbox is always open for new opportunities or technical discussions. I make it a priority to review all messages and will get back to you within 24 to 48 hours."
                </p>

                <div className="space-y-5">
                  {contactInfo.map((info) => (
                    <div key={info.label} className="flex items-start gap-4">
                      <div className="flex-shrink-0 rounded-full bg-purple-100 dark:bg-purple-700 p-3 shadow">
                        <info.icon className="h-5 w-5 text-purple-600 dark:text-purple-100" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                          {info.label}
                        </p>
                        {info.href ? (
                          <a
                            href={info.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-gray-900 dark:text-white font-medium hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
                          >
                            {info.value}
                          </a>
                        ) : (
                          <p className="text-gray-900 dark:text-white font-medium">{info.value}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}