import {
  ArrowRight,
  ArrowUpRight,
  Camera,
  GraduationCap,
} from "lucide-react";
import { Link } from "react-router-dom";

const studentHighlights = [
  {
    id: 1,
    title: "Campus Life",
    description:
      "A learning environment where students connect, collaborate and create memories.",
    image:
      "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1400&q=85",
    size: "large",
  },
  {
    id: 2,
    title: "Learning Together",
    description:
      "Students working together beyond the classroom.",
    image:
      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1000&q=85",
    size: "small",
  },
  {
    id: 3,
    title: "Student Activities",
    description:
      "Learning through activities, events and experiences.",
    image:
      "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=1000&q=85",
    size: "small",
  },
  {
    id: 4,
    title: "Beyond Classroom",
    description:
      "Discovering interests, building confidence and exploring new possibilities.",
    image:
      "https://images.unsplash.com/photo-1529070538774-1843cb3265df?auto=format&fit=crop&w=1400&q=85",
    size: "wide",
  },
];

const Students = () => {
  return (
    <section className="overflow-hidden bg-white py-20 md:py-28 lg:py-32">
      <div className="container">

        {/* ================= HEADER ================= */}
        <div className="flex flex-col gap-7 md:flex-row md:items-end md:justify-between">

          <div className="max-w-2xl">
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-10 bg-accent" />

              <span className="font-Poppins text-xs font-semibold uppercase tracking-[0.18em] text-black/45">
                Student Life
              </span>
            </div>

            <h2 className="font-Outfit text-4xl font-semibold leading-[1.05] tracking-tight text-primary sm:text-5xl lg:text-6xl">
              More than
              <br />

              <span className="text-black/35">
                a classroom.
              </span>
            </h2>

            <p className="mt-5 max-w-xl font-Poppins text-sm leading-6 text-black/50 sm:text-base">
              At Ranbhumi, students learn through experiences,
              friendships, activities and opportunities that
              extend beyond traditional classrooms.
            </p>
          </div>

          <Link
            to="/students"
            className="group inline-flex w-fit items-center gap-2 border-b border-black/15 pb-2 font-Poppins text-sm font-semibold text-primary transition-all duration-300 hover:border-accent"
          >
            Explore Student Life

            <ArrowUpRight
              size={16}
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </div>

        {/* ================= HIGHLIGHT GRID ================= */}
        <div className="mt-14 grid gap-4 lg:grid-cols-2">

          {/* ================= LARGE CARD ================= */}
          <div className="group relative min-h-[480px] overflow-hidden rounded-[2rem] bg-[#E9E9E4] lg:min-h-[600px]">
            <img
              src={studentHighlights[0].image}
              alt={studentHighlights[0].title}
              loading="lazy"
              className="
                absolute inset-0
                h-full w-full
                object-cover
                transition-transform
                duration-700
                group-hover:scale-105
              "
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />

            {/* Icon */}
            <div className="absolute left-6 top-6 flex h-11 w-11 items-center justify-center rounded-xl bg-accent text-primary">
              <GraduationCap size={19} />
            </div>

            {/* Content */}
            <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
              <span className="font-Poppins text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">
                01 / Student Experience
              </span>

              <h3 className="mt-2 font-Outfit text-3xl font-semibold text-white sm:text-4xl">
                {studentHighlights[0].title}
              </h3>

              <p className="mt-3 max-w-lg font-Poppins text-sm leading-6 text-white/55">
                {studentHighlights[0].description}
              </p>

              <Link
                to="/students/campus-life"
                className="mt-5 inline-flex items-center gap-2 font-Poppins text-xs font-semibold text-white transition-colors hover:text-accent"
              >
                Discover more

                <ArrowRight size={14} />
              </Link>
            </div>
          </div>

          {/* ================= RIGHT GRID ================= */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-2">

            {/* Card 2 */}
            <div className="group relative min-h-[285px] overflow-hidden rounded-[1.75rem] bg-[#E9E9E4]">
              <img
                src={studentHighlights[1].image}
                alt={studentHighlights[1].title}
                loading="lazy"
                className="
                  h-full w-full
                  object-cover
                  transition-transform
                  duration-700
                  group-hover:scale-105
                "
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

              <div className="absolute bottom-0 left-0 right-0 p-5">
                <span className="font-Poppins text-[9px] uppercase tracking-wider text-accent">
                  02
                </span>

                <h3 className="mt-1 font-Outfit text-xl font-semibold text-white">
                  {studentHighlights[1].title}
                </h3>
              </div>
            </div>

            {/* Card 3 */}
            <div className="group relative min-h-[285px] overflow-hidden rounded-[1.75rem] bg-[#E9E9E4]">
              <img
                src={studentHighlights[2].image}
                alt={studentHighlights[2].title}
                loading="lazy"
                className="
                  h-full w-full
                  object-cover
                  transition-transform
                  duration-700
                  group-hover:scale-105
                "
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

              <div className="absolute bottom-0 left-0 right-0 p-5">
                <span className="font-Poppins text-[9px] uppercase tracking-wider text-accent">
                  03
                </span>

                <h3 className="mt-1 font-Outfit text-xl font-semibold text-white">
                  {studentHighlights[2].title}
                </h3>
              </div>
            </div>

            {/* Card 4 */}
            <div className="group relative min-h-[285px] overflow-hidden rounded-[1.75rem] bg-[#E9E9E4] sm:col-span-2">
              <img
                src={studentHighlights[3].image}
                alt={studentHighlights[3].title}
                loading="lazy"
                className="
                  h-full w-full
                  object-cover
                  transition-transform
                  duration-700
                  group-hover:scale-105
                "
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />

              <div className="absolute bottom-0 left-0 right-0 flex flex-col gap-4 p-5 sm:flex-row sm:items-end sm:justify-between sm:p-6">
                <div>
                  <span className="font-Poppins text-[9px] uppercase tracking-wider text-accent">
                    04 / Beyond Academics
                  </span>

                  <h3 className="mt-1 font-Outfit text-2xl font-semibold text-white">
                    {studentHighlights[3].title}
                  </h3>

                  <p className="mt-2 max-w-lg font-Poppins text-xs leading-5 text-white/50">
                    {studentHighlights[3].description}
                  </p>
                </div>

                <Link
                  to="/students/activities"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-primary transition-colors hover:bg-accent"
                >
                  <ArrowUpRight size={17} />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* ================= STUDENT COMMUNITY BAR ================= */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

          <div className="rounded-2xl border border-black/10 bg-[#F7F7F4] p-5">
            <Camera size={18} className="text-accent" />

            <p className="mt-4 font-Outfit text-lg font-semibold text-primary">
              Events
            </p>

            <p className="mt-1 font-Poppins text-xs leading-5 text-black/40">
              Celebrations, competitions and campus events.
            </p>
          </div>

          <div className="rounded-2xl border border-black/10 bg-[#F7F7F4] p-5">
            <GraduationCap size={18} className="text-accent" />

            <p className="mt-4 font-Outfit text-lg font-semibold text-primary">
              Learning
            </p>

            <p className="mt-1 font-Poppins text-xs leading-5 text-black/40">
              Academic experiences designed around students.
            </p>
          </div>

          <div className="rounded-2xl border border-black/10 bg-[#F7F7F4] p-5">
            <ArrowRight size={18} className="text-accent" />

            <p className="mt-4 font-Outfit text-lg font-semibold text-primary">
              Activities
            </p>

            <p className="mt-1 font-Poppins text-xs leading-5 text-black/40">
              Opportunities to explore interests and talents.
            </p>
          </div>

          <div className="rounded-2xl border border-black/10 bg-[#F7F7F4] p-5">
            <ArrowUpRight size={18} className="text-accent" />

            <p className="mt-4 font-Outfit text-lg font-semibold text-primary">
              Community
            </p>

            <p className="mt-1 font-Poppins text-xs leading-5 text-black/40">
              A community where students learn together.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Students;