import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Camera,
  X,
} from "lucide-react";

const galleryItems = [
  {
    id: 1,
    title: "Campus Life",
    category: "Campus",
    image:
      "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1400&q=85",
    size: "large",
  },
  {
    id: 2,
    title: "Learning Together",
    category: "Learning",
    image:
      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1000&q=85",
    size: "small",
  },
  {
    id: 3,
    title: "Student Activities",
    category: "Activities",
    image:
      "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=1000&q=85",
    size: "small",
  },
  {
    id: 4,
    title: "Annual Celebration",
    category: "Events",
    image:
      "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1400&q=85",
    size: "wide",
  },
  {
    id: 5,
    title: "Classroom Moments",
    category: "Learning",
    image:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1000&q=85",
    size: "small",
  },
  {
    id: 6,
    title: "Beyond Classroom",
    category: "Activities",
    image:
      "https://images.unsplash.com/photo-1529070538774-1843cb3265df?auto=format&fit=crop&w=1000&q=85",
    size: "small",
  },
  {
    id: 7,
    title: "Campus Community",
    category: "Campus",
    image:
      "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1400&q=85",
    size: "large",
  },
  {
    id: 8,
    title: "Student Moments",
    category: "Students",
    image:
      "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1000&q=85",
    size: "small",
  },
];

const categories = [
  "All",
  "Campus",
  "Learning",
  "Students",
  "Activities",
  "Events",
];

const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedImage, setSelectedImage] = useState(null);

  const filteredItems =
    activeCategory === "All"
      ? galleryItems
      : galleryItems.filter(
          (item) => item.category === activeCategory
        );

  const currentIndex = selectedImage
    ? filteredItems.findIndex(
        (item) => item.id === selectedImage.id
      )
    : -1;

  const showNext = () => {
    if (currentIndex === filteredItems.length - 1) {
      setSelectedImage(filteredItems[0]);
    } else {
      setSelectedImage(filteredItems[currentIndex + 1]);
    }
  };

  const showPrevious = () => {
    if (currentIndex === 0) {
      setSelectedImage(
        filteredItems[filteredItems.length - 1]
      );
    } else {
      setSelectedImage(filteredItems[currentIndex - 1]);
    }
  };

  return (
    <>
      <section className="overflow-hidden bg-[#F7F7F4] py-20 md:py-28 lg:py-32">
        <div className="container">

          {/* ================= HEADER ================= */}
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">

            <div className="max-w-2xl">
              <div className="mb-5 flex items-center gap-3">
                <span className="h-px w-10 bg-accent" />

                <span className="font-Poppins text-xs font-semibold uppercase tracking-[0.18em] text-black/45">
                  Life at Ranbhumi
                </span>
              </div>

              <h2 className="font-Outfit text-4xl font-semibold leading-[1.05] tracking-tight text-primary sm:text-5xl lg:text-6xl">
                Moments worth
                <br />

                <span className="text-black/35">
                  remembering.
                </span>
              </h2>

              <p className="mt-5 max-w-xl font-Poppins text-sm leading-6 text-black/50 sm:text-base">
                A glimpse into the people, places, experiences,
                and everyday moments that make the Ranbhumi
                community special.
              </p>
            </div>

            {/* Camera */}
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent text-primary">
              <Camera size={22} />
            </div>
          </div>

          {/* ================= FILTERS ================= */}
          <div className="mt-10 flex gap-2 overflow-x-auto pb-2 scrollbar-none">
            {categories.map((category) => {
              const active = activeCategory === category;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`
                    shrink-0 rounded-full px-4 py-2.5
                    font-Poppins text-[10px]
                    font-semibold uppercase
                    tracking-[0.12em]
                    transition-all duration-300
                    ${
                      active
                        ? "bg-primary text-white"
                        : "border border-black/10 bg-white text-black/45 hover:border-black/20 hover:text-primary"
                    }
                  `}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* ================= GALLERY ================= */}
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">

            {filteredItems.map((item, index) => {
              const isLarge = item.size === "large";
              const isWide = item.size === "wide";

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedImage(item)}
                  className={`
                    group relative overflow-hidden
                    rounded-[1.5rem]
                    bg-[#E5E5E0]
                    text-left
                    ${
                      isLarge
                        ? "sm:row-span-2 lg:col-span-2"
                        : ""
                    }
                    ${
                      isWide
                        ? "lg:col-span-2"
                        : ""
                    }
                  `}
                >
                  <div
                    className={`
                      relative overflow-hidden
                      ${
                        isLarge
                          ? "aspect-square"
                          : isWide
                          ? "aspect-[2/1]"
                          : "aspect-[4/5]"
                      }
                    `}
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      loading={index > 3 ? "lazy" : "eager"}
                      className="
                        h-full w-full
                        object-cover
                        transition-transform
                        duration-700
                        group-hover:scale-105
                      "
                    />

                    {/* Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-100" />

                    {/* Category */}
                    <div className="absolute left-4 top-4">
                      <span className="rounded-full bg-black/25 px-3 py-1.5 font-Poppins text-[9px] font-semibold uppercase tracking-[0.12em] text-white backdrop-blur-md">
                        {item.category}
                      </span>
                    </div>

                    {/* Hover Icon */}
                    <div className="absolute right-4 top-4 flex h-9 w-9 scale-90 items-center justify-center rounded-full bg-white text-primary opacity-0 transition-all duration-300 group-hover:scale-100 group-hover:opacity-100">
                      <ArrowRight size={15} />
                    </div>

                    {/* Bottom Content */}
                    <div className="absolute bottom-0 left-0 right-0 p-5">
                      <p className="font-Poppins text-[9px] uppercase tracking-[0.14em] text-accent">
                        {String(index + 1).padStart(2, "0")}
                      </p>

                      <h3
                        className={`
                          mt-1 font-Outfit
                          font-semibold text-white
                          ${
                            isLarge
                              ? "text-2xl sm:text-3xl"
                              : "text-xl"
                          }
                        `}
                      >
                        {item.title}
                      </h3>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* ================= FOOTER ================= */}
          <div className="mt-8 flex items-center justify-between border-t border-black/10 pt-5">
            <span className="font-Poppins text-[10px] uppercase tracking-[0.16em] text-black/35">
              {filteredItems.length} Moments
            </span>

            <span className="hidden font-Poppins text-[10px] uppercase tracking-[0.16em] text-black/35 sm:block">
              Click an image to explore
            </span>
          </div>
        </div>
      </section>

      {/* =====================================================
          LIGHTBOX
      ====================================================== */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="relative flex w-full max-w-6xl items-center justify-center"
            onClick={(event) => event.stopPropagation()}
          >

            {/* Close */}
            <button
              type="button"
              onClick={() => setSelectedImage(null)}
              aria-label="Close gallery"
              className="absolute right-0 top-[-50px] z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white text-primary transition-colors hover:bg-accent"
            >
              <X size={18} />
            </button>

            {/* Previous */}
            <button
              type="button"
              onClick={showPrevious}
              aria-label="Previous image"
              className="absolute left-0 z-20 flex h-11 w-11 -translate-x-1/2 items-center justify-center rounded-full bg-white text-primary shadow-xl transition-colors hover:bg-accent md:-left-5"
            >
              <ArrowLeft size={18} />
            </button>

            {/* Image */}
            <div className="overflow-hidden rounded-2xl bg-black shadow-2xl">
              <img
                src={selectedImage.image}
                alt={selectedImage.title}
                className="max-h-[80vh] w-auto max-w-full object-contain"
              />
            </div>

            {/* Next */}
            <button
              type="button"
              onClick={showNext}
              aria-label="Next image"
              className="absolute right-0 z-20 flex h-11 w-11 translate-x-1/2 items-center justify-center rounded-full bg-white text-primary shadow-xl transition-colors hover:bg-accent md:-right-5"
            >
              <ArrowRight size={18} />
            </button>

            {/* Caption */}
            <div className="absolute bottom-[-55px] left-0 right-0 text-center">
              <p className="font-Poppins text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">
                {selectedImage.category}
              </p>

              <h3 className="mt-1 font-Outfit text-lg font-semibold text-white">
                {selectedImage.title}
              </h3>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Gallery;