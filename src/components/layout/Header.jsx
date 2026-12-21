import { useState } from "react";
import { Link, NavLink } from "react-router";
import { Menu, X, ArrowRight } from "lucide-react";
import logo from "../../assets/felicity-food-ventures-logo.jpg";

const navigation = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about" },
  { name: "Services", path: "/services" },
  { name: "Contact", path: "/contact" },
];

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const shopButtonClass =
    "inline-flex items-center justify-center gap-2 rounded-lg bg-[#123D2B] px-5 py-3 text-sm font-semibold !text-white shadow-sm transition-all duration-300 hover:bg-[#245B3E] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8B85C]";

  return (
    <header className="sticky top-0 z-50 border-b border-gray-100 bg-white shadow-sm">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          {/* Brand */}
          <Link
            to="/"
            onClick={closeMenu}
            className="flex items-center gap-3"
            aria-label="Felicity Food Ventures homepage"
          >
            <img
              src={logo}
              alt="Felicity Food Ventures logo"
              className="h-14 w-14 rounded-full object-contain"
            />

            <div>
              <h1 className="text-lg font-bold leading-tight text-[#123D2B]">
                Felicity Food Ventures
              </h1>
              <p className="text-[10px] font-medium tracking-wide text-gray-500">
                A product of ASFelicity Ventures Limited
              </p>
            </div>
          </Link>

          {/* Desktop Navigation and Shop Button */}
          <div className="hidden flex-1 items-center justify-between md:flex md:pl-12 lg:pl-20">
            {/* Navigation Links */}
            <nav
              className="flex flex-1 items-center justify-center gap-8"
              aria-label="Main navigation"
            >
              {navigation.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === "/"}
                  className="group relative py-2 text-sm font-semibold"
                >
                  {({ isActive }) => (
                    <>
                      <span
                        className={
                          isActive
                            ? "text-[#245B3E]"
                            : "text-gray-600 transition-colors duration-200 group-hover:text-[#245B3E]"
                        }
                      >
                        {item.name}
                      </span>

                      <span
                        className={`absolute bottom-0 left-0 h-0.5 w-full origin-left rounded-full bg-[#245B3E] transition-transform duration-300 ${
                          isActive
                            ? "scale-x-100"
                            : "scale-x-0 group-hover:scale-x-100"
                        }`}
                      />
                    </>
                  )}
                </NavLink>
              ))}
            </nav>

            {/* Shop Button */}
            <Link to="/shop" className={shopButtonClass}>
              Shop Now
              <ArrowRight size={17} />
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen((previous) => !previous)}
            className="rounded-lg p-2 text-[#123D2B] transition-colors hover:bg-[#F5F2E9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#245B3E] md:hidden"
            aria-label={
              menuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
          >
            {menuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {menuOpen && (
          <nav
            id="mobile-navigation"
            className="border-t border-gray-100 py-6 md:hidden"
            aria-label="Mobile navigation"
          >
            <div className="flex flex-col gap-5">
              {navigation.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === "/"}
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    `border-l-[3px] py-2 pl-4 text-sm font-semibold transition-all duration-200 ${
                      isActive
                        ? "border-[#245B3E] bg-[#F5F2E9] text-[#245B3E]"
                        : "border-transparent text-gray-600 hover:border-[#245B3E] hover:bg-[#F5F2E9] hover:text-[#245B3E]"
                    }`
                  }
                >
                  {item.name}
                </NavLink>
              ))}

              <Link
                to="/shop"
                onClick={closeMenu}
                className={`mt-2 w-full ${shopButtonClass}`}
              >
                Shop Now
                <ArrowRight size={17} />
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}

export default Header;
