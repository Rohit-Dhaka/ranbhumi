import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Clock3,
  MapPin,
  Users,
} from "lucide-react";
import { Link } from "react-router-dom";

const batches = [
  {
    id: 1,
    month: "SEP",
    date: "15",
    year: "2026",
    title: "Foundation Program",
    category: "Academic Program",
    duration: "12 Months",
    mode: "On Campus",
    location: "Ranbhumi Campus",
    seats: "Limited Seats",
    status: "Admissions Open",
  },
  {
    id: 2,
    month: "OCT",
    date: "05",
    year: "2026",
    title: "Advanced Learning Program",
    category: "Academic Program",
    duration: "10 Months",
    mode: "On Campus",
    location: "Ranbhumi Campus",
    seats: "Limited Seats",
    status: "Applications Open",
  },
  {
    id: 3,
    month: "NOV",
    date: "12",
    year: "2026",
    title: "Skill Development Program",
    category: "Special Program",
    duration: "6 Months",
    mode: "Hybrid",
    location: "Ranbhumi Campus",
    seats: "Available",
    status: "Coming Soon",
  },
];

const UpcomingBatches = () => {
  return (
    <section className="relative overflow-hidden bg-[#F7F7F4] py-20 md:py-28 lg:py-32">
      
      {/* ================= BACKGROUND ================= */}
      <div className="pointer-events-none absolute right-[-150px] top-[-150px] h-[400px] w-[400px] rounded-full bg-accent/10 blur-[120px]" />

      <div className="container relative">

        {/* ================= HEADER ================= */}
        <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
          
          <div className="max-w-2xl">
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-10 bg-accent" />

              <span className="font-Poppins text-xs font-semibold uppercase tracking-[0.18em] text-black/45">
                Admissions
              </span>
            </div>

            <h2 className="font-Outfit text-4xl font-semibold leading-tight tracking-tight text-primary sm:text-5xl lg:text-6xl">
              Upcoming
              <br />

              <span className="text-black/35">
                batches.
              </span>
            </h2>

            <p className="mt-5 max-w-xl font-Poppins text-sm leading-6 text-black/50 sm:text-base">
              Find the right time to begin your journey with
              Ranbhumi. Explore upcoming programs, schedules,
              and admission availability.
            </p>
          </div>

          {/* View All */}
          <Link
            to="/admissions/batches"
            className="group inline-flex w-fit items-center gap-2 border-b border-black/15 pb-2 font-Poppins text-sm font-semibold text-primary transition-all duration-300 hover:border-accent"
          >
            View All Batches

            <ArrowUpRight
              size={16}
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </div>

        {/* ================= FEATURED BATCH ================= */}
        <div className="mt-14 overflow-hidden rounded-[2rem] bg-primary text-white">
          
          <div className="grid lg:grid-cols-[0.8fr_1.2fr]">

            {/* Date Block */}
            <div className="relative flex min-h-[300px] flex-col justify-between overflow-hidden bg-accent p-7 text-primary sm:p-10 lg:min-h-[400px]">
              
              {/* Decorative */}
              <div className="absolute -right-20 -top-20 h-52 w-52 rounded-full border-[30px] border-primary/5" />

              <div className="relative">
                <p className="font-Poppins text-xs font-semibold uppercase tracking-[0.18em]">
                  Next Batch
                </p>

                <div className="mt-8">
                  <p className="font-Outfit text-7xl font-semibold leading-none tracking-[-0.05em] sm:text-8xl">
                    {batches[0].date}
                  </p>

                  <p className="mt-2 font-Outfit text-2xl font-semibold">
                    {batches[0].month} {batches[0].year}
                  </p>
                </div>
              </div>

              <div className="relative mt-10">
                <span className="inline-flex items-center gap-2 rounded-full bg-primary px-3 py-1.5 font-Poppins text-[10px] font-semibold uppercase tracking-wider text-white">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  {batches[0].status}
                </span>
              </div>
            </div>

            {/* Batch Information */}
            <div className="p-7 sm:p-10 lg:p-12">
              
              <div className="flex flex-col justify-between gap-10 lg:h-full">
                
                <div>
                  <div className="flex items-center gap-3">
                    <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 font-Poppins text-[10px] font-semibold uppercase tracking-wider text-white/50">
                      {batches[0].category}
                    </span>

                    <span className="h-1 w-1 rounded-full bg-accent" />

                    <span className="font-Poppins text-[10px] uppercase tracking-wider text-white/40">
                      Admissions Open
                    </span>
                  </div>

                  <h3 className="mt-5 max-w-xl font-Outfit text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
                    {batches[0].title}
                  </h3>

                  <p className="mt-4 max-w-xl font-Poppins text-sm leading-6 text-white/45">
                    A structured learning experience designed
                    to build strong foundations, practical
                    understanding, and confidence.
                  </p>
                </div>

                {/* Details */}
                <div>
                  <div className="grid grid-cols-2 gap-4 border-y border-white/10 py-5 sm:grid-cols-4">
                    
                    <div>
                      <Clock3
                        size={16}
                        className="text-accent"
                      />

                      <p className="mt-2 font-Poppins text-[10px] uppercase tracking-wider text-white/35">
                        Duration
                      </p>

                      <p className="mt-1 font-Poppins text-xs font-medium text-white/80">
                        {batches[0].duration}
                      </p>
                    </div>

                    <div>
                      <Users
                        size={16}
                        className="text-accent"
                      />

                      <p className="mt-2 font-Poppins text-[10px] uppercase tracking-wider text-white/35">
                        Seats
                      </p>

                      <p className="mt-1 font-Poppins text-xs font-medium text-white/80">
                        {batches[0].seats}
                      </p>
                    </div>

                    <div>
                      <MapPin
                        size={16}
                        className="text-accent"
                      />

                      <p className="mt-2 font-Poppins text-[10px] uppercase tracking-wider text-white/35">
                        Location
                      </p>

                      <p className="mt-1 font-Poppins text-xs font-medium text-white/80">
                        {batches[0].location}
                      </p>
                    </div>

                    <div>
                      <CalendarDays
                        size={16}
                        className="text-accent"
                      />

                      <p className="mt-2 font-Poppins text-[10px] uppercase tracking-wider text-white/35">
                        Mode
                      </p>

                      <p className="mt-1 font-Poppins text-xs font-medium text-white/80">
                        {batches[0].mode}
                      </p>
                    </div>
                  </div>

                  {/* CTA */}
                  <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                    <Link
                      to={`/admissions/batches/${batches[0].id}`}
                      className="group inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3 font-Poppins text-xs font-semibold text-primary transition-all duration-300 hover:bg-[#eab308]"
                    >
                      View Batch Details

                      <ArrowUpRight
                        size={15}
                        className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </Link>

                    <Link
                      to="/apply"
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 px-5 py-3 font-Poppins text-xs font-semibold text-white transition-all duration-300 hover:border-white/25 hover:bg-white/5"
                    >
                      Apply Now

                      <ArrowRight size={15} />
                    </Link>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* ================= OTHER BATCHES ================= */}
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          
          {batches.slice(1).map((batch) => (
            <div
              key={batch.id}
              className="group rounded-2xl border border-black/10 bg-white p-5 transition-all duration-300 hover:border-black/15 hover:shadow-[0_15px_45px_rgba(0,0,0,0.06)] sm:p-6"
            >
              <div className="flex gap-5">
                
                {/* Date */}
                <div className="flex h-20 w-20 shrink-0 flex-col items-center justify-center rounded-xl bg-[#F1F1ED]">
                  <span className="font-Poppins text-[9px] font-semibold uppercase tracking-wider text-black/40">
                    {batch.month}
                  </span>

                  <span className="font-Outfit text-3xl font-semibold leading-none text-primary">
                    {batch.date}
                  </span>

                  <span className="font-Poppins text-[9px] text-black/35">
                    {batch.year}
                  </span>
                </div>

                {/* Content */}
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-Poppins text-[9px] font-semibold uppercase tracking-[0.12em] text-black/35">
                        {batch.category}
                      </p>

                      <h3 className="mt-1 font-Outfit text-xl font-semibold text-primary">
                        {batch.title}
                      </h3>
                    </div>

                    <span className="hidden rounded-full bg-accent/20 px-2.5 py-1 font-Poppins text-[9px] font-semibold text-black/60 sm:block">
                      {batch.status}
                    </span>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
                    <span className="font-Poppins text-[10px] text-black/40">
                      {batch.duration}
                    </span>

                    <span className="font-Poppins text-[10px] text-black/40">
                      {batch.mode}
                    </span>

                    <span className="font-Poppins text-[10px] text-black/40">
                      {batch.seats}
                    </span>
                  </div>
                </div>
              </div>

              <Link
                to={`/admissions/batches/${batch.id}`}
                className="mt-5 flex items-center justify-between border-t border-black/10 pt-4"
              >
                <span className="font-Poppins text-xs font-semibold text-primary">
                  View Program
                </span>

                <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-black/10 transition-all duration-300 group-hover:border-accent group-hover:bg-accent">
                  <ArrowRight size={14} />
                </span>
              </Link>
            </div>
          ))}

        </div>

        {/* ================= BOTTOM NOTE ================= */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-black/10 bg-white p-5 sm:flex-row sm:items-center sm:p-6">
          <div>
            <p className="font-Outfit text-lg font-semibold text-primary">
              Looking for a different program?
            </p>

            <p className="mt-1 font-Poppins text-xs text-black/45">
              Explore all available programs and upcoming admissions.
            </p>
          </div>

          <Link
            to="/programs"
            className="group inline-flex items-center gap-2 font-Poppins text-xs font-semibold text-primary"
          >
            Explore Programs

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

export default UpcomingBatches;