import {
    ArrowBigDown,
  ArrowUpRight,
  Award,
  Medal,
  Trophy,
  Users,
} from "lucide-react";

import { Link } from "react-router-dom";

const achievements = [
  {
    id: 1,
    number: "01",
    year: "2026",
    title: "Academic Excellence",
    description:
      "Students continue to demonstrate strong academic performance across programs and examinations.",
    icon: Trophy,
  },
  {
    id: 2,
    number: "02",
    year: "2026",
    title: "Student Achievements",
    description:
      "Our students participate and perform across academic, cultural and extracurricular activities.",
    icon: Medal,
  },
  {
    id: 3,
    number: "03",
    year: "2025",
    title: "Community Recognition",
    description:
      "Ranbhumi continues to build a growing reputation for meaningful education and student development.",
    icon: Award,
  },
];

const stats = [
  {
    value: "5K+",
    label: "Students",
  },
  {
    value: "50+",
    label: "Faculty",
  },
  {
    value: "10+",
    label: "Years",
  },
  {
    value: "95%",
    label: "Student Success",
  },
];

const Achievements = () => {
  return (
    <section className="overflow-hidden bg-[#F7F7F4] py-20 md:py-28 lg:py-32">
      <div className="container">

        {/* ================= HEADER ================= */}
        <div className="flex flex-col gap-7 md:flex-row md:items-end md:justify-between">

          <div className="max-w-2xl">
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-10 bg-accent" />

              <span className="font-Poppins text-xs font-semibold uppercase tracking-[0.18em] text-black/45">
                Our Achievements
              </span>
            </div>

            <h2 className="font-Outfit text-4xl font-semibold leading-[1.05] tracking-tight text-primary sm:text-5xl lg:text-6xl">
              Progress worth
              <br />

              <span className="text-black/35">
                celebrating.
              </span>
            </h2>

            <p className="mt-5 max-w-xl font-Poppins text-sm leading-6 text-black/50 sm:text-base">
              Every achievement represents the dedication of
              our students, teachers and the wider Ranbhumi
              community.
            </p>
          </div>

          <Link
            to="/achievements"
            className="group inline-flex w-fit items-center gap-2 border-b border-black/15 pb-2 font-Poppins text-sm font-semibold text-primary transition-all duration-300 hover:border-accent"
          >
            View All Achievements

            <ArrowUpRight
              size={16}
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </div>

        {/* ================= STATS ================= */}
        <div className="mt-12 grid grid-cols-2 overflow-hidden rounded-[1.75rem] bg-primary sm:grid-cols-4">

          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className={`
                relative p-6 sm:p-8
                ${
                  index !== 0
                    ? "border-t border-white/10 sm:border-l sm:border-t-0"
                    : ""
                }
              `}
            >
              {/* Accent */}
              {index === 0 && (
                <span className="absolute left-0 top-0 h-1 w-12 bg-accent" />
              )}

              <p className="font-Outfit text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                {stat.value}
              </p>

              <p className="mt-2 font-Poppins text-[10px] font-medium uppercase tracking-[0.14em] text-white/35">
                {stat.label}
              </p>
            </div>
          ))}

        </div>

        {/* ================= ACHIEVEMENT CARDS ================= */}
        <div className="mt-6 grid gap-4 lg:grid-cols-3">

          {achievements.map((achievement) => {
            const Icon = achievement.icon;

            return (
              <Link
                key={achievement.id}
                to={`/achievements/${achievement.id}`}
                className="group relative overflow-hidden rounded-[1.75rem] border border-black/10 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-black/15 hover:shadow-[0_20px_50px_rgba(0,0,0,0.07)] sm:p-7"
              >
                {/* Top */}
                <div className="flex items-start justify-between">

                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F7F7F4] text-primary transition-colors duration-300 group-hover:bg-accent">
                    <Icon size={21} />
                  </div>

                  <div className="text-right">
                    <p className="font-Outfit text-xs font-semibold text-black/20">
                      {achievement.number}
                    </p>

                    <p className="mt-1 font-Poppins text-[9px] uppercase tracking-wider text-black/30">
                      {achievement.year}
                    </p>
                  </div>
                </div>

                {/* Content */}
                <div className="mt-8">
                  <h3 className="font-Outfit text-2xl font-semibold text-primary">
                    {achievement.title}
                  </h3>

                  <p className="mt-3 font-Poppins text-xs leading-5 text-black/45 sm:text-sm">
                    {achievement.description}
                  </p>
                </div>

                {/* Bottom */}
                <div className="mt-8 flex items-center justify-between border-t border-black/10 pt-4">

                  <span className="font-Poppins text-[9px] font-semibold uppercase tracking-[0.14em] text-black/30">
                    Achievement
                  </span>

                  <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-black/10 transition-all duration-300 group-hover:border-accent group-hover:bg-accent">
                    <ArrowUpRight size={15} />
                  </span>

                </div>
              </Link>
            );
          })}

        </div>

        {/* ================= FEATURED ACHIEVEMENT ================= */}
        <div className="mt-6 overflow-hidden rounded-[2rem] bg-white">

          <div className="grid lg:grid-cols-[0.8fr_1.2fr]">

            {/* Image */}
            <div className="relative min-h-[350px] overflow-hidden bg-[#E5E5E0] lg:min-h-[430px]">

              <img
                src="/images/achievements/achievement-main.webp"
                alt="Ranbhumi student achievement"
                className="
                  h-full w-full
                  object-cover
                  transition-transform
                  duration-700
                  hover:scale-105
                "
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

              <div className="absolute left-6 top-6 flex h-11 w-11 items-center justify-center rounded-xl bg-accent text-primary">
                <Trophy size={19} />
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                <p className="font-Poppins text-[9px] font-semibold uppercase tracking-[0.16em] text-accent">
                  Featured Milestone
                </p>

                <h3 className="mt-2 font-Outfit text-2xl font-semibold text-white sm:text-3xl">
                  Growing together.
                </h3>
              </div>
            </div>

            {/* Content */}
            <div className="flex flex-col justify-between p-7 sm:p-10 lg:p-12">

              <div>
                <div className="flex items-center gap-3">
                  <span className="rounded-full bg-[#F7F7F4] px-3 py-1.5 font-Poppins text-[9px] font-semibold uppercase tracking-[0.14em] text-black/45">
                    Student Success
                  </span>

                  <span className="h-1 w-1 rounded-full bg-accent" />

                  <span className="font-Poppins text-[9px] uppercase tracking-wider text-black/30">
                    2026
                  </span>
                </div>

                <h3 className="mt-5 max-w-xl font-Outfit text-3xl font-semibold leading-tight text-primary sm:text-4xl">
                  Every milestone is a reflection of hard work.
                </h3>

                <p className="mt-5 max-w-xl font-Poppins text-sm leading-6 text-black/45">
                  From academic accomplishments to leadership,
                  competitions and community activities, we
                  believe every student's progress deserves to
                  be recognised.
                </p>
              </div>

              <div className="mt-10 border-t border-black/10 pt-5">

                <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent">
                      <Users size={17} />
                    </div>

                    <div>
                      <p className="font-Poppins text-[9px] uppercase tracking-wider text-black/30">
                        Community
                      </p>

                      <p className="font-Outfit text-lg font-semibold text-primary">
                        Students & Faculty
                      </p>
                    </div>
                  </div>

                  <Link
                    to="/achievements"
                    className="group inline-flex items-center gap-2 font-Poppins text-xs font-semibold text-primary"
                  >
                    Discover More

                    
                    <ArrowBigDown
                      size={15}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </Link>

                </div>
              </div>

            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Achievements;