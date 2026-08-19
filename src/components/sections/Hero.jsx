import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  BookOpen,  
  GraduationCap,
  Target,
  Trophy,  
} from "lucide-react";

import { Link } from "react-router-dom";

const slides = [
  {
    id: 1,
    eyebrow: "RANBHUMI BANKING & SSC",
    title: "Build Your",
    highlight: "Career With Purpose.",
    description:
      "Focused preparation for Banking and SSC examinations with structured classes, regular practice and expert guidance.",
    category: "BANKING + SSC",
    button: "Explore Courses",
    link: "/courses",

    image:
      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1800&q=90",
  },

  {
    id: 2,
    eyebrow: "BANKING PREPARATION",
    title: "Prepare For",
    highlight: "Your Banking Career.",
    description:
      "Build strong fundamentals for IBPS, SBI and other banking examinations with focused preparation.",
    category: "IBPS • SBI • BANKING",
    button: "Banking Courses",
    link: "/courses/banking",

    image:
      "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1800&q=90",
  },

  {
    id: 3,
    eyebrow: "SSC PREPARATION",
    title: "Turn Your Effort",
    highlight: "Into Selection.",
    description:
      "Prepare systematically for SSC CGL, CHSL, MTS and other competitive examinations.",
    category: "SSC CGL • CHSL • MTS",
    button: "SSC Courses",
    link: "/courses/ssc",

    image:
      "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1800&q=90",
  },

  {
    id: 4,
    eyebrow: "SMART PRACTICE",
    title: "Practice With",
    highlight: "A Clear Strategy.",
    description:
      "Improve accuracy and speed through regular question practice, mock tests and performance analysis.",
    category: "MOCK TESTS",
    button: "View Mock Tests",
    link: "/mock-tests",

    image:
      "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=1800&q=90",
  },

  {
    id: 5,
    eyebrow: "RANBHUMI COMMUNITY",
    title: "Learn Together.",
    highlight: "Grow Together.",
    description:
      "A focused learning environment designed to keep students consistent, competitive and motivated.",
    category: "STUDENT COMMUNITY",
    button: "Join Ranbhumi",
    link: "/admissions",

    image:
      "https://images.unsplash.com/photo-1529390079861-591de354faf5?auto=format&fit=crop&w=1800&q=90",
  },

  {
    id: 6,
    eyebrow: "YOUR JOURNEY STARTS HERE",
    title: "From Preparation",
    highlight: "To Selection.",
    description:
      "Turn your daily effort into measurable progress with the right strategy, practice and guidance.",
    category: "ADMISSIONS OPEN",
    button: "Start Your Journey",
    link: "/admissions",

    image:
      "https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?auto=format&fit=crop&w=1800&q=90",
  },
];

const Hero = () => {
  const [active, setActive] = useState(0);

  /* =====================================================
     AUTO SLIDER
  ====================================================== */

  useEffect(() => {
    const interval = setInterval(() => {
      setActive((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const slide = slides[active];

  return (
    <section className="overflow-hidden bg-[#F7F7F4]">

      {/* =====================================================
          HERO BANNER
      ====================================================== */}

      <div className="relative h-[50vh] min-h-[430px] max-h-[620px] overflow-hidden bg-primary">

        {/* =================================================
            BACKGROUND IMAGES
        ================================================== */}

        {slides.map((item, index) => (
          <div
            key={item.id}
            className={`absolute inset-0 transition-all duration-[1200ms] ${
              index === active
                ? "scale-100 opacity-100"
                : "scale-[1.04] opacity-0"
            }`}
          >
            <img
              src={item.image}
              alt=""
              className="h-full w-full object-cover"
            />

            {/* Dark overlay */}

            <div className="absolute inset-0 bg-black/45" />

            {/* Left readability */}

            <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/55 to-black/15" />

            {/* Bottom */}

            <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/65 to-transparent" />
          </div>
        ))}

        {/* =================================================
            CONTENT
        ================================================== */}

        <div className="container relative z-10 h-full">

          <div className="flex h-full items-center">

            <div
              key={slide.id}
              className="w-full max-w-3xl animate-[heroContent_700ms_ease]"
            >

              {/* Eyebrow */}

              <div className="mb-4 flex items-center gap-3">

                <span className="h-px w-10 bg-accent" />

                <span className="font-Poppins text-[10px] font-semibold uppercase tracking-[0.2em] text-white/65">
                  {slide.eyebrow}
                </span>

              </div>

              {/* Heading */}

              <h1 className="font-Outfit text-[3rem] font-semibold leading-[0.92] tracking-[-0.05em] text-white sm:text-5xl md:text-6xl lg:text-[4.8rem]">

                {slide.title}

                <br />

                <span className="text-accent">
                  {slide.highlight}
                </span>

              </h1>

              {/* Description */}

              <p className="mt-5 max-w-xl font-Poppins text-sm leading-6 text-white/65 sm:text-base">
                {slide.description}
              </p>

              {/* CTA */}

              <div className="mt-6 flex flex-wrap items-center gap-3">

                <Link
                  to={slide.link}
                  className="group inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 font-Poppins text-xs font-semibold text-primary transition-all duration-300 hover:bg-white"
                >
                  {slide.button}

                  <ArrowUpRight
                    size={15}
                    className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </Link>

                <div className="rounded-full border border-white/20 bg-white/10 px-4 py-2.5 backdrop-blur-md">

                  <span className="font-Poppins text-[9px] font-semibold uppercase tracking-[0.14em] text-white/75">
                    {slide.category}
                  </span>

                </div>

              </div>

            </div>

          </div>

          {/* =================================================
              COUNTER
          ================================================== */}

          <div className="absolute bottom-7 right-6 flex items-center gap-3 text-white sm:right-8">

            <span className="font-Outfit text-2xl font-semibold">
              0{active + 1}
            </span>

            <span className="h-px w-10 bg-white/30" />

            <span className="font-Poppins text-[10px] tracking-widest text-white/40">
              0{slides.length}
            </span>

          </div>

        </div>

        {/* =================================================
            PROGRESS
        ================================================== */}

        <div className="absolute bottom-0 left-0 right-0 z-30 h-[3px] bg-white/15">

          <div
            key={active}
            className="h-full bg-accent animate-[heroProgress_5s_linear]"
          />

        </div>

      </div>

 


      {/* =====================================================
          UNIQUE INSTITUTE STRIP
      ====================================================== */}

      <div className="container">

        <div className="border-b border-black/10 bg-white">

          <div className="grid md:grid-cols-4">

            {/* =================================================
                ITEM 01
            ================================================== */}

            <div className="flex items-center gap-4 border-b border-black/10 px-5 py-6 md:border-b-0 md:border-r">

              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F3F2EE] text-primary">
                <GraduationCap size={18} />
              </div>

              <div>

                <p className="font-Outfit text-base font-semibold text-primary">
                  Expert Guidance
                </p>

                <p className="mt-0.5 font-Poppins text-[10px] text-black/40">
                  Learn from experienced faculty
                </p>

              </div>

            </div>

            {/* =================================================
                ITEM 02
            ================================================== */}

            <div className="flex items-center gap-4 border-b border-black/10 px-5 py-6 md:border-b-0 md:border-r">

              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F3F2EE] text-primary">
                <BookOpen size={18} />
              </div>

              <div>

                <p className="font-Outfit text-base font-semibold text-primary">
                  Structured Learning
                </p>

                <p className="mt-0.5 font-Poppins text-[10px] text-black/40">
                  Concepts to exam preparation
                </p>

              </div>

            </div>

            {/* =================================================
                ITEM 03
            ================================================== */}

            <div className="flex items-center gap-4 border-b border-black/10 px-5 py-6 md:border-b-0 md:border-r">

              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F3F2EE] text-primary">
                <Target size={18} />
              </div>

              <div>

                <p className="font-Outfit text-base font-semibold text-primary">
                  Regular Practice
                </p>

                <p className="mt-0.5 font-Poppins text-[10px] text-black/40">
                  Tests, questions & analysis
                </p>

              </div>

            </div>

            {/* =================================================
                ITEM 04
            ================================================== */}

            <div className="flex items-center gap-4 px-5 py-6">

              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent text-primary">
                <Trophy size={18} />
              </div>

              <div>

                <p className="font-Outfit text-base font-semibold text-primary">
                  Result Focused
                </p>

                <p className="mt-0.5 font-Poppins text-[10px] text-black/40">
                  Prepare with a clear target
                </p>

              </div>

            </div>

          </div>

        </div>

        {/* =================================================
            BOTTOM MICRO STRIP
        ================================================== */}

      

      </div>

      {/* =====================================================
          ANIMATIONS
      ====================================================== */}

      <style>{`
        @keyframes heroProgress {
          from {
            width: 0%;
          }

          to {
            width: 100%;
          }
        }

        @keyframes heroContent {
          from {
            opacity: 0;
            transform: translateY(15px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>

    </section>
  );
};

export default Hero;

// import { useEffect, useState } from "react";
// import {
//   ArrowUpRight,
//   BookOpen,
//   CheckCircle2,
//   ChevronRight,
//   GraduationCap,
//   Target,
//   Trophy,
// } from "lucide-react";

// import { Link } from "react-router-dom";

// const slides = [
//   {
//     id: 1,
//     eyebrow: "RANBHUMI BANKING & SSC",
//     title: "Prepare with",
//     highlight: "Purpose.",
//     description:
//       "Focused preparation, structured learning and consistent practice for your competitive exam journey.",
//     category: "BANKING + SSC",
//     button: "Explore Courses",
//     link: "/courses",
//     image: "/images/hero/banking-students.webp",
//   },
//   {
//     id: 2,
//     eyebrow: "BANKING EXAMINATION",
//     title: "Build your",
//     highlight: "banking career.",
//     description:
//       "Prepare for IBPS, SBI and other banking examinations with focused concepts, practice and guidance.",
//     category: "IBPS • SBI • BANKING",
//     button: "Banking Courses",
//     link: "/courses/banking",
//     image: "/images/hero/banking-class.webp",
//   },
//   {
//     id: 3,
//     eyebrow: "SSC EXAMINATION",
//     title: "Your preparation.",
//     highlight: "Your selection.",
//     description:
//       "Build strong fundamentals and prepare systematically for SSC CGL, CHSL, MTS and other examinations.",
//     category: "SSC CGL • CHSL • MTS",
//     button: "SSC Courses",
//     link: "/courses/ssc",
//     image: "/images/hero/ssc-class.webp",
//   },
// ];

// const Hero = () => {
//   const [active, setActive] = useState(0);

//   /*
//    * Automatically change slide every 5 seconds
//    */
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setActive((prev) => (prev + 1) % slides.length);
//     }, 5000);

//     return () => clearInterval(interval);
//   }, []);

//   const slide = slides[active];

//   return (
//     <section className="relative overflow-hidden bg-[#F7F7F4]">

//       {/* =====================================================
//           HERO
//       ====================================================== */}

//       <div className="relative h-[50vh] min-h-[430px] max-h-[650px] w-full overflow-hidden">

//         {/* =================================================
//             BACKGROUND IMAGE
//         ================================================== */}

//         {slides.map((item, index) => (
//           <div
//             key={item.id}
//             className={`absolute inset-0 transition-all duration-[1200ms] ${
//               index === active
//                 ? "scale-100 opacity-100"
//                 : "scale-[1.06] opacity-0"
//             }`}
//           >
//             <img
//               src={item.image}
//               alt=""
//               className="h-full w-full object-cover"
//             />

//             {/* Dark overlay */}

//             <div className="absolute inset-0 bg-black/55" />

//             {/* Side gradient */}

//             <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/45 to-black/20" />

//             {/* Bottom gradient */}

//             <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/60 to-transparent" />
//           </div>
//         ))}

//         {/* =================================================
//             CONTENT
//         ================================================== */}

//         <div className="container relative z-10 h-full">

//           <div className="flex h-full max-w-3xl items-center">

//             <div
//               key={slide.id}
//               className="animate-[heroFade_0.8s_ease]"
//             >

//               {/* Eyebrow */}

//               <div className="mb-4 flex items-center gap-3">

//                 <span className="h-px w-9 bg-accent" />

//                 <span className="font-Poppins text-[10px] font-semibold uppercase tracking-[0.2em] text-white/65">
//                   {slide.eyebrow}
//                 </span>

//               </div>

//               {/* Heading */}

//               <h1 className="font-Outfit text-[3rem] font-semibold leading-[0.94] tracking-[-0.045em] text-white sm:text-5xl md:text-6xl lg:text-7xl">

//                 {slide.title}

//                 <br />

//                 <span className="text-accent">
//                   {slide.highlight}
//                 </span>

//               </h1>

//               {/* Description */}

//               <p className="mt-5 max-w-xl font-Poppins text-sm leading-6 text-white/65 sm:text-base">
//                 {slide.description}
//               </p>

//               {/* CTA */}

//               <div className="mt-6 flex flex-wrap items-center gap-3">

//                 <Link
//                   to={slide.link}
//                   className="group inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 font-Poppins text-xs font-semibold text-primary transition-all duration-300 hover:bg-white"
//                 >
//                   {slide.button}

//                   <ArrowUpRight
//                     size={15}
//                     className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
//                   />
//                 </Link>

//                 <span className="rounded-full border border-white/20 bg-white/10 px-3 py-2 font-Poppins text-[9px] font-semibold uppercase tracking-[0.14em] text-white/70 backdrop-blur-md">
//                   {slide.category}
//                 </span>

//               </div>

//             </div>

//           </div>

//           {/* =================================================
//               SLIDE NUMBER
//           ================================================== */}

//           <div className="absolute bottom-7 right-6 hidden items-center gap-3 text-white sm:flex lg:right-10">

//             <span className="font-Outfit text-2xl font-semibold">
//               0{active + 1}
//             </span>

//             <span className="h-px w-12 bg-white/30" />

//             <span className="font-Poppins text-[10px] uppercase tracking-widest text-white/45">
//               0{slides.length}
//             </span>

//           </div>

//         </div>

//         {/* =================================================
//             PROGRESS BAR
//         ================================================== */}

//         <div className="absolute bottom-0 left-0 right-0 z-20 h-[3px] bg-white/10">

//           <div
//             key={active}
//             className="h-full bg-accent animate-[heroProgress_5s_linear]"
//           />

//         </div>

//       </div>

//       {/* =====================================================
//           CREATIVE SLIDE NAVIGATION
//       ====================================================== */}

//       <div className="container">

//         <div className="relative -mt-1 bg-white">

//           <div className="grid grid-cols-1 border-x border-b border-black/10 sm:grid-cols-3">

//             {slides.map((item, index) => {

//               const isActive = index === active;

//               return (
//                 <button
//                   key={item.id}
//                   type="button"
//                   onClick={() => setActive(index)}
//                   className={`group relative flex min-h-[105px] items-center gap-4 border-b border-black/10 px-5 py-5 text-left transition-all duration-300 last:border-b-0 sm:min-h-[120px] sm:border-b-0 sm:border-r sm:last:border-r-0 ${
//                     isActive
//                       ? "bg-[#F7F7F4]"
//                       : "bg-white hover:bg-[#F7F7F4]"
//                   }`}
//                 >

//                   {/* Active line */}

//                   <span
//                     className={`absolute left-0 top-0 h-[3px] transition-all duration-500 ${
//                       isActive
//                         ? "w-full bg-accent"
//                         : "w-0 bg-transparent"
//                     }`}
//                   />

//                   {/* Number */}

//                   <div
//                     className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-all duration-300 ${
//                       isActive
//                         ? "bg-accent text-primary"
//                         : "bg-[#F3F3F0] text-black/35 group-hover:bg-accent group-hover:text-primary"
//                     }`}
//                   >

//                     {index === 0 && <Target size={17} />}

//                     {index === 1 && <BookOpen size={17} />}

//                     {index === 2 && <GraduationCap size={17} />}

//                   </div>

//                   {/* Content */}

//                   <div className="min-w-0">

//                     <div className="flex items-center gap-2">

//                       <span className="font-Poppins text-[9px] font-semibold uppercase tracking-[0.15em] text-black/35">
//                         0{index + 1}
//                       </span>

//                       {isActive && (
//                         <span className="flex items-center gap-1 font-Poppins text-[8px] font-semibold uppercase tracking-wider text-primary">
//                           <span className="h-1.5 w-1.5 rounded-full bg-accent" />
//                           Now
//                         </span>
//                       )}

//                     </div>

//                     <h3 className="mt-1 truncate font-Outfit text-base font-semibold text-primary">
//                       {index === 0 && "Banking + SSC"}

//                       {index === 1 && "Banking Preparation"}

//                       {index === 2 && "SSC Preparation"}
//                     </h3>

//                     <p className="mt-1 truncate font-Poppins text-[10px] text-black/40">
//                       {index === 0 && "Complete exam preparation"}

//                       {index === 1 && "IBPS • SBI • Banking Exams"}

//                       {index === 2 && "CGL • CHSL • MTS"}
//                     </p>

//                   </div>

//                   {/* Arrow */}

//                   <ChevronRight
//                     size={17}
//                     className={`ml-auto shrink-0 transition-all duration-300 ${
//                       isActive
//                         ? "translate-x-0 text-primary"
//                         : "-translate-x-1 text-black/20 group-hover:translate-x-0 group-hover:text-primary"
//                     }`}
//                   />

//                 </button>
//               );
//             })}

//           </div>

//         </div>

//       </div>

//       {/* =====================================================
//           TRUST STRIP
//       ====================================================== */}

//       <div className="container">

//         <div className="flex flex-col items-center justify-between gap-5 border-b border-black/10 py-6 sm:flex-row">

//           <div className="flex items-center gap-3">

//             <div className="flex h-9 w-9 items-center justify-center rounded-full bg-accent">
//               <Trophy size={16} />
//             </div>

//             <div>

//               <p className="font-Outfit text-sm font-semibold text-primary">
//                 Learn with direction.
//               </p>

//               <p className="font-Poppins text-[10px] text-black/40">
//                 Practice with purpose. Perform with confidence.
//               </p>

//             </div>

//           </div>

//           <div className="flex items-center gap-5">

//             <div className="text-center">

//               <p className="font-Outfit text-lg font-semibold text-primary">
//                 01
//               </p>

//               <p className="font-Poppins text-[8px] uppercase tracking-wider text-black/35">
//                 Focus
//               </p>

//             </div>

//             <span className="h-7 w-px bg-black/10" />

//             <div className="text-center">

//               <p className="font-Outfit text-lg font-semibold text-primary">
//                 02
//               </p>

//               <p className="font-Poppins text-[8px] uppercase tracking-wider text-black/35">
//                 Practice
//               </p>

//             </div>

//             <span className="h-7 w-px bg-black/10" />

//             <div className="text-center">

//               <p className="font-Outfit text-lg font-semibold text-primary">
//                 03
//               </p>

//               <p className="font-Poppins text-[8px] uppercase tracking-wider text-black/35">
//                 Perform
//               </p>

//             </div>

//           </div>

//         </div>

//       </div>

//       {/* =====================================================
//           ANIMATIONS
//       ====================================================== */}

//       <style>{`
//         @keyframes heroProgress {
//           from {
//             width: 0%;
//           }

//           to {
//             width: 100%;
//           }
//         }

//         @keyframes heroFade {
//           from {
//             opacity: 0;
//             transform: translateY(12px);
//           }

//           to {
//             opacity: 1;
//             transform: translateY(0);
//           }
//         }
//       `}</style>

//     </section>
//   );
// };

// export default Hero;