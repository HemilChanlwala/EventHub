// Renders the public About page for the EventHub platform.
import { ArrowRight, BarChart3, CalendarCheck2, Sparkles, Ticket, Users } from 'lucide-react'
import { Link } from 'react-router-dom'

const impactPoints = [
  {
    icon: CalendarCheck2,
    title: 'Simplified planning',
    description: 'From scheduling and registrations to ticketing and reminders, EventHub keeps every moving part in sync.',
  },
  {
    icon: Ticket,
    title: 'Seamless ticketing',
    description: 'Create polished ticket flows that make registration frictionless for attendees and transparent for organizers.',
  },
  {
    icon: BarChart3,
    title: 'Real-time insights',
    description: 'Track attendance, engagement, and performance with analytics that help teams improve events as they happen.',
  },
]

const values = [
  'Global conferences and local meetups',
  'Private corporate events and community gatherings',
  'Workshops, launches, and unforgettable experiences',
]

const About = () => (
  <div className="mx-auto max-w-7xl px-4 pb-16 pt-8 text-slate-900 md:px-6 lg:px-8">
    <section className="relative overflow-hidden rounded-[32px]
border border-white/10
bg-[radial-gradient(circle_at_top_left,rgba(99,102,241,0.12),transparent_35%),linear-gradient(135deg,rgba(17,24,39,.75),rgba(30,41,59,.65),rgba(15,23,42,.75))]
backdrop-blur-xl
px-6 py-10
shadow-[0_24px_80px_rgba(0,0,0,.35)]">
      <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(15,23,42,0.02),rgba(99,102,241,0.05))]" />
      <div className="relative grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-white/80 px-3 py-2 text-sm font-semibold text-indigo-600 shadow-sm">
            <Sparkles size={16} className="text-indigo-500" />
            About EventHub
          </div>
          <h1 className="max-w-xl text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">
            We build the infrastructure that keeps memorable events running smoothly.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600 md:text-lg">
            At EventHub, we believe that great events change the world. Whether it’s a global tech conference, a local community meetup,
            or a private corporate gala, the magic happens when people connect.
          </p>
          <p className="mt-4 max-w-2xl text-base leading-8 text-slate-600 md:text-lg">
            However, we also know the pain of coordinating schedules, selling tickets, and keeping attendees informed. That’s why we built EventHub.
            We are a comprehensive event management platform designed to eliminate the logistical headaches so you can focus on the experience.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link to="/events" className="btn btn-primary inline-flex items-center justify-center gap-2 rounded-2xl px-6 py-3.5 text-base font-semibold shadow-[0_18px_34px_rgba(91,95,239,0.2)]">
              Explore events
              <ArrowRight size={18} />
            </Link>
            <Link to="/create-event" className="btn btn-primary inline-flex items-center justify-center gap-2 rounded-2xl px-6 py-3.5 text-base font-semibold shadow-[0_18px_34px_rgba(91,95,239,0.2)]">
              Create your event
            </Link>
          </div>
        </div>

        <div className="relative">
          <div className=" rounded-[28px]
  border border-white/10
  bg-gradient-to-br
  from-slate-900/70
  via-slate-800/60
  to-slate-900/70
  backdrop-blur-2xl
  p-5
  shadow-[0_20px_60px_rgba(0,0,0,.45)]
  ">
            <div className="mb-4 flex items-center justify-between rounded-2xl bg-slate-900 px-4 py-3 text-white">
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-slate-300">Mission</p>
                <p className="mt-1 text-lg font-semibold">To empower organizers</p>
              </div>
              <Users className="text-indigo-300" size={26} />
            </div>

            <div className="space-y-3">
              {values.map((item) => (
                <div key={item} className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-3">
                  <span className="mt-1 inline-flex h-6 w-6 items-center justify-center rounded-full bg-indigo-100 text-xs font-bold text-indigo-600">✓</span>
                  <p className="text-sm leading-6 text-slate-700">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>

    <section className="mt-12 grid gap-6 md:grid-cols-3">
      {impactPoints.map(({ icon: Icon, title, description }) => (
        <div
          key={title}
          className="group relative overflow-hidden rounded-[24px] border border-white/10 bg-gradient-to-br from-slate-900/70 via-slate-800/60 to-slate-900/70 p-6 shadow-[0_20px_60px_rgba(2,6,23,0.45)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:border-indigo-400/30 hover:shadow-[0_25px_60px_rgba(99,102,241,.18)] before:absolute before:inset-0 before:rounded-[24px] before:bg-gradient-to-br before:from-indigo-500/5 before:via-violet-500/3 before:to-transparent before:opacity-0 before:transition-opacity before:duration-500 hover:before:opacity-100"
        >
          <div className="relative z-10">
            <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-500/15 ring-1 ring-indigo-400/20 text-indigo-300 transition-all duration-300 group-hover:scale-110 group-hover:bg-indigo-500/25">
              <Icon size={22} />
            </div>
            <h3 className="text-xl font-semibold text-white">{title}</h3>
            <p className="mt-3 text-sm leading-7 text-slate-300">{description}</p>
          </div>
        </div>
      ))}
    </section>

    <section className="mt-12 rounded-[28px] border border-slate-200 bg-slate-900 p-7 text-white shadow-[0_24px_70px_rgba(15,23,42,0.12)] md:p-10">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-300">Our mission</p>
      <h2 className="mt-4 text-3xl font-bold md:text-4xl">To empower organizers to create unforgettable moments</h2>
      <p className="mt-5 max-w-4xl text-base leading-8 text-slate-300 md:text-lg">
        From ticketing and registration to real-time analytics and attendee engagement, EventHub provides the infrastructure to make your event flawless.
        We are a team of event enthusiasts and tech innovators dedicated to making the process of hosting as exciting as the event itself.
      </p>
      <p className="mt-4 max-w-4xl text-base leading-8 text-slate-300 md:text-lg">
        Our mission is simple: to provide the smartest, simplest tools in the industry so organizers can focus on building experiences that matter.
      </p>
    </section>
  </div>
)

export default About
