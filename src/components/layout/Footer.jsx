import {
  FaInstagram,
  FaFacebookF,
  FaYoutube,
  FaWhatsapp,
} from "react-icons/fa";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";

import Logo from "../../assets/images/webp/logo.jpeg";
import GooglePlay from "../../assets/images/webp/google-play.png";
import AppleStore from "../../assets/images/webp/apple-store.webp";

import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="border-t border-black/10 bg-[#F8F8F7] text-primary">
      <div className="container">
        {/* =====================================================
            MAIN FOOTER
        ====================================================== */}

        <div className="grid gap-12 py-14 md:py-16 lg:grid-cols-[1.35fr_0.65fr_0.65fr_0.75fr] lg:gap-14 lg:py-20">
          {/* =================================================
              BRAND
          ================================================= */}

          <div className="max-w-md">
            {/* Logo */}

            <Link to="/" className="inline-flex items-center gap-3">
              <img src={Logo} alt="" className="h-12" />
            </Link>

            {/* Description */}

            <p className="pt-4 max-w-md font-Poppins text-sm leading-6 text-black/55">
              Ranbhumi Banking & SSC helps students prepare for competitive
              examinations through structured learning, regular practice and
              focused guidance.
            </p>

            {/* App Buttons */}

            <div className=" flex flex-wrap   gap-2 mt-6">
              <a
                href="https://play.google.com/store/apps/details?id=co.thanos.eblts&hl=en_IN"
                target="_blank"
                aria-label="Download on Google Play"
                className="w-[40%]"
              >
                <img src={GooglePlay} alt="" />
              </a>
              <a
                href="#"
                aria-label="Download on the App Store"
                className="w-[40%]"
              >
                <img src={AppleStore} alt="" />
              </a>
            </div>

            {/* =================================================
                SOCIAL MEDIA
            ================================================== */}

            <div className="mt-9">
              <h3 className="font-Outfit text-xl font-semibold">
                Let's get social :
              </h3>
              <div className="flex gap-3 pt-4">
                {/* Instagram */}
                <a
                  href="https://www.instagram.com/ranbhumi_hisar/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="text-[#E4405F] transition-all duration-300 hover:-translate-y-1 hover:text-[#C13584]"
                >
                  <FaInstagram size={20} />
                </a>

                {/* Facebook */}
                <a
                  href="https://www.facebook.com/ranbhumi2011/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="text-[#1877F2] transition-all duration-300 hover:-translate-y-1 hover:text-[#0D65D9]"
                >
                  <FaFacebookF size={20} />
                </a>

                {/* YouTube */}
                <a
                  href="https://www.youtube.com/@ranbhumihisar4692"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  className="text-[#FF0000] transition-all duration-300 hover:-translate-y-1 hover:text-[#CC0000]"
                >
                  <FaYoutube size={21} />
                </a>

                {/* WhatsApp */}
                <a
                  href="https://wa.me/919999999999?text=Hello%20Ranbhumi%20Institute%2C%20I%27d%20like%20to%20know%20more%20about%20your%20courses%20and%20admission%20process."
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="text-[#25D366] transition-all duration-300 hover:-translate-y-1 hover:text-[#128C7E]"
                >
                  <FaWhatsapp size={20} />
                </a>
              </div>
            </div>
          </div>

          {/* =================================================
              QUICK LINKS
          ================================================== */}

          <div>
            <h3 className="font-Outfit text-xl font-semibold">Quick Links</h3>

            <ul className="mt-5 space-y-4">
              <li>
                <FooterLink to="/about">About Us</FooterLink>
              </li>

              <li>
                <FooterLink to="/courses">All Courses</FooterLink>
              </li>

              <li>
                <FooterLink to="/admissions">Admissions</FooterLink>
              </li>

              <li>
                <FooterLink to="/mock-tests">Mock Tests</FooterLink>
              </li>

              <li>
                <FooterLink to="/study-material">Study Material</FooterLink>
              </li>

              <li>
                <FooterLink to="/results">Results</FooterLink>
              </li>

              <li>
                <FooterLink to="/contact">Contact Us</FooterLink>
              </li>
            </ul>
          </div>

          {/* =================================================
              CONNECT
          ================================================== */}
          <div>
            <h3 className="font-Outfit text-xl font-semibold">
              Popular  Exams
            </h3>

            <ul className="mt-5 space-y-4">
              <li>
                <FooterLink to="/courses/sbi-po">SBI PO</FooterLink>
              </li>

              <li>
                <FooterLink to="/courses/sbi-clerk">SBI Clerk</FooterLink>
              </li>

              <li>
                <FooterLink to="/courses/ibps-po">IBPS PO</FooterLink>
              </li>

              <li>
                <FooterLink to="/courses/ibps-clerk">IBPS Clerk</FooterLink>
              </li>

              <li>
                <FooterLink to="/courses/ibps-rrb">IBPS RRB</FooterLink>
              </li>

              <li>
                <FooterLink to="/courses/rbi-grade-b">RBI Grade B</FooterLink>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-Outfit text-xl font-semibold">
              Connect with us
            </h3>

            <div className="mt-5 space-y-4">
              <a
                href="mailto:info@ranbhumi.com"
                className="flex items-center gap-3 font-Poppins text-sm text-black/50 transition-colors hover:text-primary"
              >
                <Mail size={16} />
                Email us
              </a>

              <a
                href="tel:+919999999999"
                className="flex items-center gap-3 font-Poppins text-sm text-black/50 transition-colors hover:text-primary"
              >
                <Phone size={16} />
                Talk to a counsellor
              </a>

              <div className="flex items-start gap-3 font-Poppins text-sm text-black/50">
                <MapPin size={16} className="mt-0.5 shrink-0" />

                <span>Hisar, Haryana</span>
              </div>
            </div>
          </div>

          {/* =================================================
              POPULAR EXAMS
          ================================================== */}
        </div>

        {/* =====================================================
            BOTTOM BAR
        ====================================================== */}

        <div className="flex flex-col gap-4 border-t border-black/10 py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-Poppins text-xs text-black/40">
            © {new Date().getFullYear()} Ranbhumi Banking & SSC. All rights
            reserved.
          </p>

          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <Link
              to="/privacy-policy"
              className="font-Poppins text-xs text-black/40 transition-colors hover:text-primary"
            >
              Privacy Policy
            </Link>

            <Link
              to="/terms"
              className="font-Poppins text-xs text-black/40 transition-colors hover:text-primary"
            >
              Terms & Conditions
            </Link>

            <Link
              to="/refund-policy"
              className="font-Poppins text-xs text-black/40 transition-colors hover:text-primary"
            >
              Refund Policy
            </Link>
          </div>
        </div>
      </div>

      {/* =====================================================
          FLOATING CALL BUTTON
      ====================================================== */}

      <a
        href="tel:+919999999999"
        aria-label="Call Ranbhumi"
        className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-accent text-primary shadow-xl transition-all duration-300 hover:scale-110"
      >
        <Phone size={21} />
      </a>
    </footer>
  );
};

/* =====================================================
    REUSABLE FOOTER LINK
====================================================== */

const FooterLink = ({ to, children }) => {
  return (
    <Link
      to={to}
      className="group inline-flex items-center gap-1 font-Poppins text-sm text-black/50 transition-colors duration-200 hover:text-primary"
    >
      {children}

      <ArrowUpRight
        size={12}
        className="opacity-0 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
      />
    </Link>
  );
};

export default Footer;
