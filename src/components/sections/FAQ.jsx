import { useState } from "react";
import {
  ArrowUpRight,
  ChevronDown,
  MessageCircleQuestion,
} from "lucide-react";
import { Link } from "react-router-dom";

const faqs = [
  {
    question: "What courses does Ranbhumi offer?",
    answer:
      "Ranbhumi offers academic and competitive-exam focused programs designed for students at different stages of their preparation. You can explore our current courses and choose the program that best matches your academic goals.",
  },
  {
    question: "Who can join Ranbhumi?",
    answer:
      "Students can join Ranbhumi based on the eligibility requirements of the specific course. Our programs are designed for different academic levels, so eligibility may vary from one program to another.",
  },
  {
    question: "How can I apply for admission?",
    answer:
      "You can apply by filling out the admission form available on our website. Our admission team will contact you with the next steps, required documents, batch information and other details.",
  },
  {
    question: "Can I visit the campus before taking admission?",
    answer:
      "Yes. Students and parents are welcome to visit the Ranbhumi campus. A campus visit allows you to understand our learning environment, facilities and overall student experience before making a decision.",
  },
  {
    question: "How are the classes conducted?",
    answer:
      "Classes are conducted through structured teaching, regular practice and academic guidance. The exact schedule, batch timings and teaching format depend on the selected program.",
  },
  {
    question: "Do you provide study material?",
    answer:
      "Yes. Students receive course-specific learning resources and study material to support classroom learning, revision and practice.",
  },
  {
    question: "Are regular tests conducted?",
    answer:
      "Yes. Regular assessments and practice tests can be part of the academic program. They help students measure their preparation, identify weak areas and improve their performance.",
  },
  {
    question: "What are the fees for the courses?",
    answer:
      "Course fees vary depending on the program, duration and batch. For the latest fee structure, please contact our admission team or submit an admission enquiry.",
  },
  {
    question: "Do you provide hostel or accommodation facilities?",
    answer:
      "Accommodation availability depends on the campus and program. Please contact our admission team for current hostel, accommodation and related facility information.",
  },
  {
    question: "How can I contact Ranbhumi?",
    answer:
      "You can contact our admission team through the contact details provided on our website. You can also submit an enquiry and our team will get back to you.",
  },
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleFAQ = (index) => {
    setOpenIndex((current) => (current === index ? null : index));
  };

  return (
    <section className="relative overflow-hidden bg-[#F7F7F4] py-20 md:py-28 lg:py-32">
      {/* Decorative background */}
      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-accent/20 blur-3xl" />

      <div className="container relative">

        {/* =====================================================
            HEADER
        ====================================================== */}
        <div className="mb-14 max-w-3xl">
          <div className="mb-5 flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-accent">
              <MessageCircleQuestion size={15} />
            </span>

            <span className="font-Poppins text-xs font-semibold uppercase tracking-[0.18em] text-black/40">
              Need to know
            </span>
          </div>

          <h2 className="font-Outfit text-4xl font-semibold leading-[1] tracking-tight text-primary sm:text-5xl lg:text-7xl">
            Everything you
            <br />
            <span className="text-black/20">want to know.</span>
          </h2>

          <p className="mt-6 max-w-xl font-Poppins text-sm leading-7 text-black/45 sm:text-base">
            From admissions and courses to classes and student life,
            here are answers to the questions we hear most often.
          </p>
        </div>

        {/* =====================================================
            MAIN FAQ AREA
        ====================================================== */}
        <div className="grid gap-8 lg:grid-cols-[280px_1fr] lg:gap-14">

          {/* =================================================
              LEFT INFO CARD
          ================================================== */}
          <div className="lg:sticky lg:top-28 lg:h-fit">

            <div className="relative overflow-hidden rounded-[2rem] bg-primary p-7 text-white">

              {/* Decorative circles */}
              <div className="absolute -right-14 -top-14 h-36 w-36 rounded-full border-[18px] border-white/5" />

              <div className="absolute -bottom-16 -left-16 h-40 w-40 rounded-full bg-accent/10 blur-2xl" />

              <div className="relative">

                <span className="font-Outfit text-7xl font-semibold leading-none text-white/10">
                  Q&A
                </span>

                <div className="mt-8">
                  <p className="font-Outfit text-2xl font-semibold">
                    Still curious?
                  </p>

                  <p className="mt-3 font-Poppins text-sm leading-6 text-white/50">
                    Can't find what you're looking for?
                    Our admission team can help.
                  </p>
                </div>

                <Link
                  to="/contact"
                  className="group mt-7 flex w-full items-center justify-between rounded-xl bg-accent px-4 py-3.5 font-Poppins text-xs font-semibold text-primary transition-all duration-300 hover:bg-white"
                >
                  <span>Ask us directly</span>

                  <ArrowUpRight
                    size={15}
                    className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </Link>

              </div>
            </div>

            {/* Small note */}
            <div className="mt-4 flex items-center gap-3 px-2">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />

              <span className="font-Poppins text-[10px] uppercase tracking-[0.16em] text-black/30">
                Updated for admissions
              </span>
            </div>

          </div>

          {/* =================================================
              FAQ LIST
          ================================================== */}
          <div className="overflow-hidden rounded-[2rem] border border-black/10 bg-white">

            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;

              return (
                <div
                  key={faq.question}
                  className={`border-b border-black/10 last:border-b-0 transition-colors duration-300 ${
                    isOpen ? "bg-[#FCFCFA]" : "bg-white"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleFAQ(index)}
                    aria-expanded={isOpen}
                    className="group flex w-full items-center gap-4 px-5 py-6 text-left sm:gap-6 sm:px-7 sm:py-7"
                  >

                    {/* Number */}
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-Poppins text-[10px] font-semibold transition-all duration-300 ${
                        isOpen
                          ? "bg-primary text-white"
                          : "bg-[#F3F3F0] text-black/30 group-hover:bg-accent group-hover:text-primary"
                      }`}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    {/* Question */}
                    <h3
                      className={`flex-1 font-Outfit text-base font-semibold leading-snug transition-colors duration-300 sm:text-lg ${
                        isOpen
                          ? "text-primary"
                          : "text-black/65 group-hover:text-primary"
                      }`}
                    >
                      {faq.question}
                    </h3>

                    {/* Arrow */}
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                        isOpen
                          ? "rotate-180 border-primary bg-primary text-white"
                          : "border-black/10 text-primary group-hover:border-primary"
                      }`}
                    >
                      <ChevronDown size={16} />
                    </span>
                  </button>

                  {/* Answer */}
                  <div
                    className={`grid transition-all duration-300 ease-in-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="pb-7 pl-[4.5rem] pr-6 sm:pl-[5.5rem] sm:pr-10">
                        <div className="h-px w-10 bg-accent" />

                        <p className="mt-4 max-w-2xl font-Poppins text-sm leading-7 text-black/50 sm:text-[15px]">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}

          </div>
        </div>

        {/* =====================================================
            BOTTOM CTA
        ====================================================== */}
        <div className="mt-8 flex flex-col items-start justify-between gap-5 rounded-[1.5rem] border border-black/10 bg-white px-6 py-5 sm:flex-row sm:items-center sm:px-7">

          <div>
            <p className="font-Outfit text-base font-semibold text-primary">
              Didn't find your answer?
            </p>

            <p className="mt-1 font-Poppins text-xs text-black/40">
              Speak directly with our admission team.
            </p>
          </div>

          <Link
            to="/contact"
            className="group inline-flex items-center gap-2 font-Poppins text-xs font-semibold text-primary"
          >
            Contact Ranbhumi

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

export default FAQ;