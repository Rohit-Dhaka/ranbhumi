import {
  ArrowUpRight,
  Clock3,
  MapPin,
  Navigation,
  Phone,
} from "lucide-react";

const Location = () => {
  const googleMapsUrl =
    "https://www.google.com/maps/dir/?api=1&destination=Ranbhumi+banking+ssc";

  return (
    <section className="relative overflow-hidden bg-[#F7F7F4] py-20 md:py-28 lg:py-36">
      
      <div className="pointer-events-none absolute -right-40 top-20 h-80 w-80 rounded-full bg-accent/20 blur-3xl" />

      <div className="container relative">

        <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <div className="max-w-3xl">
       

            <h2 className="font-Outfit text-4xl font-semibold leading-[1.05] tracking-tight text-primary sm:text-5xl md:text-6xl lg:text-7xl">
              Come meet us
              <br />

              <span className="text-black/25">
                in the heart of Hisar.
              </span>
            </h2>

            <p className="mt-6 max-w-xl font-Poppins text-sm leading-7 text-black/50 sm:text-base">
              A place to learn, prepare, and build your next chapter.
              Visit Ranbhumi Banking & SSC and experience the centre
              for yourself.
            </p>
          </div>

          {/* Small location badge */}
          <div className="hidden lg:flex lg:items-center lg:gap-3">
            <div className="h-px w-16 bg-black/10" />

            <span className="font-Poppins text-xs font-medium uppercase tracking-[0.16em] text-black/35">
              Hisar · Haryana
            </span>
          </div>
        </div>

    
        <div className="mt-12 lg:mt-16">
          <div className="relative overflow-hidden rounded-[2.5rem] border border-black/10 bg-white p-2 shadow-[0_25px_80px_rgba(0,0,0,0.08)]">
            <div className="relative h-[430px] overflow-hidden rounded-[2rem] md:h-[560px] lg:h-[620px]">
              {/* Map */}
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1742.1309263926626!2d75.72063096537953!3d29.15695498457847!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39123315329d5c1d%3A0x8d2d7d113654c850!2sRanbhumi%20banking%20ssc!5e0!3m2!1sen!2sin!4v1787067661257!5m2!1sen!2sin"
                className="h-full w-full border-0 grayscale-[20%]"
                loading="lazy"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
                title="Ranbhumi Banking & SSC location"
              />

              {/* =================================================
                  LEFT LOCATION PANEL
              ================================================== */}
              <div className="absolute left-5 top-5 w-[290px] sm:left-7 sm:top-7 sm:w-[330px]">
                <div className="rounded-[1.5rem] border border-black/10 bg-white/95 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.16)] backdrop-blur-xl">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="font-Poppins text-[10px] font-semibold uppercase tracking-[0.18em] text-black/35">
                        Our Centre
                      </span>

                      <h3 className="mt-2 font-Outfit text-2xl font-semibold leading-tight text-primary">
                        Ranbhumi
                        <br />
                        Banking & SSC
                      </h3>
                    </div>

                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary text-white">
                      <MapPin size={19} />
                    </div>
                  </div>

                  <div className="mt-6 border-t border-black/10 pt-5">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#F3F3F0]">
                        <MapPin size={15} className="text-primary" />
                      </div>

                      <div>
                        <p className="font-Poppins text-[10px] uppercase tracking-wider text-black/35">
                          Location
                        </p>

                        <p className="font-Outfit text-sm font-semibold text-primary">
                          Hisar, Haryana
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent">
                        <Clock3 size={15} className="text-primary" />
                      </div>

                      <div>
                        <p className="font-Poppins text-[10px] uppercase tracking-wider text-black/35">
                          Nearby
                        </p>

                        <p className="font-Outfit text-sm font-semibold text-primary">
                          1 min from Eminent Mall
                        </p>
                      </div>
                    </div>
                  </div>

                  <a
                    href={googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group mt-6 flex w-full items-center justify-between rounded-xl bg-primary px-4 py-3.5 font-Poppins text-xs font-semibold text-white transition-all duration-300 hover:bg-black"
                  >
                    <span className="flex items-center gap-2">
                      <Navigation size={15} />
                      Get Directions
                    </span>

                    <ArrowUpRight
                      size={15}
                      className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </a>
                </div>
              </div>

              {/* =================================================
                  BOTTOM RIGHT CTA
              ================================================== */}
              <a
                href="tel:+919999999999"
                className="group absolute bottom-5 right-5 hidden items-center gap-3 rounded-2xl border border-black/10 bg-white/95 px-5 py-4 shadow-[0_15px_40px_rgba(0,0,0,0.15)] backdrop-blur-md transition-all hover:-translate-y-1 sm:flex sm:bottom-7 sm:right-7"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent">
                  <Phone size={16} className="text-primary" />
                </div>

                <div>
                  <p className="font-Poppins text-[9px] font-semibold uppercase tracking-[0.15em] text-black/35">
                    Admissions
                  </p>

                  <p className="font-Outfit text-sm font-semibold text-primary">
                    Talk to a counsellor
                  </p>
                </div>

                <ArrowUpRight
                  size={15}
                  className="ml-2 text-black/30 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
                />
              </a>
            </div>
          </div>
        </div>

        
     
        <a
          href="tel:+919999999999"
          className="mt-5 flex items-center justify-between rounded-2xl border border-black/10 bg-white p-5 sm:hidden"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent">
              <Phone size={17} className="text-primary" />
            </div>

            <div>
              <p className="font-Poppins text-[10px] font-semibold uppercase tracking-wider text-black/35">
                Admissions
              </p>

              <p className="font-Outfit text-sm font-semibold text-primary">
                Talk to a counsellor
              </p>
            </div>
          </div>

          <ArrowUpRight size={17} className="text-black/30" />
        </a>

    
      </div>
    </section>
  );
};

export default Location;