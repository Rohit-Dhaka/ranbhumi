import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Clock3,
  MapPin,
} from "lucide-react";

import { Link } from "react-router-dom";

const events = [
  {
    id: 1,
    month: "SEP",
    date: "08",
    year: "2026",
    title: "New Academic Session",
    category: "Academic",
    description:
      "A new academic journey begins with orientation, introductions and campus activities.",
    time: "09:00 AM",
    location: "Main Campus",
    featured: true,
  },
  {
    id: 2,
    month: "SEP",
    date: "18",
    year: "2026",
    title: "Student Orientation",
    category: "Students",
    description:
      "An introduction to Ranbhumi, our learning environment and student community.",
    time: "10:00 AM",
    location: "Auditorium",
  },
  {
    id: 3,
    month: "OCT",
    date: "02",
    year: "2026",
    title: "Teachers & Mentors Meet",
    category: "Faculty",
    description:
      "An interactive session connecting students, parents, teachers and mentors.",
    time: "11:00 AM",
    location: "Seminar Hall",
  },
  {
    id: 4,
    month: "OCT",
    date: "15",
    year: "2026",
    title: "Annual Cultural Day",
    category: "Events",
    description:
      "A celebration of creativity, culture, talent and the Ranbhumi community.",
    time: "09:30 AM",
    location: "Ranbhumi Campus",
  },
];

const Events = () => {
  return (
    <section className="overflow-hidden bg-white py-20 md:py-28 lg:py-32">
      <div className="container">

        {/* ================= HEADER ================= */}
        <div className="flex flex-col gap-7 md:flex-row md:items-end md:justify-between">

          <div className="max-w-2xl">
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-10 bg-accent" />

              <span className="font-Poppins text-xs font-semibold uppercase tracking-[0.18em] text-black/45">
                What's Happening
              </span>
            </div>

            <h2 className="font-Outfit text-4xl font-semibold leading-[1.05] tracking-tight text-primary sm:text-5xl lg:text-6xl">
              Events that bring
              <br />

              <span className="text-black/35">
                us together.
              </span>
            </h2>

            <p className="mt-5 max-w-xl font-Poppins text-sm leading-6 text-black/50 sm:text-base">
              From academic milestones to cultural celebrations,
              discover what's happening across the Ranbhumi
              community.
            </p>
          </div>

          {/* View All */}
          <Link
            to="/events"
            className="group inline-flex w-fit items-center gap-2 border-b border-black/15 pb-2 font-Poppins text-sm font-semibold text-primary transition-all duration-300 hover:border-accent"
          >
            View All Events

            <ArrowUpRight
              size={16}
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </div>

        {/* ================= FEATURED EVENT ================= */}
        <div className="mt-14 overflow-hidden rounded-[2rem] bg-primary text-white">

          <div className="grid lg:grid-cols-[0.65fr_1.35fr]">

            {/* DATE */}
            <div className="relative flex min-h-[280px] flex-col justify-between overflow-hidden bg-accent p-7 text-primary sm:p-10">

              {/* Decoration */}
              <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full border-[35px] border-primary/5" />

              <div className="relative">
                <p className="font-Poppins text-[10px] font-semibold uppercase tracking-[0.18em]">
                  Featured Event
                </p>

                <div className="mt-8">
                  <span className="font-Poppins text-sm font-semibold uppercase tracking-wider">
                    {events[0].month}
                  </span>

                  <p className="font-Outfit text-7xl font-semibold leading-none tracking-[-0.06em] sm:text-8xl">
                    {events[0].date}
                  </p>

                  <p className="mt-1 font-Outfit text-xl font-semibold">
                    {events[0].year}
                  </p>
                </div>
              </div>

              <div className="relative mt-8">
                <span className="inline-flex rounded-full bg-primary px-3 py-1.5 font-Poppins text-[9px] font-semibold uppercase tracking-wider text-white">
                  Upcoming
                </span>
              </div>
            </div>

            {/* EVENT CONTENT */}
            <div className="p-7 sm:p-10 lg:p-12">

              <div className="flex h-full flex-col justify-between">

                <div>
                  <div className="flex items-center gap-3">
                    <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 font-Poppins text-[9px] font-semibold uppercase tracking-[0.14em] text-white/50">
                      {events[0].category}
                    </span>

                    <span className="h-1 w-1 rounded-full bg-accent" />

                    <span className="font-Poppins text-[9px] uppercase tracking-wider text-white/30">
                      Ranbhumi Community
                    </span>
                  </div>

                  <h3 className="mt-5 font-Outfit text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
                    {events[0].title}
                  </h3>

                  <p className="mt-4 max-w-xl font-Poppins text-sm leading-6 text-white/45">
                    {events[0].description}
                  </p>
                </div>

                {/* Details */}
                <div className="mt-10">

                  <div className="grid grid-cols-2 gap-5 border-y border-white/10 py-5 sm:grid-cols-3">

                    <div className="flex items-start gap-3">
                      <Clock3
                        size={16}
                        className="mt-0.5 shrink-0 text-accent"
                      />

                      <div>
                        <p className="font-Poppins text-[9px] uppercase tracking-wider text-white/30">
                          Time
                        </p>

                        <p className="mt-1 font-Poppins text-xs font-medium text-white/75">
                          {events[0].time}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <MapPin
                        size={16}
                        className="mt-0.5 shrink-0 text-accent"
                      />

                      <div>
                        <p className="font-Poppins text-[9px] uppercase tracking-wider text-white/30">
                          Location
                        </p>

                        <p className="mt-1 font-Poppins text-xs font-medium text-white/75">
                          {events[0].location}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <CalendarDays
                        size={16}
                        className="mt-0.5 shrink-0 text-accent"
                      />

                      <div>
                        <p className="font-Poppins text-[9px] uppercase tracking-wider text-white/30">
                          Date
                        </p>

                        <p className="mt-1 font-Poppins text-xs font-medium text-white/75">
                          {events[0].date} {events[0].month}
                        </p>
                      </div>
                    </div>

                  </div>

                  {/* CTA */}
                  <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                    <Link
                      to={`/events/${events[0].id}`}
                      className="group inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3 font-Poppins text-xs font-semibold text-primary transition-all duration-300 hover:bg-[#eab308]"
                    >
                      Event Details

                      <ArrowUpRight
                        size={15}
                        className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </Link>

                    <Link
                      to="/contact"
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 px-5 py-3 font-Poppins text-xs font-semibold text-white transition-all duration-300 hover:border-white/25 hover:bg-white/5"
                    >
                      Contact Us

                      <ArrowRight size={15} />
                    </Link>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>

        {/* ================= UPCOMING EVENTS ================= */}
        <div className="mt-6">

          <div className="mb-5 flex items-center justify-between">
            <p className="font-Poppins text-[10px] font-semibold uppercase tracking-[0.16em] text-black/35">
              More Upcoming Events
            </p>

            <div className="flex items-center gap-2">
              <span className="h-px w-8 bg-black/10" />
              <span className="font-Poppins text-[10px] text-black/30">
                2026
              </span>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-3">

            {events.slice(1).map((event) => (
              <Link
                key={event.id}
                to={`/events/${event.id}`}
                className="group rounded-[1.5rem] border border-black/10 bg-[#F7F7F4] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-black/15 hover:bg-white hover:shadow-[0_15px_45px_rgba(0,0,0,0.06)] sm:p-6"
              >

                {/* Date */}
                <div className="flex items-start justify-between">

                  <div className="flex h-16 w-16 flex-col items-center justify-center rounded-xl bg-white">
                    <span className="font-Poppins text-[9px] font-semibold uppercase tracking-wider text-black/35">
                      {event.month}
                    </span>

                    <span className="font-Outfit text-2xl font-semibold leading-none text-primary">
                      {event.date}
                    </span>
                  </div>

                  <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-black/10 transition-all duration-300 group-hover:border-accent group-hover:bg-accent">
                    <ArrowUpRight size={15} />
                  </span>
                </div>

                {/* Content */}
                <div className="mt-6">

                  <span className="font-Poppins text-[9px] font-semibold uppercase tracking-[0.14em] text-black/35">
                    {event.category}
                  </span>

                  <h3 className="mt-1 font-Outfit text-xl font-semibold text-primary">
                    {event.title}
                  </h3>

                  <p className="mt-3 font-Poppins text-xs leading-5 text-black/40">
                    {event.description}
                  </p>

                </div>

                {/* Details */}
                <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 border-t border-black/10 pt-4">

                  <span className="flex items-center gap-1.5 font-Poppins text-[10px] text-black/40">
                    <Clock3 size={12} />
                    {event.time}
                  </span>

                  <span className="flex items-center gap-1.5 font-Poppins text-[10px] text-black/40">
                    <MapPin size={12} />
                    {event.location}
                  </span>

                </div>
              </Link>
            ))}

          </div>
        </div>

        {/* ================= BOTTOM CTA ================= */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-black/10 bg-[#F7F7F4] p-5 sm:flex-row sm:items-center sm:p-6">

          <div>
            <p className="font-Outfit text-lg font-semibold text-primary">
              Don't miss what's happening.
            </p>

            <p className="mt-1 font-Poppins text-xs text-black/40">
              Explore the complete Ranbhumi events calendar.
            </p>
          </div>

          <Link
            to="/events"
            className="group inline-flex items-center gap-2 font-Poppins text-xs font-semibold text-primary"
          >
            Explore Events

            <ArrowRight
              size={15}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>

        </div>

      </div>
    </section>
  );
};

export default Events;