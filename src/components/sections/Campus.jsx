import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  BookOpen,
  Dumbbell,
  FlaskConical,
  MapPin,
  Monitor,
  Users,
} from "lucide-react";

import { Link } from "react-router-dom";

const facilities = [
  {
    id: 1,
    title: "Modern Classrooms",
    description:
      "Comfortable and focused spaces designed for effective learning.",
    icon: Monitor,
    image:
      "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 2,
    title: "Learning Library",
    description:
      "A dedicated space for reading, research and independent learning.",
    icon: BookOpen,
    image:
      "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 3,
    title: "Science & Labs",
    description:
      "Practical learning environments for exploration and experimentation.",
    icon: FlaskConical,
    image:
      "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 4,
    title: "Activity Spaces",
    description:
      "Flexible spaces for events, collaboration and student activities.",
    icon: Users,
    image:
      "https://images.unsplash.com/photo-1529390079861-591de354faf5?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 5,
    title: "Sports & Recreation",
    description:
      "Spaces that encourage movement, teamwork and healthy development.",
    icon: Dumbbell,
    image:
      "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=1000&q=85",
  },
];
const Campus = () => {
  return (
    <section className="overflow-hidden bg-[#F7F7F4] py-20 md:py-28 lg:py-32">
      <div className="container">

        {/* ================= HEADER ================= */}
        <div className="flex flex-col gap-7 md:flex-row md:items-end md:justify-between">

          <div className="max-w-2xl">
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-10 bg-accent" />

              <span className="font-Poppins text-xs font-semibold uppercase tracking-[0.18em] text-black/45">
                Our Campus
              </span>
            </div>

            <h2 className="font-Outfit text-4xl font-semibold leading-[1.05] tracking-tight text-primary sm:text-5xl lg:text-6xl">
              A place to
              <br />

              <span className="text-black/35">
                learn & grow.
              </span>
            </h2>

            <p className="mt-5 max-w-xl font-Poppins text-sm leading-6 text-black/50 sm:text-base">
              Our campus is designed to give students an environment
              where learning, exploration, collaboration and personal
              growth can happen together.
            </p>
          </div>

          <Link
            to="/campus"
            className="group inline-flex w-fit items-center gap-2 border-b border-black/15 pb-2 font-Poppins text-sm font-semibold text-primary transition-all duration-300 hover:border-accent"
          >
            Explore Campus

            <ArrowUpRight
              size={16}
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </div>

        {/* ================= CAMPUS HERO ================= */}
        <div className="mt-14 grid gap-4 lg:grid-cols-[1.4fr_0.6fr]">

          {/* Main Image */}
          <div className="group relative min-h-[430px] overflow-hidden rounded-[2rem] bg-[#E5E5E0] lg:min-h-[600px]">

            <img
              src="/images/campus/campus-main.webp"
              alt="Ranbhumi Campus"
              className="
                absolute inset-0
                h-full w-full
                object-cover
                transition-transform
                duration-700
                group-hover:scale-105
              "
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />

            {/* Location */}
            <div className="absolute left-6 top-6 flex items-center gap-2 rounded-full bg-black/30 px-3 py-2 backdrop-blur-md">
              <MapPin
                size={13}
                className="text-accent"
              />

              <span className="font-Poppins text-[9px] font-semibold uppercase tracking-[0.12em] text-white">
                Ranbhumi Campus
              </span>
            </div>

            {/* Content */}
            <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">

              <div className="flex items-center gap-2">
                <Building2
                  size={16}
                  className="text-accent"
                />

                <span className="font-Poppins text-[10px] font-semibold uppercase tracking-[0.15em] text-white/60">
                  The Learning Environment
                </span>
              </div>

              <h3 className="mt-2 max-w-2xl font-Outfit text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-5xl">
                Built around the
                <br />
                student experience.
              </h3>

            </div>
          </div>

          {/* ================= SIDE INFO ================= */}
          <div className="flex flex-col gap-4">

            {/* Campus Image */}
            <div className="group relative min-h-[270px] overflow-hidden rounded-[1.75rem] bg-[#E5E5E0]">

              <img
                src="/images/campus/campus-learning.webp"
                alt="Students learning at Ranbhumi"
                className="
                  h-full w-full
                  object-cover
                  transition-transform
                  duration-700
                  group-hover:scale-105
                "
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/65 to-transparent" />

              <div className="absolute bottom-5 left-5">
                <p className="font-Poppins text-[9px] uppercase tracking-[0.14em] text-accent">
                  01
                </p>

                <h3 className="mt-1 font-Outfit text-xl font-semibold text-white">
                  Learning Spaces
                </h3>
              </div>
            </div>

            {/* Campus Stat */}
            <div className="flex flex-1 flex-col justify-between rounded-[1.75rem] bg-primary p-6 text-white sm:p-7">

              <div className="flex items-start justify-between">
                <span className="font-Poppins text-[9px] font-semibold uppercase tracking-[0.16em] text-white/30">
                  Campus Experience
                </span>

                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-primary">
                  <Building2 size={17} />
                </div>
              </div>

              <div className="mt-10">
                <p className="font-Outfit text-4xl font-semibold tracking-tight">
                  Learn.
                </p>

                <p className="font-Outfit text-4xl font-semibold tracking-tight text-accent">
                  Explore.
                </p>

                <p className="font-Outfit text-4xl font-semibold tracking-tight">
                  Grow.
                </p>
              </div>

              <p className="mt-8 font-Poppins text-xs leading-5 text-white/40">
                Every space at Ranbhumi is designed to support
                curiosity, collaboration and meaningful learning.
              </p>
            </div>
          </div>
        </div>

        {/* ================= FACILITIES ================= */}
        <div className="mt-6">

          <div className="mb-5 flex items-center justify-between">
            <div>
              <p className="font-Poppins text-[10px] font-semibold uppercase tracking-[0.16em] text-black/35">
                Campus Facilities
              </p>

              <h3 className="mt-1 font-Outfit text-2xl font-semibold text-primary">
                Everything students need.
              </h3>
            </div>

            <span className="hidden font-Poppins text-[10px] uppercase tracking-wider text-black/30 sm:block">
              05 Facilities
            </span>
          </div>

          {/* Facility Cards */}
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">

            {facilities.map((facility, index) => {
              const Icon = facility.icon;

              return (
                <div
                  key={facility.id}
                  className="group rounded-2xl border border-black/10 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-black/15 hover:shadow-[0_15px_40px_rgba(0,0,0,0.05)]"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F7F7F4] text-primary transition-colors duration-300 group-hover:bg-accent">
                      <Icon size={17} />
                    </div>

                    <span className="font-Outfit text-xs font-semibold text-black/20">
                      0{index + 1}
                    </span>
                  </div>

                  <h4 className="mt-5 font-Outfit text-lg font-semibold text-primary">
                    {facility.title}
                  </h4>

                  <p className="mt-2 font-Poppins text-[10px] leading-5 text-black/40">
                    {facility.description}
                  </p>

                  <div className="mt-5 flex items-center justify-between border-t border-black/10 pt-4">
                    <span className="font-Poppins text-[9px] uppercase tracking-wider text-black/30">
                      Facility
                    </span>

                    <ArrowRight
                      size={14}
                      className="text-black/30 transition-all duration-300 group-hover:translate-x-1 group-hover:text-primary"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ================= BOTTOM CTA ================= */}
        <div className="mt-8 flex flex-col items-start justify-between gap-5 rounded-2xl border border-black/10 bg-white p-6 sm:flex-row sm:items-center">

          <div>
            <p className="font-Outfit text-xl font-semibold text-primary">
              Want to see Ranbhumi in person?
            </p>

            <p className="mt-1 font-Poppins text-xs text-black/40">
              Schedule a campus visit and experience the environment yourself.
            </p>
          </div>

          <Link
            to="/contact"
            className="group inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 font-Poppins text-xs font-semibold text-white transition-all duration-300 hover:bg-black/80"
          >
            Plan a Visit

            <ArrowUpRight
              size={15}
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </div>

      </div>
    </section>
  );
};

export default Campus;