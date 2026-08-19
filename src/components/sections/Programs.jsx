import {
  
  ArrowUpRight,
  BookOpen,
  BriefcaseBusiness,
  Code2,
  GraduationCap,
  Layers3,
} from "lucide-react";

import { Link } from "react-router-dom";

const programs = [
  {
    id: 1,
    number: "01",
    title: "Foundation Program",
    shortTitle: "Foundation",
    description:
      "Build strong academic fundamentals, develop curiosity, and create the right foundation for future learning.",
    duration: "12 Months",
    category: "Academic",
    icon: GraduationCap,
    featured: true,
  },
  {
    id: 2,
    number: "02",
    title: "Advanced Learning",
    shortTitle: "Advanced",
    description:
      "Deepen subject knowledge and develop stronger analytical and problem-solving abilities.",
    duration: "10 Months",
    category: "Academic",
    icon: BookOpen,
  },
  {
    id: 3,
    number: "03",
    title: "Skill Development",
    shortTitle: "Skills",
    description:
      "Practical programs focused on communication, technology, creativity, and future-ready skills.",
    duration: "6 Months",
    category: "Skills",
    icon: Code2,
  },
  {
    id: 4,
    number: "04",
    title: "Career Preparation",
    shortTitle: "Career",
    description:
      "Prepare students for higher education, professional opportunities, and the changing world of work.",
    duration: "6 Months",
    category: "Career",
    icon: BriefcaseBusiness,
  },
];

const Programs = () => {
  return (
    <section className="overflow-hidden bg-white py-20 md:py-28 lg:py-32">
      <div className="container">

        {/* ================= HEADER ================= */}
        <div className="flex flex-col gap-7 md:flex-row md:items-end md:justify-between">
          
          <div className="max-w-2xl">
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-10 bg-accent" />

              <span className="font-Poppins text-xs font-semibold uppercase tracking-[0.18em] text-black/45">
                Our Programs
              </span>
            </div>

            <h2 className="font-Outfit text-4xl font-semibold leading-[1.05] tracking-tight text-primary sm:text-5xl lg:text-6xl">
              Learning designed
              <br />

              <span className="text-black/35">
                for what comes next.
              </span>
            </h2>

            <p className="mt-5 max-w-xl font-Poppins text-sm leading-6 text-black/50 sm:text-base">
              From strong academic foundations to practical
              skills and career preparation, our programs are
              designed around the different stages of a student's
              journey.
            </p>
          </div>

          {/* View All */}
          <Link
            to="/programs"
            className="group inline-flex w-fit items-center gap-2 border-b border-black/15 pb-2 font-Poppins text-sm font-semibold text-primary transition-all duration-300 hover:border-accent"
          >
            Explore All Programs

            <ArrowUpRight
              size={16}
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </div>

        {/* ================= PROGRAM LAYOUT ================= */}
        <div className="mt-14 grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">

          {/* =================================================
              FEATURED PROGRAM
          ================================================== */}
          <div className="group relative overflow-hidden rounded-[2rem] bg-primary p-7 text-white sm:p-10 lg:min-h-[600px]">

            {/* Background Decoration */}
            <div className="pointer-events-none absolute right-[-100px] top-[-100px] h-[300px] w-[300px] rounded-full border-[60px] border-white/[0.025]" />

            <div className="pointer-events-none absolute bottom-[-100px] left-[-100px] h-[300px] w-[300px] rounded-full bg-accent/[0.06] blur-[80px]" />

            {/* Top */}
            <div className="relative flex items-start justify-between">
              
              <span className="font-Outfit text-sm font-semibold text-white/30">
                {programs[0].number}
              </span>

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent text-primary transition-transform duration-300 group-hover:rotate-6">
                <GraduationCap size={21} />
              </div>
            </div>

            {/* Content */}
            <div className="relative mt-24 max-w-xl lg:mt-32">
              
              <div className="flex items-center gap-3">
                <span className="rounded-full bg-white/10 px-3 py-1.5 font-Poppins text-[9px] font-semibold uppercase tracking-[0.14em] text-white/55">
                  {programs[0].category}
                </span>

                <span className="h-1 w-1 rounded-full bg-accent" />

                <span className="font-Poppins text-[9px] uppercase tracking-[0.14em] text-white/35">
                  Featured Program
                </span>
              </div>

              <h3 className="mt-5 font-Outfit text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
                {programs[0].title}
              </h3>

              <p className="mt-5 max-w-lg font-Poppins text-sm leading-6 text-white/45">
                {programs[0].description}
              </p>
            </div>

            {/* Bottom */}
            <div className="relative mt-12 lg:absolute lg:bottom-10 lg:left-10 lg:right-10">
              
              <div className="flex flex-col gap-5 border-t border-white/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
                
                <div>
                  <p className="font-Poppins text-[9px] uppercase tracking-wider text-white/30">
                    Duration
                  </p>

                  <p className="mt-1 font-Outfit text-lg font-semibold text-white">
                    {programs[0].duration}
                  </p>
                </div>

                <Link
                  to={`/programs/${programs[0].id}`}
                  className="group/btn inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3 font-Poppins text-xs font-semibold text-primary transition-all duration-300 hover:bg-[#eab308]"
                >
                  View Program

                  <ArrowUpRight
                    size={15}
                    className="transition-transform duration-300 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5"
                  />
                </Link>
              </div>
            </div>
          </div>

          {/* =================================================
              PROGRAM LIST
          ================================================== */}
          <div className="flex flex-col gap-4">
            
            {programs.slice(1).map((program) => {
              const Icon = program.icon;

              return (
                <Link
                  key={program.id}
                  to={`/programs/${program.id}`}
                  className="group flex flex-1 flex-col justify-between rounded-[1.5rem] border border-black/10 bg-[#F7F7F4] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-black/15 hover:bg-white hover:shadow-[0_15px_45px_rgba(0,0,0,0.06)] sm:p-7"
                >
                  {/* Top */}
                  <div className="flex items-start justify-between gap-5">
                    
                    <div className="flex items-start gap-4">
                      
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-primary transition-colors duration-300 group-hover:bg-accent">
                        <Icon size={19} />
                      </div>

                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-Poppins text-[9px] font-semibold uppercase tracking-wider text-black/30">
                            {program.number}
                          </span>

                          <span className="h-1 w-1 rounded-full bg-accent" />

                          <span className="font-Poppins text-[9px] font-semibold uppercase tracking-wider text-black/30">
                            {program.category}
                          </span>
                        </div>

                        <h3 className="mt-1 font-Outfit text-xl font-semibold text-primary sm:text-2xl">
                          {program.title}
                        </h3>
                      </div>
                    </div>

                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-black/10 text-primary transition-all duration-300 group-hover:border-accent group-hover:bg-accent">
                      <ArrowUpRight size={15} />
                    </div>
                  </div>

                  {/* Description */}
                  <p className="mt-6 max-w-lg font-Poppins text-xs leading-5 text-black/45 sm:text-sm">
                    {program.description}
                  </p>

                  {/* Bottom */}
                  <div className="mt-6 flex items-center justify-between border-t border-black/10 pt-4">
                    <span className="font-Poppins text-[10px] font-medium uppercase tracking-wider text-black/35">
                      Program Duration
                    </span>

                    <span className="font-Poppins text-xs font-semibold text-primary">
                      {program.duration}
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* ================= BOTTOM STRIP ================= */}
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          
          <div className="flex items-center gap-4 rounded-2xl border border-black/10 bg-[#F7F7F4] p-5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent">
              <GraduationCap size={17} />
            </div>

            <div>
              <p className="font-Outfit text-base font-semibold text-primary">
                Academic Excellence
              </p>

              <p className="mt-1 font-Poppins text-[10px] text-black/40">
                Strong foundations
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 rounded-2xl border border-black/10 bg-[#F7F7F4] p-5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent">
              <Layers3 size={17} />
            </div>

            <div>
              <p className="font-Outfit text-base font-semibold text-primary">
                Practical Learning
              </p>

              <p className="mt-1 font-Poppins text-[10px] text-black/40">
                Learn by doing
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 rounded-2xl border border-black/10 bg-[#F7F7F4] p-5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent">
              <BriefcaseBusiness size={17} />
            </div>

            <div>
              <p className="font-Outfit text-base font-semibold text-primary">
                Future Ready
              </p>

              <p className="mt-1 font-Poppins text-[10px] text-black/40">
                Skills for tomorrow
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Programs;