import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { ChevronDown, Menu, X, ArrowUpRight } from "lucide-react";
import Logo from "../../assets/images/webp/logo.jpeg";

const Navbar = () => {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  const navItems = [
    {
      name: "About",
      path: "/about",
    },

    {
      name: "Students",
      path: "/students",
    },

    {
      name: "Faculty",
      path: "/faculty",
    },

    {
      name: "Media",
      path: "/media",
      dropdown: [
        {
          name: "Videos",
          path: "/media/videos",
        },
        {
          name: "YouTube Shorts",
          path: "/media/shorts",
        },
        {
          name: "Gallery",
          path: "/gallery",
        },
      ],
    },
  ];

  const closeMobileMenu = () => {
    setMobileMenu(false);
    setActiveDropdown(null);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-white/90 backdrop-blur-xl">
      <div className="container">
        <div className="flex h-[76px] items-center justify-between">
          {/* ================= LOGO ================= */}
          <Link to="/" onClick={closeMobileMenu} className="bg-red-600">
            <img src={Logo} alt="" className="w-full h-12" />
          </Link>

          {/* ================= DESKTOP NAV ================= */}
          <nav className="hidden items-center lg:flex">
            <div className="flex items-center gap-1">
              {navItems.map((item) => (
                <div
                  key={item.name}
                  className="relative"
                  onMouseEnter={() =>
                    item.dropdown && setActiveDropdown(item.name)
                  }
                  onMouseLeave={() => item.dropdown && setActiveDropdown(null)}
                >
                  <NavLink
                    to={item.path}
                    className={({ isActive }) =>
                      `
                      group flex items-center gap-1.5
                      rounded-lg px-3.5 py-2.5
                      font-Poppins text-[13px] font-medium
                      transition-all duration-200
                      ${
                        isActive
                          ? "text-primary"
                          : "text-black/55 hover:text-primary"
                      }
                      `
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <span>{item.name}</span>

                        {item.dropdown && (
                          <ChevronDown
                            size={14}
                            className={`
                              transition-transform duration-200
                              ${
                                activeDropdown === item.name ? "rotate-180" : ""
                              }
                            `}
                          />
                        )}

                        {isActive && (
                          <span className="absolute bottom-1 left-1/2 h-0.5 w-1 -translate-x-1/2 rounded-full bg-accent" />
                        )}
                      </>
                    )}
                  </NavLink>

                  {/* ================= DROPDOWN ================= */}
                  {item.dropdown && activeDropdown === item.name && (
                    <div className="absolute left-1/2 top-full -translate-x-1/2 pt-3">
                      <div className="w-64 overflow-hidden rounded-xl border border-black/10 bg-white p-2 shadow-[0_20px_60px_rgba(0,0,0,0.10)]">
                        {item.dropdown.map((dropdownItem) => (
                          <NavLink
                            key={dropdownItem.name}
                            to={dropdownItem.path}
                            className={({ isActive }) =>
                              `
                                  group flex items-center
                                  justify-between rounded-xl
                                  px-4 py-3
                                  font-Poppins text-sm
                                  transition-all duration-200
                                  ${
                                    isActive
                                      ? "bg-accent text-primary"
                                      : "text-black/60 hover:bg-black/[0.03] hover:text-primary"
                                  }
                                  `
                            }
                          >
                            <span>{dropdownItem.name}</span>

                            <ArrowUpRight
                              size={15}
                              className="opacity-50 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                            />
                          </NavLink>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </nav>

          {/* ================= DESKTOP CTA ================= */}
          <div className="hidden lg:block">
            <Link
              to="/apply"
              className="
                group inline-flex items-center gap-2
                rounded-xl bg-accent
                px-5 py-2.5
                font-Poppins text-[13px]
                font-semibold text-primary
                transition-all duration-300
                hover:bg-[#eab308]
                hover:shadow-glow
              "
            >
              Apply Now
              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
          </div>

          {/* ================= MOBILE BUTTON ================= */}
          <button
            type="button"
            aria-label={mobileMenu ? "Close menu" : "Open menu"}
            onClick={() => setMobileMenu(!mobileMenu)}
            className="
              flex h-10 w-10 items-center
              justify-center rounded-xl
              
              text-primary
              transition-all duration-200
              hover:border-black/20
              hover:bg-black/[0.03]
              lg:hidden
            "
          >
            {mobileMenu ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* ================= MOBILE MENU ================= */}
      {mobileMenu && (
        <div className="border-t border-black/5 bg-white lg:hidden h-screen duration-300 ease-linear">
          <div className="container py-5">
            <nav className="flex flex-col">
              {navItems.map((item) => (
                <div key={item.name}>
                  <div className="flex items-center">
                    <NavLink
                      to={item.path}
                      onClick={() => {
                        if (!item.dropdown) {
                          closeMobileMenu();
                        }
                      }}
                      className={({ isActive }) =>
                        `
                        flex-1 rounded-xl px-4 py-3
                        font-Poppins text-sm font-medium
                        ${isActive ? "text-primary" : "text-black/55"}
                        `
                      }
                    >
                      {item.name}
                    </NavLink>

                    {item.dropdown && (
                      <button
                        type="button"
                        onClick={() =>
                          setActiveDropdown(
                            activeDropdown === item.name ? null : item.name,
                          )
                        }
                        className="mr-2 flex h-9 w-9 items-center justify-center rounded-lg text-black/50"
                      >
                        <ChevronDown
                          size={17}
                          className={`
                            transition-transform duration-200
                            ${activeDropdown === item.name ? "rotate-180" : ""}
                          `}
                        />
                      </button>
                    )}
                  </div>

                  {/* Mobile Dropdown */}
                  {item.dropdown && activeDropdown === item.name && (
                    <div className="mb-2 ml-4 border-l border-black/10 pl-3">
                      {item.dropdown.map((dropdownItem) => (
                        <NavLink
                          key={dropdownItem.name}
                          to={dropdownItem.path}
                          onClick={closeMobileMenu}
                          className="
                                block rounded-lg
                                px-4 py-2.5
                                font-Poppins text-sm
                                text-black/55
                                hover:text-primary
                              "
                        >
                          {dropdownItem.name}
                        </NavLink>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              {/* Mobile CTA */}
              <div className="mt-4 border-t border-black/5 pt-4">
                <Link
                  to="/apply"
                  onClick={closeMobileMenu}
                  className="
                    flex items-center justify-center
                    gap-2 rounded-xl
                    bg-accent px-5 py-3
                    font-Poppins text-sm
                    font-semibold text-primary
                  "
                >
                  Apply Now
                  <ArrowUpRight size={17} />
                </Link>
              </div>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
