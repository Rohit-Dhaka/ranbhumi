import {
  ArrowUpRight,
  Award,
  BookOpen,
  GraduationCap,
  Star,
} from "lucide-react";

const teachers = [
  {
    id: 1,
    name: "Dr. Ankit Sharma",
    subject: "Mathematics",
    experience: "12+ Years Experience",
    qualification: "M.Sc. Mathematics",
    rating: "4.9",
    students: "12K+",
    image:
      "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=800&q=80",
    description:
      "Specializes in making complex mathematical concepts simple, practical, and easy to understand.",
    featured: true,
  },
  {
    id: 2,
    name: "Priya Mehta",
    subject: "Physics",
    experience: "9+ Years Experience",
    qualification: "M.Sc. Physics",
    rating: "4.8",
    students: "8K+",
    image:
      "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=800&q=80",
    description:
      "Known for concept-driven teaching and helping students build strong fundamentals in Physics.",
    featured: false,
  },
  {
    id: 3,
    name: "Rahul Verma",
    subject: "Chemistry",
    experience: "10+ Years Experience",
    qualification: "M.Sc. Chemistry",
    rating: "4.9",
    students: "10K+",
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80",
    description:
      "Focuses on problem solving, conceptual clarity, and exam-oriented preparation strategies.",
    featured: false,
  },
  {
    id: 4,
    name: "Neha Kapoor",
    subject: "English",
    experience: "8+ Years Experience",
    qualification: "M.A. English",
    rating: "4.8",
    students: "6K+",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=800&q=80",
    description:
      "Helps students improve communication, vocabulary, grammar, and competitive-exam English.",
    featured: false,
  },
];

const Teachers = () => {
  return (
    <section className="relative overflow-hidden bg-slate-50 py-24">
      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-indigo-100/60 blur-3xl" />

      <div className="pointer-events-none absolute -right-32 bottom-20 h-72 w-72 rounded-full bg-amber-100/60 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

        {/* Section Header */}
        <div className="mx-auto mb-14 max-w-3xl text-center">

          {/* Small Label */}
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white px-4 py-2 text-sm font-semibold text-indigo-700 shadow-sm">
            <GraduationCap size={17} />
            Meet Our Faculty
          </div>

          <h2 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            Learn From The
            <span className="text-indigo-600"> Best Minds</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
            Our experienced educators combine deep subject knowledge with
            practical teaching methods to help students learn better and
            perform better.
          </p>
        </div>

        {/* Teachers Grid */}
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {teachers.map((teacher) => (
            <div
              key={teacher.id}
              className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white transition-all duration-300 hover:-translate-y-2 hover:border-indigo-200 hover:shadow-2xl hover:shadow-indigo-100/50"
            >

              {/* Featured Badge */}
              {teacher.featured && (
                <div className="absolute left-4 top-4 z-10 inline-flex items-center gap-1.5 rounded-full bg-amber-400 px-3 py-1.5 text-xs font-bold text-slate-900 shadow-lg">
                  <Star size={13} fill="currentColor" />
                  Featured
                </div>
              )}

              {/* Teacher Image */}
              <div className="relative h-72 overflow-hidden bg-slate-100">
                <img
                  src={teacher.image}
                  alt={teacher.name}
                  className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
                />

                {/* Image Gradient */}
                <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-slate-900/60 to-transparent opacity-70" />

                {/* Subject */}
                <div className="absolute bottom-4 left-4 rounded-full bg-white/95 px-3 py-1.5 text-xs font-bold text-indigo-700 shadow-md backdrop-blur">
                  {teacher.subject}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">

                {/* Name */}
                <div className="mb-2 flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900">
                      {teacher.name}
                    </h3>

                    <p className="mt-1 text-sm font-medium text-indigo-600">
                      {teacher.qualification}
                    </p>
                  </div>

                  {/* Arrow */}
                  <button
                    type="button"
                    aria-label={`View ${teacher.name}'s profile`}
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition-all duration-300 group-hover:bg-indigo-600 group-hover:text-white"
                  >
                    <ArrowUpRight size={18} />
                  </button>
                </div>

                {/* Description */}
                <p className="mt-4 line-clamp-3 text-sm leading-6 text-slate-500">
                  {teacher.description}
                </p>

                {/* Stats */}
                <div className="mt-6 grid grid-cols-2 gap-3 border-y border-slate-100 py-4">

                  <div className="flex items-center gap-2">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                      <Award size={17} />
                    </div>

                    <div>
                      <p className="text-xs text-slate-400">
                        Experience
                      </p>
                      <p className="text-xs font-bold text-slate-700">
                        {teacher.experience.replace(" Experience", "")}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                      <BookOpen size={17} />
                    </div>

                    <div>
                      <p className="text-xs text-slate-400">
                        Students
                      </p>
                      <p className="text-xs font-bold text-slate-700">
                        {teacher.students}
                      </p>
                    </div>
                  </div>

                </div>

                {/* Rating */}
                <div className="mt-5 flex items-center justify-between">

                  <div className="flex items-center gap-1.5">
                    <Star
                      size={16}
                      className="text-amber-400"
                      fill="currentColor"
                    />

                    <span className="text-sm font-bold text-slate-800">
                      {teacher.rating}
                    </span>

                    <span className="text-xs text-slate-400">
                      Rating
                    </span>
                  </div>

                  <button
                    type="button"
                    className="text-sm font-bold text-indigo-600 transition hover:text-indigo-800"
                  >
                    View Profile
                  </button>

                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-14 flex justify-center">
          <button
            type="button"
            className="group inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-indigo-200 transition-all duration-300 hover:-translate-y-1 hover:bg-indigo-700 hover:shadow-xl"
          >
            Explore All Faculty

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