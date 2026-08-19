import { ArrowUpRight, GraduationCap } from "lucide-react";

const teachers = [
  {
    id: 1,
    name: "Hansraj Verma",
    subject: "Math",
    image:
      "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=800&q=85",
  },
  {
    id: 2,
    name: "Ranjit Singh",
    subject: "Reasoning",
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=85",
  },
  {
    id: 3,
    name: "Himanshu Bhatia",
    subject: "GK/GS",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=85",
  },
  {
    id: 4,
    name: "Ajit Singh",
    subject: "English",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=85",
  },
];
const Teachers = () => {
  return (
    <section className="relative overflow-hidden bg-slate-50 py-20 sm:py-24">
      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-indigo-100/60 blur-3xl" />

      <div className="pointer-events-none absolute -right-32 bottom-20 h-72 w-72 rounded-full bg-amber-100/60 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

        {/* Section Header */}
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white px-4 py-2 text-sm font-semibold text-indigo-700 shadow-sm">
            <GraduationCap size={17} />
            Our Faculty
          </div>

          <h2 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            Learn From Our
            <span className="text-indigo-600"> Expert Teachers</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
            Learn from experienced educators who help students build strong
            concepts and prepare confidently for their examinations.
          </p>
        </div>

        {/* Teachers */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {teachers.map((teacher) => (
            <div
              key={teacher.id}
              className="group overflow-hidden rounded-3xl border border-slate-200 bg-white transition-all duration-300 hover:-translate-y-2 hover:border-indigo-200 hover:shadow-2xl hover:shadow-indigo-100/60"
            >
              {/* Teacher Image */}
              <div className="relative aspect-[4/4.5] overflow-hidden bg-slate-100">
                <img
                  src={teacher.image}
                  alt={teacher.name}
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />

                {/* Bottom Gradient */}
                <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-slate-950/70 to-transparent" />

                {/* Subject Badge */}
                <div className="absolute bottom-4 left-4 rounded-full bg-white px-4 py-1.5 text-sm font-bold text-indigo-700 shadow-lg">
                  {teacher.subject}
                </div>

                {/* Arrow */}
                <button
                  type="button"
                  aria-label={`View ${teacher.name}`}
                  className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-slate-700 shadow-lg backdrop-blur transition-all duration-300 hover:bg-indigo-600 hover:text-white"
                >
                  <ArrowUpRight size={19} />
                </button>
              </div>

              {/* Teacher Info */}
              <div className="p-5 text-center">
                <h3 className="text-xl font-bold capitalize text-slate-900">
                  {teacher.name}
                </h3>

                <p className="mt-1 text-sm font-semibold text-indigo-600">
                  {teacher.subject}
                </p>

                <button
                  type="button"
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-slate-600 transition-colors hover:text-indigo-600"
                >
                  View Profile
                  <ArrowUpRight
                    size={15}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 flex justify-center">
          <button
            type="button"
            className="group inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-indigo-200 transition-all duration-300 hover:-translate-y-1 hover:bg-indigo-700 hover:shadow-xl"
          >
            Meet All Teachers

            <ArrowUpRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Teachers;