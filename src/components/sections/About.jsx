import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Compass,
  Lightbulb,
  Target,
} from "lucide-react";

import { Link } from "react-router-dom";

const principles = [
  {
    id: 1,
    title: "Learn",
    description:
      "Build strong knowledge through thoughtful teaching and meaningful academic experiences.",
    icon: BookOpen,
  },
  {
    id: 2,
    title: "Explore",
    description:
      "Encourage curiosity, creativity and the confidence to discover new possibilities.",
    icon: Compass,
  },
  {
    id: 3,
    title: "Create",
    description:
      "Turn ideas into action through practical learning, collaboration and experimentation.",
    icon: Lightbulb,
  },
  {
    id: 4,
    title: "Grow",
    description:
      "Develop responsible, capable and confident individuals ready for the future.",
    icon: Target,
  },
];

const About = () => {
  return (
    <section className="overflow-hidden bg-white py-20 md:py-28 lg:py-32">
      <div className="container">

        {/* ================= TOP ================= */}
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-end lg:gap-20">

          {/* Label */}
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-10 bg-accent" />

              <span className="font-Poppins text-xs font-semibold uppercase tracking-[0.18em] text-black/45">
                About Ranbhumi
              </span>
            </div>

            <p className="max-w-sm font-Poppins text-xs leading-6 text-black/40">
              An institution built around the belief that education
              should prepare students not only for examinations,
              but for life.
            </p>
          </div>

          {/* Main Heading */}
          <div>
            <h2 className="font-Outfit text-4xl font-semibold leading-[1.03] tracking-[-0.035em] text-primary sm:text-5xl lg:text-6xl">
              Education is not just
              <br />

              <span className="text-black/35">
                about what you know.
              </span>

              <br />

              It is about
              <span className="text-accent">
                {" "}who you become.
              </span>
            </h2>
          </div>

        </div>

        {/* ================= STORY ================= */}
        <div className="mt-14 grid gap-5 lg:grid-cols-[1fr_1fr]">

          {/* Image */}
          <div className="group relative min-h-[450px] overflow-hidden rounded-[2rem] bg-[#E5E5E0] lg:min-h-[580px]">

            <img
              src="/images/about/about-main.webp"
              alt="Students at Ranbhumi"
              className="
                absolute inset-0
                h-full w-full
                object-cover
                transition-transform
                duration-700
                group-hover:scale-105
              "
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

            {/* Image Label */}
            <div className="absolute left-6 top-6">
              <span className="rounded-full bg-black/25 px-3 py-1.5 font-Poppins text-[9px] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-md">
                The Ranbhumi Journey
              </span>
            </div>

            {/* Bottom */}
            <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">

              <p className="font-Poppins text-[9px] font-semibold uppercase tracking-[0.16em] text-accent">
                Our Philosophy
              </p>

              <h3 className="mt-2 max-w-lg font-Outfit text-2xl font-semibold leading-tight text-white sm:text-3xl">
                Building knowledge.
                <br />
                Building character.
              </h3>

            </div>
          </div>

          {/* Story Content */}
          <div className="flex flex-col justify-between rounded-[2rem] bg-[#F7F7F4] p-7 sm:p-10 lg:p-12">

            <div>

              <span className="font-Poppins text-[9px] font-semibold uppercase tracking-[0.16em] text-black/30">
                Who We Are
              </span>

              <h3 className="mt-4 max-w-xl font-Outfit text-3xl font-semibold leading-tight text-primary sm:text-4xl">
                A modern institution with a clear purpose.
              </h3>

              <div className="mt-6 space-y-4">
                <p className="font-Poppins text-sm leading-6 text-black/50">
                  Ranbhumi is focused on creating an educational
                  environment where students can develop strong
                  academic foundations while discovering their
                  interests, abilities and potential.
                </p>

                <p className="font-Poppins text-sm leading-6 text-black/50">
                  We believe meaningful education goes beyond
                  textbooks. It requires good teachers, practical
                  experiences, discipline, curiosity and a
                  supportive community.
                </p>

                <p className="font-Poppins text-sm leading-6 text-black/50">
                  Our approach brings these elements together to
                  help students become confident learners and
                  responsible individuals prepared for what comes next.
                </p>
              </div>

            </div>

            {/* Bottom */}
            <div className="mt-10 border-t border-black/10 pt-5">

              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

                <div>
                  <p className="font-Poppins text-[9px] uppercase tracking-wider text-black/30">
                    Our Approach
                  </p>

                  <p className="mt-1 font-Outfit text-xl font-semibold text-primary">
                    Knowledge → Skills → Character
                  </p>
                </div>

                <Link
                  to="/about"
                  className="group flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary text-white transition-all duration-300 hover:bg-accent hover:text-primary"
                  aria-label="Learn more about Ranbhumi"
                >
                  <ArrowUpRight
                    size={17}
                    className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </Link>

              </div>

            </div>
          </div>
        </div>

        {/* ================= PRINCIPLES ================= */}
        <div className="mt-6">

          <div className="mb-6 flex items-end justify-between">
            <div>
              <p className="font-Poppins text-[10px] font-semibold uppercase tracking-[0.16em] text-black/35">
                What Guides Us
              </p>

              <h3 className="mt-1 font-Outfit text-2xl font-semibold text-primary sm:text-3xl">
                Four principles. One purpose.
              </h3>
            </div>

            <span className="hidden font-Poppins text-[10px] uppercase tracking-wider text-black/30 sm:block">
              Ranbhumi Philosophy
            </span>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">

            {principles.map((principle, index) => {
              const Icon = principle.icon;

              return (
                <div
                  key={principle.id}
                  className="group rounded-[1.5rem] border border-black/10 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-black/15 hover:shadow-[0_15px_40px_rgba(0,0,0,0.05)]"
                >

                  <div className="flex items-start justify-between">

                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F7F7F4] text-primary transition-colors duration-300 group-hover:bg-accent">
                      <Icon size={19} />
                    </div>

                    <span className="font-Outfit text-xs font-semibold text-black/20">
                      0{index + 1}
                    </span>

                  </div>

                  <h4 className="mt-7 font-Outfit text-xl font-semibold text-primary">
                    {principle.title}
                  </h4>

                  <p className="mt-2 font-Poppins text-xs leading-5 text-black/40">
                    {principle.description}
                  </p>

                  <div className="mt-6 flex items-center justify-between border-t border-black/10 pt-4">

                    <span className="font-Poppins text-[9px] uppercase tracking-wider text-black/30">
                      Principle
                    </span>

                    <ArrowRight
                      size={14}
                      className="text-black/25 transition-all duration-300 group-hover:translate-x-1 group-hover:text-primary"
                    />

                  </div>
                </div>
              );
            })}

          </div>
        </div>

        {/* ================= MISSION STRIP ================= */}
        <div className="mt-6 overflow-hidden rounded-[2rem] bg-primary">

          <div className="grid lg:grid-cols-[0.35fr_1fr]">

            <div className="flex items-center justify-center bg-accent p-8 text-primary lg:p-10">

              <div className="text-center lg:text-left">
                <p className="font-Poppins text-[9px] font-semibold uppercase tracking-[0.16em]">
                  Our Mission
                </p>

                <div className="mt-3 font-Outfit text-3xl font-semibold">
                  Learn.
                  <br />
                  Lead.
                  <br />
                  Contribute.
                </div>
              </div>

            </div>

            <div className="flex items-center justify-between gap-8 p-7 sm:p-10 lg:p-12">

              <p className="max-w-2xl font-Outfit text-2xl font-medium leading-tight text-white sm:text-3xl">
                To create an environment where every student
                has the opportunity to learn with purpose,
                grow with confidence and contribute with
                responsibility.
              </p>

              <div className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/10 text-accent lg:flex">
                <ArrowUpRight size={20} />
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default About;