import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Quote,
  Star,
} from "lucide-react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

const testimonials = [
  {
    id: 1,
    name: "Aarav Sharma",
    role: "JEE Student",
    image:
      "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=500&q=80",
    quote:
      "The structured classes and regular tests helped me understand where I was improving and where I needed more practice.",
  },
  {
    id: 2,
    name: "Priya Mehta",
    role: "NEET Student",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=500&q=80",
    quote:
      "What I liked most about Ranbhumi was the personal attention. Whenever I struggled with a topic, I could discuss it with the faculty.",
  },
  {
    id: 3,
    name: "Rohan Verma",
    role: "Class 12 Student",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=500&q=80",
    quote:
      "Ranbhumi gave me a much more disciplined approach to preparation. The study material and assessments made my preparation organized.",
  },
  {
    id: 4,
    name: "Ananya Singh",
    role: "Foundation Student",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=500&q=80",
    quote:
      "The learning environment is positive and focused. Teachers explain concepts clearly and encourage us to ask questions.",
  },
  {
    id: 5,
    name: "Vikram Yadav",
    role: "Parent",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=500&q=80",
    quote:
      "As a parent, I appreciate the structured academic environment and regular communication about my child's progress.",
  },
  {
    id: 6,
    name: "Neha Kapoor",
    role: "Class 11 Student",
    image:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=500&q=80",
    quote:
      "The regular practice and doubt-solving sessions have made a big difference in my preparation.",
  },
];

const Testimonials = () => {
  const [prevEl, setPrevEl] = useState(null);
  const [nextEl, setNextEl] = useState(null);

  return (
    <section className="overflow-hidden bg-[#F7F7F4] py-20 md:py-28 lg:py-32">
      <div className="container">

        {/* =====================================================
            HEADER
        ====================================================== */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          
          {/* Heading */}
          <div className="max-w-3xl">
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-10 bg-primary" />

              <span className="font-Poppins text-xs font-semibold uppercase tracking-[0.18em] text-black/40">
                Voices of Ranbhumi
              </span>
            </div>

            <h2 className="font-Outfit text-4xl font-semibold leading-[1] tracking-tight text-primary sm:text-5xl lg:text-7xl">
              Real people.
              <br />

              <span className="text-black/20">
                Real journeys.
              </span>
            </h2>

            <p className="mt-6 max-w-xl font-Poppins text-sm leading-7 text-black/45 sm:text-base">
              Hear directly from students and parents who have experienced
              the Ranbhumi learning environment.
            </p>
          </div>

          {/* Navigation */}
          <div className="flex items-center gap-3">
            <button
              ref={setPrevEl}
              type="button"
              aria-label="Previous testimonial"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-black/10 bg-white text-primary transition-all duration-300 hover:-translate-x-1 hover:bg-primary hover:text-white"
            >
              <ArrowLeft size={17} />
            </button>

            <button
              ref={setNextEl}
              type="button"
              aria-label="Next testimonial"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-black/10 bg-white text-primary transition-all duration-300 hover:translate-x-1 hover:bg-primary hover:text-white"
            >
              <ArrowRight size={17} />
            </button>
          </div>
        </div>

        {/* =====================================================
            TESTIMONIAL SLIDER
        ====================================================== */}
        <div className="mt-14">
          <Swiper
            modules={[Autoplay, Navigation]}
            loop={true}
            speed={700}
            grabCursor={true}
            autoplay={{
              delay: 4000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            navigation={{
              prevEl,
              nextEl,
            }}
            spaceBetween={20}
            slidesPerView={1.05}
            breakpoints={{
              480: {
                slidesPerView: 1.15,
                spaceBetween: 18,
              },

              640: {
                slidesPerView: 1.5,
                spaceBetween: 20,
              },

              768: {
                slidesPerView: 2,
                spaceBetween: 24,
              },

              1024: {
                slidesPerView: 2.4,
                spaceBetween: 26,
              },

              1280: {
                slidesPerView: 2.7,
                spaceBetween: 28,
              },
            }}
            className="!overflow-visible"
          >
            {testimonials.map((testimonial) => (
              <SwiperSlide
                key={testimonial.id}
                className="h-auto"
              >
                <article className="group relative flex h-full min-h-[390px] overflow-hidden rounded-[2rem] border border-black/10 bg-white transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_60px_rgba(0,0,0,0.08)]">

                  {/* =================================================
                      IMAGE
                  ================================================== */}
                  <div className="relative hidden w-[42%] shrink-0 overflow-hidden sm:block">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="h-full w-full object-cover grayscale-[10%] transition duration-700 group-hover:scale-105 group-hover:grayscale-0"
                    />

                    {/* Image gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />

                    {/* Number */}
                    <span className="absolute bottom-5 left-5 font-Outfit text-4xl font-semibold text-white/70">
                      {String(testimonial.id).padStart(2, "0")}
                    </span>
                  </div>

                  {/* =================================================
                      CONTENT
                  ================================================== */}
                  <div className="flex flex-1 flex-col p-6 sm:p-7">

                    {/* Top row */}
                    <div className="flex items-center justify-between">
                      
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-primary">
                        <Quote
                          size={17}
                          fill="currentColor"
                        />
                      </div>

                      {/* Rating */}
                      <div className="flex items-center gap-0.5 text-[#F5B301]">
                        <Star size={13} fill="currentColor" />
                        <Star size={13} fill="currentColor" />
                        <Star size={13} fill="currentColor" />
                        <Star size={13} fill="currentColor" />
                        <Star size={13} fill="currentColor" />
                      </div>
                    </div>

                    {/* Quote */}
                    <p className="mt-8 flex-1 font-Poppins text-sm leading-7 text-black/55 sm:text-[15px]">
                      “{testimonial.quote}”
                    </p>

                    {/* Person */}
                    <div className="mt-7 flex items-center gap-3 border-t border-black/10 pt-5">

                      {/* Mobile image */}
                      <img
                        src={testimonial.image}
                        alt=""
                        className="h-10 w-10 shrink-0 rounded-full object-cover sm:hidden"
                      />

                      <div className="min-w-0">
                        <h3 className="truncate font-Outfit text-base font-semibold text-primary">
                          {testimonial.name}
                        </h3>

                        <p className="mt-0.5 font-Poppins text-xs text-black/35">
                          {testimonial.role}
                        </p>
                      </div>
                    </div>
                  </div>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* =====================================================
            BOTTOM INDICATOR
        ====================================================== */}
        <div className="mt-10 flex items-center gap-4">
          <div className="h-px flex-1 bg-black/10" />

          <span className="font-Poppins text-[10px] font-medium uppercase tracking-[0.2em] text-black/25">
            Student stories
          </span>

          <div className="h-px flex-1 bg-black/10" />
        </div>

      </div>
    </section>
  );
};

export default Testimonials;