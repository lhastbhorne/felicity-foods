import { useEffect, useState } from "react";
import { Link } from "react-router";
import { onSnapshot, doc } from "firebase/firestore";
import { FaWhatsapp, FaInstagram, FaFacebookF } from "react-icons/fa";
import { Mail, Phone, ArrowUpRight, ShoppingBag } from "lucide-react";

import { db } from "../../services/firebase/firebase";
import logo from "../../assets/felicity-food-ventures-logo.jpg";

const SETTINGS_REF = doc(db, "settings", "store");

const defaultBusinessInfo = {
  businessName: "Felicity Food Ventures",
  parentCompany: "AS Felicity Ventures Limited",
  businessEmail: "ffv.paystack@gmail.com",
  whatsappNumber: "2348147020274",
  phoneNumber: "08147020274",
};

const SOCIAL_LINKS = {
  instagram: "",
  facebook: "",
};

const quickLinks = [
  { name: "Home", path: "/" },
  { name: "Shop Our Products", path: "/shop" },
  { name: "About Us", path: "/about" },
  { name: "Our Services", path: "/services" },
  { name: "Contact Us", path: "/contact" },
];

const services = [
  "Groceries",
  "Food Provisions",
  "Household Essentials",
  "Personalised Shopping",
];

function Footer() {
  const [businessInfo, setBusinessInfo] = useState(defaultBusinessInfo);

  useEffect(() => {
    const unsubscribe = onSnapshot(
      SETTINGS_REF,
      (snapshot) => {
        if (snapshot.exists()) {
          setBusinessInfo((previous) => ({
            ...previous,
            ...snapshot.data(),
          }));
        }
      },
      (error) => {
        console.error("Unable to load footer business information:", error);
      },
    );

    return unsubscribe;
  }, []);

  const whatsappNumber = (businessInfo.whatsappNumber || "").replace(/\D/g, "");

  const phoneNumber = businessInfo.phoneNumber || "";
  const businessEmail = businessInfo.businessEmail || "";

  const parentCompany =
    businessInfo.parentCompany || "AS Felicity Ventures Limited";

  return (
    <footer className="bg-[#123D2B] text-white">
      <div className="mx-auto max-w-7xl px-5 pb-8 pt-16 lg:px-8 lg:pt-20">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          {/* Brand */}
          <div>
            <Link
              to="/"
              className="inline-flex items-center gap-3"
              aria-label={`${businessInfo.businessName} homepage`}
            >
              <img
                src={logo}
                alt={`${businessInfo.businessName} logo`}
                className="h-20 w-20 rounded-full object-contain"
              />

              <div>
                <h2 className="text-lg font-bold leading-tight">
                  {businessInfo.businessName}
                </h2>

                <p className="mt-1 text-[10px] tracking-wide text-white/65">
                  A product of {parentCompany}
                </p>
              </div>
            </Link>

            <p className="mt-6 max-w-xs text-sm leading-7 text-white/70">
              Your trusted destination for groceries, food provisions and
              everyday essentials. Making shopping easier, one order at a time.
            </p>

            <Link
              to="/shop"
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#E8B85C] px-5 py-3 text-sm font-bold text-[#123D2B] transition-all duration-300 hover:bg-white hover:!text-[#123D2B]"
            >
              <ShoppingBag size={17} />
              Start Shopping
              <ArrowUpRight size={16} />
            </Link>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-6 text-base font-bold">Quick Links</h3>

            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-white/70 transition-colors duration-200 hover:text-[#E8B85C]"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>

            <Link
              to="/request"
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#E8B85C] transition-colors hover:text-white"
            >
              Make a Custom Request
              <ArrowUpRight size={16} />
            </Link>
          </div>

          {/* Services */}
          <div>
            <h3 className="mb-6 text-base font-bold">What We Offer</h3>

            <ul className="space-y-4">
              {services.map((service) => (
                <li key={service} className="text-sm text-white/70">
                  {service}
                </li>
              ))}
            </ul>

            <Link
              to="/services"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#E8B85C] transition-colors hover:text-white"
            >
              Explore Our Services
              <ArrowUpRight size={16} />
            </Link>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-6 text-base font-bold">Get In Touch</h3>

            <p className="mb-6 text-sm leading-7 text-white/70">
              Have a question about a product or order? Our team is happy to
              assist you.
            </p>

            <div className="space-y-5">
              {whatsappNumber && (
                <a
                  href={`https://wa.me/${whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 text-sm text-white/75 transition-colors hover:text-[#E8B85C]"
                >
                  <FaWhatsapp size={19} />
                  <span>Chat with us on WhatsApp</span>
                </a>
              )}

              {phoneNumber && (
                <a
                  href={`tel:${phoneNumber.replace(/\s/g, "")}`}
                  className="flex items-center gap-3 text-sm text-white/75 transition-colors hover:text-[#E8B85C]"
                >
                  <Phone size={18} />
                  <span>{phoneNumber}</span>
                </a>
              )}

              {businessEmail && (
                <a
                  href={`mailto:${businessEmail}`}
                  className="flex items-center gap-3 text-sm text-white/75 transition-colors hover:text-[#E8B85C]"
                >
                  <Mail size={18} className="shrink-0" />
                  <span className="break-all">{businessEmail}</span>
                </a>
              )}
            </div>

            {/* Social Media */}
            {(SOCIAL_LINKS.instagram || SOCIAL_LINKS.facebook) && (
              <div className="mt-7">
                <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-white/50">
                  Follow Us
                </p>

                <div className="flex items-center gap-4">
                  {SOCIAL_LINKS.instagram && (
                    <a
                      href={SOCIAL_LINKS.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Follow us on Instagram"
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white/80 transition-all hover:border-[#E8B85C] hover:bg-[#E8B85C] hover:text-[#123D2B]"
                    >
                      <FaInstagram size={18} />
                    </a>
                  )}

                  {SOCIAL_LINKS.facebook && (
                    <a
                      href={SOCIAL_LINKS.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Follow us on Facebook"
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white/80 transition-all hover:border-[#E8B85C] hover:bg-[#E8B85C] hover:text-[#123D2B]"
                    >
                      <FaFacebookF size={17} />
                    </a>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="mt-16 border-t border-white/15 pt-7">
          <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
            <p className="text-xs leading-6 text-white/60">
              © {new Date().getFullYear()} {businessInfo.businessName}. All
              rights reserved.
            </p>

            <p className="text-xs leading-6 text-white/60">
              A product of{" "}
              <span className="font-semibold text-white/85">
                {parentCompany}.
              </span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
