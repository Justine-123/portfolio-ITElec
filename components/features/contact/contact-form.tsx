"use client"

import { useState } from "react"
import { Send, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"

export function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500))
    
    setIsSubmitting(false)
    setIsSubmitted(true)
    setFormData({ name: "", email: "", subject: "", message: "" })
  }

  if (isSubmitted) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center animate-fadeIn">
        <div className="mb-4 rounded-full bg-accent/20 p-5 animate-pulse">
          <CheckCircle className="h-10 w-10 text-accent" />
        </div>
        <h3 className="text-2xl font-bold text-accent">Message Sent!</h3>
        <p className="mt-2 text-muted-foreground max-w-sm">
          Thank you for reaching out. I&apos;ll get back to you as soon as possible.
        </p>
        <Button 
          className="mt-6 bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-pink-500 hover:to-purple-500 transition-colors"
          onClick={() => setIsSubmitted(false)}
        >
          Send Another Message
        </Button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Two-column inputs for name and email */}
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="relative group">
          <Input
            id="name"
            placeholder=" "
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
            className="peer border-accent/40 focus:border-accent focus:ring-accent transition-colors"
          />
          <Label htmlFor="name" className="absolute left-3 top-2 text-muted-foreground text-sm transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-placeholder-shown:text-muted-foreground peer-focus:top-1 peer-focus:text-sm peer-focus:text-accent">
            Name
          </Label>
        </div>

        <div className="relative group">
          <Input
            id="email"
            type="email"
            placeholder=" "
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            required
            className="peer border-accent/40 focus:border-accent focus:ring-accent transition-colors"
          />
          <Label htmlFor="email" className="absolute left-3 top-2 text-muted-foreground text-sm transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-placeholder-shown:text-muted-foreground peer-focus:top-1 peer-focus:text-sm peer-focus:text-accent">
            Email
          </Label>
        </div>
      </div>

      {/* Subject input */}
      <div className="relative group">
        <Input
          id="subject"
          placeholder=" "
          value={formData.subject}
          onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
          required
          className="peer border-accent/40 focus:border-accent focus:ring-accent transition-colors"
        />
        <Label htmlFor="subject" className="absolute left-3 top-2 text-muted-foreground text-sm transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-placeholder-shown:text-muted-foreground peer-focus:top-1 peer-focus:text-sm peer-focus:text-accent">
          Subject
        </Label>
      </div>

      {/* Message textarea */}
      <div className="relative group">
        <Textarea
          id="message"
          placeholder=" "
          rows={6}
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          required
          className="peer border-accent/40 focus:border-accent focus:ring-accent transition-colors"
        />
        <Label htmlFor="message" className="absolute left-3 top-2 text-muted-foreground text-sm transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-placeholder-shown:text-muted-foreground peer-focus:top-1 peer-focus:text-sm peer-focus:text-accent">
          Message
        </Label>
      </div>

      {/* Submit Button */}
      <Button 
        type="submit" 
        size="lg" 
        className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-pink-500 hover:to-purple-500 transition-all shadow-lg hover:shadow-xl"
        disabled={isSubmitting}
      >
        {isSubmitting ? "Sending..." : <><Send className="mr-2 h-4 w-4" /> Send Message</>}
      </Button>
    </form>
  )
}