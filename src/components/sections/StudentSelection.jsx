import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  GraduationCap,
} from "lucide-react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

const students = [
  {
    id: 1,
    number: "01",
    title: "School Students",
    description:
      "A strong academic foundation with the right environment to learn, explore and grow.",
    image:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=85",
    tag: "Foundation",
  },
  {
    id: 2,
    number: "02",
    title: "Young Learners",
    description:
      "Building curiosity, confidence and essential skills through engaging learning experiences.",
    image:
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=900&q=85",
    tag: "Early Learning",
  },
  {
    id: 3,
    number: "03",
    title: "Future Leaders",
    description:
      "Developing communication, leadership and problem-solving skills for tomorrow.",
    image:
      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=900&q=85",
    tag: "Leadership",
  },
  {
    id: 4,
    number: "04",
    title: "Skill Seekers",
    description:
      "Practical learning programs designed for students who want to build future-ready skills.",
    image:
      "https://images.unsplash.com/photo-1529390079861-591de354faf5?auto=format&fit=crop&w=900&q=85",
    tag: "Skills",
  },
  {
    id: 5,
    number: "05",
    title: "Career Focused",
    description:
      "Focused programs for students preparing themselves for higher education and careers.",
    image:
      "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=900&q=85",
    tag: "Career",
  },
];

const StudentSelection = () => {
  return (
    <section className="overflow-hidden bg-[#F7F7F4] py-20 md:py-28 lg:py-32">
      <div className="container">

        {/* ================= HEADER ================= */}
        <div className="flex flex-col gap-7 md:flex-row md:items-end md:justify-between">
          
          <div className="max-w-2xl">
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-10 bg-accent" />

              <span className="font-Poppins text-xs font-semibold uppercase tracking-[0.18em] text-black/45">
                Who We Teach
              </span>
            </div>

            <h2 className="font-Outfit text-4xl font-semibold leading-[1.05] tracking-tight text-primary sm:text-5xl lg:text-6xl">
              Every student
              <br />

              <span className="text-black/35">
                has a path.
              </span>
            </h2>

            <p className="mt-5 max-w-xl font-Poppins text-sm leading-6 text-black/50 sm:text-base">
              Ranbhumi creates learning experiences for students
              at different stages of their educational journey,
              helping them build the knowledge and confidence
              they need for what comes next.
            </p>
          </div>

          {/* Navigation */}
          <div className="flex gap-2">
            <button
              type="button"
              aria-label="Previous student category"
              className="
                student-prev
                flex h-11 w-11
                items-center justify-center
                rounded-xl border border-black/10
                bg-white text-primary
                transition-all duration-300
                hover:border-accent
                hover:bg-accent
              "
            >
              <ArrowLeft size={17} />
            </button>

            <button
              type="button"
              aria-label="Next student category"
              className="
                student-next
                flex h-11 w-11
                items-center justify-center
                rounded-xl bg-primary
                text-white
                transition-all duration-300
                hover:bg-accent
                hover:text-primary
              "
            >
              <ArrowRight size={17} />
            </button>
          </div>
        </div>

        {/* ================= SLIDER ================= */}
        <div className="relative mt-12">
          <Swiper
            modules={[Navigation]}
            navigation={{
              prevEl: ".student-prev",
              nextEl: ".student-next",
            }}
            loop={true}
            grabCursor={true}
            speed={800}
            spaceBetween={18}
            breakpoints={{
              320: {
                slidesPerView: 1.15,
                spaceBetween: 14,
              },

              480: {
                slidesPerView: 1.5,
                spaceBetween: 16,
              },

              640: {
                slidesPerView: 2.1,
                spaceBetween: 18,
              },

              768: {
                slidesPerView: 2.5,
                spaceBetween: 20,
              },

              1024: {
                slidesPerView: 3.2,
                spaceBetween: 22,
              },

              1280: {
                slidesPerView: 3.7,
                spaceBetween: 24,
              },
            }}
            className="!overflow-visible"
          >
            {students.map((student) => (
              <SwiperSlide key={student.id}>
                <article className="group relative overflow-hidden rounded-[1.75rem] bg-white transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_60px_rgba(0,0,0,0.08)]">

                  {/* Image */}
                  <div className="relative aspect-[4/4.5] overflow-hidden bg-[#E9E9E4]">
                    <img
                      src={student.image}
                      alt={student.title}
                      loading="lazy"
                      className="
                        h-full w-full
                        object-cover
                        transition-transform
                        duration-700
                        group-hover:scale-105
                      "
                    />

                    {/* Gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                    {/* Number */}
                    <div className="absolute left-5 top-5 flex h-9 w-9 items-center justify-center rounded-full bg-white/90">
                      <span className="font-Outfit text-xs font-semibold text-primary">
                        {student.number}
                      </span>
                    </div>

                    {/* Tag */}
                    <div className="absolute right-5 top-5">
                      <span className="rounded-full bg-black/25 px-3 py-1.5 font-Poppins text-[9px] font-semibold uppercase tracking-[0.12em] text-white backdrop-blur-md">
                        {student.tag}
                      </span>
                    </div>

                    {/* Image Bottom */}
                    <div className="absolute bottom-0 left-0 right-0 p-5">
                      <div className="flex items-center gap-2">
                        <GraduationCap
                          size={15}
                          className="text-accent"
                        />

                        <span className="font-Poppins text-[10px] uppercase tracking-[0.14em] text-white/60">
                          Ranbhumi Student
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-5 sm:p-6">
                    <h3 className="font-Outfit text-2xl font-semibold text-primary">
                      {student.title}
                    </h3>

                    <p className="mt-3 font-Poppins text-xs leading-5 text-black/45 sm:text-sm">
                      {student.description}
                    </p>

                    <div className="mt-6 flex items-center justify-between border-t border-black/10 pt-4">
                      <span className="font-Poppins text-[10px] font-medium uppercase tracking-wider text-black/35">
                        Explore Program
                      </span>

                      <span
                        className="
                          flex h-9 w-9
                          items-center justify-center
                          rounded-lg
                          border border-black/10
                          text-primary
                          transition-all duration-300
                          group-hover:border-accent
                          group-hover:bg-accent
                        "
                      >
                        <ArrowUpRight size={15} />
                      </span>
                    </div>
                  </div>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* ================= BOTTOM ================= */}
        <div className="mt-10 flex items-center justify-between border-t border-black/10 pt-5">
          <p className="font-Poppins text-[10px] uppercase tracking-[0.16em] text-black/35">
            Find the right learning path
          </p>

          <div className="hidden items-center gap-3 sm:flex">
            <span className="h-px w-8 bg-black/10" />

            <span className="font-Poppins text-[10px] text-black/35">
              Drag to explore
            </span>

            <span className="h-px w-8 bg-black/10" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default StudentSelection;