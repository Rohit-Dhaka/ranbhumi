import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  GraduationCap,
} from "lucide-react";
import { Link } from "react-router-dom";

const CTA = () => {
  return (
    <section className="overflow-hidden bg-white py-20 md:py-28 lg:py-32">
      <div className="container">
        <div className="relative overflow-hidden rounded-[2rem] bg-primary">

          {/* ================= BACKGROUND ================= */}
          <div className="pointer-events-none absolute inset-0">

            {/* Yellow Glow */}
            <div className="absolute right-[-120px] top-[-140px] h-[420px] w-[420px] rounded-full bg-accent/10 blur-[100px]" />

            {/* Circle */}
            <div className="absolute bottom-[-180px] left-[-120px] h-[400px] w-[400px] rounded-full border-[70px] border-white/[0.025]" />

            {/* Grid Lines */}
            <div className="absolute right-[18%] top-0 hidden h-full w-px bg-white/[0.04] lg:block" />

            <div className="absolute right-[36%] top-0 hidden h-full w-px bg-white/[0.025] lg:block" />
          </div>

          {/* ================= CONTENT ================= */}
          <div className="relative grid lg:grid-cols-[1fr_0.42fr]">

            {/* LEFT */}
            <div className="p-7 sm:p-10 md:p-14 lg:p-16">

              {/* Label */}
              <div className="flex items-center gap-3">
                <span className="h-px w-10 bg-accent" />

                <span className="font-Poppins text-[10px] font-semibold uppercase tracking-[0.18em] text-white/40">
                  Begin Your Journey
                </span>
              </div>

              {/* Heading */}
              <h2 className="mt-7 max-w-3xl font-Outfit text-4xl font-semibold leading-[1.02] tracking-[-0.04em] text-white sm:text-5xl md:text-6xl lg:text-[5rem]">
                Your future
                <br />
                starts with
                <br />

                <span className="text-accent">
                  one decision.
                </span>
              </h2>

              {/* Description */}
              <p className="mt-7 max-w-xl font-Poppins text-sm leading-6 text-white/45 sm:text-base">
                Take the first step towards a stronger academic
                foundation, practical skills, and a future built
                with confidence at Ranbhumi.
              </p>

              {/* Buttons */}
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">

                <Link
                  to="/admissions"
                  className="group inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-6 py-3.5 font-Poppins text-sm font-semibold text-primary transition-all duration-300 hover:bg-[#eab308]"
                >
                  Explore Admissions

                  <ArrowUpRight
                    size={17}
                    className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </Link>

                <Link
                  to="/contact"
                  className="group inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 px-6 py-3.5 font-Poppins text-sm font-semibold text-white transition-all duration-300 hover:border-white/25 hover:bg-white/5"
                >
                  Talk to Us

                  <ArrowRight
                    size={17}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Link>

              </div>
            </div>

            {/* ================= RIGHT INFO ================= */}
            <div className="relative flex flex-col justify-end border-t border-white/10 p-7 sm:p-10 lg:border-l lg:border-t-0 lg:p-10">

              {/* Icon */}
              <div className="mb-auto">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent text-primary">
                  <GraduationCap size={21} />
                </div>
              </div>

              {/* Upcoming Batch */}
              <div className="mt-14 lg:mt-0">

                <p className="font-Poppins text-[9px] font-semibold uppercase tracking-[0.16em] text-white/30">
                  Next Admission
                </p>

                <h3 className="mt-2 font-Outfit text-2xl font-semibold text-white">
                  September 2026
                </h3>

                <p className="mt-2 font-Poppins text-xs leading-5 text-white/40">
                  Admissions are currently open for the
                  upcoming academic session.
                </p>

                <Link
                  to="/admissions/batches"
                  className="group mt-6 flex items-center justify-between border-t border-white/10 pt-4"
                >
                  <span className="font-Poppins text-xs font-semibold text-white">
                    View Upcoming Batch
                  </span>

                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-white transition-all duration-300 group-hover:bg-accent group-hover:text-primary">
                    <CalendarDays size={14} />
                  </span>
                </Link>

              </div>
            </div>

          </div>

          {/* ================= BOTTOM STRIP ================= */}
          <div className="relative border-t border-white/10 px-7 py-5 sm:px-10 md:px-14 lg:px-16">

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

              <p className="font-Poppins text-[10px] uppercase tracking-[0.14em] text-white/25">
                Admissions open · 2026
              </p>

              <div className="flex items-center gap-3">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />

                <span className="font-Poppins text-[10px] text-white/30">
                  Limited seats available
                </span>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default CTA;