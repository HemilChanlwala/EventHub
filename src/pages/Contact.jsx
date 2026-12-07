// Renders the public Contact and support information page.
import { useState } from 'react'
import { ArrowRight, BriefcaseBusiness, ChevronDown, Clock3, Headset, Mail, MapPin, MessageSquareText, Phone, Sparkles, Users } from 'lucide-react'
import { Link } from 'react-router-dom'

const contactInfo = [
  { icon: Mail, label: 'Email', value: 'support@eventhub.com' },
  { icon: Phone, label: 'Phone', value: '+91 XXXXX XXXXX' },
  { icon: MapPin, label: 'Address', value: 'Your Company Address' },
  { icon: Clock3, label: 'Working Hours', value: 'Monday – Friday\n9 AM – 6 PM IST' },
]

const supportCards = [
  {
    icon: Headset,
    title: 'Event Support',
    description: 'Need help registering, managing tickets, or accessing your events? Our support team is ready to help.',
  },
  {
    icon: Users,
    title: 'Organizer Assistance',
    description: 'Planning an event? We\'ll guide you through creating, publishing, and managing successful events.',
  },
  {
    icon: BriefcaseBusiness,
    title: 'Business Partnerships',
    description: 'Interested in collaborating with EventHub? Let\'s discuss sponsorships, integrations, and partnerships.',
  },
]

const faqItems = [
  {
    question: 'How quickly will I receive a response?',
    answer: 'We typically respond within 24 hours during business days. For urgent event support, we recommend reaching out during our working hours for the quickest turnaround.',
  },
  {
    question: 'Can EventHub help organize corporate events?',
    answer: 'Absolutely. EventHub supports corporate gatherings, conferences, internal launches, and private events with ticketing, registration, and attendee engagement tools.',
  },
  {
    question: 'Is technical support available?',
    answer: 'Yes. Our team can assist with onboarding, ticketing issues, event setup questions, and general platform support for organizers and attendees.',
  },
  {
    question: 'Can I suggest new features?',
    answer: 'We love feedback. Share your ideas, pain points, and feature suggestions through our contact form, and our team will review them for future improvements.',
  },
]

const stats = [
  { value: '500+', label: 'Events Hosted' },
  { value: '25K+', label: 'Happy Attendees' },
  { value: '100+', label: 'Trusted Organizers' },
  { value: '99%', label: 'Customer Satisfaction' },
]

const Contact = () => {
  const [openFaq, setOpenFaq] = useState(0)

  return (
    <div className="mx-auto max-w-7xl px-4 pb-16 pt-8 text-slate-900 md:px-6 lg:px-8">
      <section className="relative overflow-hidden rounded-[32px] border border-white/10 bg-[radial-gradient(circle_at_top_left,rgba(99,102,241,0.14),transparent_32%),linear-gradient(135deg,rgba(15,23,42,0.82),rgba(30,41,59,0.72),rgba(15,23,42,0.82))] px-6 py-10 shadow-[0_24px_80px_rgba(0,0,0,0.35)] backdrop-blur-xl md:px-10 lg:px-14">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(168,85,247,0.15),transparent_28%)]" />
        <div className="relative grid items-center gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-400/20 bg-indigo-500/10 px-3 py-2 text-sm font-medium text-indigo-200 backdrop-blur-md">
              <Sparkles size={16} className="text-indigo-300" />
              <span>📩 Contact EventHub</span>
            </div>

            <h1 className="max-w-xl text-4xl font-bold tracking-tight text-white md:text-5xl">
              Let&apos;s Create Something Extraordinary Together
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-8 text-slate-300 md:text-lg">
              Whether you&apos;re planning your next conference, hosting a community meetup, or need support with EventHub,
              our team is ready to help. Reach out and we&apos;ll get back to you as soon as possible.
            </p>
          </div>

          <div className="hidden justify-end lg:flex">
            <div className="relative w-full max-w-md rounded-[28px] border border-white/10 bg-white/5 p-5 shadow-[0_30px_80px_rgba(15,23,42,0.45)] backdrop-blur-xl">
              <div className="absolute inset-x-10 top-0 h-24 rounded-full bg-indigo-500/20 blur-3xl" />
              <div className="relative space-y-4">
                <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-slate-900/60 p-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Support</p>
                    <p className="mt-2 text-lg font-semibold text-white">Need help?</p>
                  </div>
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-500/15 text-indigo-300 ring-1 ring-indigo-400/20">
                    <MessageSquareText size={20} />
                  </div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-slate-900/50 p-4 text-sm text-slate-300">
                  <p>Fast response times</p>
                  <p className="mt-2 text-2xl font-bold text-white">24 hours</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-12 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-[28px] border border-white/10 bg-gradient-to-br from-slate-900/70 via-slate-800/60 to-slate-900/70 p-6 shadow-[0_20px_60px_rgba(2,6,23,0.45)] backdrop-blur-xl md:p-8">
          <form className="space-y-5">
            <div className="grid gap-5 md:grid-cols-2">
              <label className="block text-sm font-medium text-slate-200">
                <span className="mb-2 block">Full Name</span>
                <input
                  type="text"
                  placeholder="Your full name"
                  className="w-full rounded-xl border border-white/10 bg-slate-950/40 px-4 py-3 text-white placeholder:text-slate-400 transition duration-300 focus:border-indigo-400/50 focus:outline-none focus:ring-2 focus:ring-indigo-400/20"
                />
              </label>

              <label className="block text-sm font-medium text-slate-200">
                <span className="mb-2 block">Email Address</span>
                <input
                  type="email"
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-white/10 bg-slate-950/40 px-4 py-3 text-white placeholder:text-slate-400 transition duration-300 focus:border-indigo-400/50 focus:outline-none focus:ring-2 focus:ring-indigo-400/20"
                />
              </label>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <label className="block text-sm font-medium text-slate-200">
                <span className="mb-2 block">Phone Number</span>
                <input
                  type="tel"
                  placeholder="Optional"
                  className="w-full rounded-xl border border-white/10 bg-slate-950/40 px-4 py-3 text-white placeholder:text-slate-400 transition duration-300 focus:border-indigo-400/50 focus:outline-none focus:ring-2 focus:ring-indigo-400/20"
                />
              </label>

              <label className="block text-sm font-medium text-slate-200">
                <span className="mb-2 block">Subject</span>
                <input
                  type="text"
                  placeholder="How can we help?"
                  className="w-full rounded-xl border border-white/10 bg-slate-950/40 px-4 py-3 text-white placeholder:text-slate-400 transition duration-300 focus:border-indigo-400/50 focus:outline-none focus:ring-2 focus:ring-indigo-400/20"
                />
              </label>
            </div>

            <label className="block text-sm font-medium text-slate-200">
              <span className="mb-2 block">Message</span>
              <textarea
                rows="6"
                placeholder="Tell us more about your event or support request..."
                className="w-full rounded-xl border border-white/10 bg-slate-950/40 px-4 py-3 text-white placeholder:text-slate-400 transition duration-300 focus:border-indigo-400/50 focus:outline-none focus:ring-2 focus:ring-indigo-400/20"
              />
            </label>

            <div className="pt-2">
              <button
                type="submit"
                className="btn btn-primary inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-base font-semibold shadow-[0_18px_34px_rgba(91,95,239,0.28)] transition-transform duration-300 hover:scale-[1.01]"
              >
                Send Message
                <ArrowRight size={18} />
              </button>
            </div>

            <p className="text-sm text-slate-400">We usually respond within 24 hours.</p>
          </form>
        </div>

        <aside className="rounded-[28px] border border-white/10 bg-gradient-to-br from-slate-900/70 via-slate-800/60 to-slate-900/70 p-6 shadow-[0_20px_60px_rgba(2,6,23,0.45)] backdrop-blur-xl md:p-8">
          <div className="flex items-center justify-between border-b border-white/10 pb-5">
            <h2 className="text-2xl font-semibold text-white">Get in Touch</h2>
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-500/15 text-indigo-300 ring-1 ring-indigo-400/20 transition-all duration-300 hover:scale-105 hover:bg-indigo-500/25">
              <Mail size={20} />
            </div>
          </div>

          <div className="mt-6 space-y-4">
            {contactInfo.map(({ icon: Icon, label, value }) => (
              <div
                key={label}
                className="group rounded-2xl border border-white/10 bg-slate-900/40 p-4 transition-all duration-300 hover:-translate-y-1 hover:border-indigo-400/30 hover:shadow-[0_20px_45px_rgba(99,102,241,0.12)]"
              >
                <div className="flex items-start gap-4">
                  <div className="mt-0.5 flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-500/15 text-indigo-300 ring-1 ring-indigo-400/20 transition-all duration-300 group-hover:scale-110 group-hover:bg-indigo-500/25">
                    <Icon size={18} />
                  </div>
                  <div>
                    <p className="text-sm uppercase tracking-[0.16em] text-slate-400">{label}</p>
                    <p className="mt-2 whitespace-pre-line text-base text-slate-200">{value}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </aside>
      </section>

      <section className="mt-12">
        <div className="mb-6 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-indigo-300">Why Contact Us</p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {supportCards.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="group relative overflow-hidden rounded-[24px] border border-white/10 bg-gradient-to-br from-slate-900/70 via-slate-800/60 to-slate-900/70 p-6 shadow-[0_20px_60px_rgba(2,6,23,0.45)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:border-indigo-400/30 hover:shadow-[0_25px_60px_rgba(99,102,241,.18)] before:absolute before:inset-0 before:rounded-[24px] before:bg-gradient-to-br before:from-indigo-500/5 before:via-violet-500/3 before:to-transparent before:opacity-0 before:transition-opacity before:duration-500 hover:before:opacity-100"
            >
              <div className="relative z-10 flex h-full flex-col">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-500/15 text-indigo-300 ring-1 ring-indigo-400/20 transition-all duration-300 group-hover:scale-110 group-hover:bg-indigo-500/25">
                  <Icon size={22} />
                </div>
                <h3 className="text-xl font-semibold text-white">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-300">{description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-12 rounded-[28px] border border-white/10 bg-gradient-to-br from-slate-900/70 via-slate-800/60 to-slate-900/70 p-6 shadow-[0_20px_60px_rgba(2,6,23,0.45)] backdrop-blur-xl md:p-8">
        <div className="mb-6 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-indigo-300">FAQ</p>
        </div>

        <div className="space-y-3">
          {faqItems.map((item, index) => {
            const isOpen = openFaq === index

            return (
              <div key={item.question} className="overflow-hidden rounded-2xl border border-white/10 bg-slate-900/40">
                <button
                  type="button"
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-base font-medium text-white transition hover:bg-slate-800/50"
                  onClick={() => setOpenFaq(isOpen ? -1 : index)}
                  aria-expanded={isOpen}
                >
                  <span>{item.question}</span>
                  <ChevronDown className={`shrink-0 text-slate-300 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} size={18} />
                </button>

                <div className={`grid transition-all duration-300 ease-in-out ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                  <div className="overflow-hidden">
                    <p className="px-5 pb-4 text-sm leading-7 text-slate-300">{item.answer}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      <section className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map(({ value, label }) => (
          <div
            key={label}
            className="group rounded-[24px] border border-white/10 bg-gradient-to-br from-slate-900/70 via-slate-800/60 to-slate-900/70 p-6 text-center shadow-[0_20px_60px_rgba(2,6,23,0.45)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:border-indigo-400/30 hover:shadow-[0_25px_60px_rgba(99,102,241,.18)]"
          >
            <div className="text-3xl font-bold text-white md:text-4xl">{value}</div>
            <p className="mt-3 text-sm text-slate-300">{label}</p>
          </div>
        ))}
      </section>

      <section className="mt-12 rounded-[28px] border border-white/10 bg-gradient-to-br from-slate-900/70 via-slate-800/60 to-slate-900/70 p-6 shadow-[0_20px_60px_rgba(2,6,23,0.45)] backdrop-blur-xl md:p-8">
        <div className="mb-6">
          <h2 className="text-2xl font-semibold text-white">Visit Our Office</h2>
          <p className="mt-2 max-w-2xl text-sm leading-7 text-slate-300">
            Prefer meeting in person? Schedule an appointment and visit us during business hours.
          </p>
        </div>

        <div className="overflow-hidden rounded-[24px] border border-white/10 bg-slate-950/50">
          <iframe
            title="EventHub office map"
            src="https://www.google.com/maps?q=Your%20Company%20Address&output=embed"
            className="h-[300px] w-full border-0 grayscale contrast-125"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>

      <section className="mt-12">
        <div className="rounded-[32px] border border-white/10 bg-[radial-gradient(circle_at_top_left,rgba(99,102,241,0.14),transparent_30%),linear-gradient(135deg,rgba(15,23,42,0.9),rgba(30,41,59,0.75),rgba(15,23,42,0.9))] p-7 shadow-[0_24px_80px_rgba(0,0,0,0.35)] backdrop-blur-xl md:p-10">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-bold text-white md:text-4xl">Ready to Host Your Next Event?</h2>
              <p className="mt-3 text-base leading-8 text-slate-300">
                Join thousands of organizers using EventHub to simplify planning, ticketing, and attendee management.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Link to="/create-event" className="btn btn-primary inline-flex items-center justify-center gap-2 rounded-2xl px-6 py-3.5 text-base font-semibold shadow-[0_18px_34px_rgba(91,95,239,0.2)]">
                Create Event
              </Link>
              <Link to="/events" className="inline-flex items-center justify-center rounded-2xl border border-white/10 bg-white/5 px-6 py-3.5 text-base font-semibold text-white transition-all duration-300 hover:border-indigo-400/30 hover:bg-indigo-500/10">
                Browse Events
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Contact
