import { useEffect, useState } from "react";
import { Link } from "react-router";
import { motion } from "motion/react";
import { onSnapshot, doc } from "firebase/firestore";
import {
  MessageCircle,
  Mail,
  Phone,
  ArrowRight,
  Clock,
  MapPin,
  ShoppingBag,
} from "lucide-react";

import { db } from "../../services/firebase/firebase";

const SETTINGS_REF = doc(db, "settings", "store");

const defaultBusinessInfo = {
  businessName: "Felicity Food Ventures",
  parentCompany: "AS Felicity Ventures Limited",
  businessEmail: "ffv.paystack@gmail.com",
  whatsappNumber: "2348147020274",
  phoneNumber: "08147020274",
  businessAddress: "",
};

function Contact() {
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
        console.error("Unable to load contact information:", error);
      },
    );

    return unsubscribe;
  }, []);

  const whatsappNumber = (businessInfo.whatsappNumber || "").replace(/\D/g, "");

  const phoneNumber = businessInfo.phoneNumber || "";
  const businessEmail = businessInfo.businessEmail || "";

  const contactDetails = [
    {
      icon: Phone,
      title: "Call Us",
      description: "Speak directly with our team.",
      value: phoneNumber,
      href: `tel:${phoneNumber.replace(/\s/g, "")}`,
      action: "Call Now",
      available: Boolean(phoneNumber),
    },
    {
      icon: MessageCircle,
      title: "WhatsApp",
      description: "Send us a message about your shopping needs.",
      value: "Chat with our team",
      href: whatsappNumber ? `https://wa.me/${whatsappNumber}` : "",
      action: "Chat on WhatsApp",
      available: Boolean(whatsappNumber),
    },
    {
      icon: Mail,
      title: "Email",
      description: "Send enquiries and other business requests.",
      value: businessEmail,
      href: `mailto:${businessEmail}`,
      action: "Send Email",
      available: Boolean(businessEmail),
    },
  ].filter((item) => item.available);

  return (
    <main className="min-h-screen bg-[#FAF9F5]">
      {/* Hero */}
      <section className="bg-[#123D2B] px-5 py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E8B85C]">
            We're here to help
          </p>

          <h1 className="mt-4 max-w-2xl text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
            Let's Talk About Your Shopping Needs.
          </h1>

          <p className="mt-5 max-w-xl text-sm leading-7 text-white/80 sm:text-base">
            Have a question, need help with an order or want to make a special
            shopping request? Get in touch with our team.
          </p>

          <Link
            to="/shop"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#E8B85C] px-6 py-3.5 text-sm font-bold text-[#123D2B] transition hover:bg-[#F2CC83]"
          >
            Explore Products
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* Contact Cards */}
      <section className="mx-auto max-w-7xl px-5 py-14 sm:py-20 lg:px-8">
        <div className="mb-9">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#A77B31]">
            Get in touch
          </p>

          <h2 className="mt-3 text-3xl font-bold text-[#123D2B] sm:text-4xl">
            We'd love to hear from you
          </h2>

          <p className="mt-3 max-w-xl text-sm leading-7 text-gray-600">
            Choose the contact method that works best for you. Our team will be
            happy to assist with your enquiries.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {contactDetails.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ y: -6 }}
                className="rounded-3xl border border-[#123D2B]/10 bg-white p-7 shadow-sm"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#123D2B]/10 text-[#245B3E]">
                  <Icon size={27} />
                </div>

                <h3 className="mt-6 text-xl font-bold text-[#123D2B]">
                  {item.title}
                </h3>

                <p className="mt-2 min-h-12 text-sm leading-6 text-gray-600">
                  {item.description}
                </p>

                <p className="mt-4 break-words text-sm font-semibold text-[#123D2B]">
                  {item.value}
                </p>

                <a
                  href={item.href}
                  target={
                    item.href.startsWith("https://") ? "_blank" : undefined
                  }
                  rel={
                    item.href.startsWith("https://")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#123D2B] px-5 py-3 text-sm font-bold !text-white transition hover:bg-[#245B3E] hover:!text-white"
                >
                  {item.action}
                  <ArrowRight size={16} />
                </a>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* Assistance Section */}
      <section className="bg-[#F0EEE5] px-5 py-14 sm:py-16">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#A77B31]">
              Shopping assistance
            </p>

            <h2 className="mt-3 text-3xl font-bold leading-tight text-[#123D2B] sm:text-4xl">
              Need something that's not in our catalogue?
            </h2>

            <p className="mt-4 text-sm leading-7 text-gray-600">
              Let us know what you're looking for. Send us your shopping list
              and delivery details, and our team will review your request and
              get back to you.
            </p>

            <Link
              to="/request"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#123D2B] px-6 py-4 text-sm font-bold !text-white transition hover:bg-[#245B3E] hover:!text-white"
            >
              Make a Shopping Request
              <ArrowRight size={18} />
            </Link>
          </div>

          <div className="rounded-3xl bg-[#123D2B] p-8 text-white sm:p-10">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-[#E8B85C]">
              <ShoppingBag size={28} />
            </div>

            <h3 className="mt-6 text-2xl font-bold">
              A product of{" "}
              {businessInfo.parentCompany || "AS Felicity Ventures Limited"}.
            </h3>

            <p className="mt-4 text-sm leading-7 text-white/75">
              We're committed to helping customers access groceries, food
              provisions and everyday essentials with convenient shopping
              support.
            </p>

            <div className="mt-8 h-px bg-white/15" />

            <div className="mt-6 flex items-start gap-3">
              <Clock size={20} className="mt-0.5 shrink-0 text-[#E8B85C]" />

              <div>
                <p className="font-bold">Business Enquiries</p>
                <p className="mt-1 text-xs leading-6 text-white/70">
                  Contact us by phone, email or WhatsApp for assistance and
                  enquiries.
                </p>
              </div>
            </div>

            {businessInfo.businessAddress && (
              <div className="mt-5 flex items-start gap-3">
                <MapPin size={20} className="mt-0.5 shrink-0 text-[#E8B85C]" />

                <div>
                  <p className="font-bold">Business Address</p>
                  <p className="mt-1 text-xs leading-6 text-white/70">
                    {businessInfo.businessAddress}
                  </p>
                </div>
              </div>
            )}

            <div className="mt-5 flex items-start gap-3">
              <MapPin size={20} className="mt-0.5 shrink-0 text-[#E8B85C]" />

              <div>
                <p className="font-bold">Delivery Enquiries</p>
                <p className="mt-1 text-xs leading-6 text-white/70">
                  Contact our team to confirm delivery availability and charges
                  for your location.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Contact;
