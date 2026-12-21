import { Link } from "react-router";
import {
  ShoppingBasket,
  Apple,
  House,
  ShoppingBag,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

import ServiceCard from "../../features/services/ServiceCard";

const services = [
  {
    icon: Apple,
    title: "Groceries and Fresh Food",
    description:
      "Get your everyday food shopping sorted with convenient access to groceries and fresh food items.",
    items: [
      "Fresh fruits and vegetables",
      "Food ingredients",
      "Meat and other food items",
      "General grocery shopping",
    ],
  },
  {
    icon: ShoppingBasket,
    title: "Household Provisions",
    description:
      "We help you get essential provisions and supplies needed to keep your household running.",
    items: [
      "Packaged food items",
      "Kitchen provisions",
      "Pantry essentials",
      "General household supplies",
    ],
  },
  {
    icon: House,
    title: "Everyday Essentials",
    description:
      "From daily necessities to household items, we help make your shopping more convenient.",
    items: [
      "Personal care essentials",
      "Cleaning supplies",
      "Home necessities",
      "Other everyday items",
    ],
  },
  {
    icon: ShoppingBag,
    title: "Personalised Shopping",
    description:
      "Have a specific shopping list? Tell us what you need and we'll help arrange the shopping.",
    items: [
      "Custom shopping lists",
      "Shopping for loved ones",
      "Special shopping requests",
      "Convenient delivery arrangements",
    ],
  },
];

function Services() {
  return (
    <>
      {/* Page Hero */}
      <section className="bg-[#123D2B] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 text-center lg:px-8">
          <span className="text-sm font-semibold uppercase tracking-widest text-[#E8B85C]">
            What We Offer
          </span>

          <h1 className="mx-auto mt-5 max-w-3xl text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
            Shopping solutions for your everyday needs.
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-white/85 sm:text-lg">
            Whether you're shopping for yourself or someone else, Felicity Foods
            helps make getting the things you need simpler and more convenient.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="bg-cream py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="text-sm font-bold uppercase tracking-widest text-[#245B3E]">
              Our Services
            </span>

            <h2 className="mt-4 text-3xl font-bold text-[#123D2B] sm:text-4xl">
              What can we help you shop for?
            </h2>

            <p className="mt-5 leading-7 text-gray-600">
              Explore our shopping services and let us know what you need. We
              can also accommodate requests beyond the categories listed here.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <ServiceCard key={service.title} {...service} />
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Preview */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold text-[#123D2B] sm:text-4xl">
              Shopping made simple
            </h2>

            <p className="mt-5 leading-7 text-gray-600">
              Simply tell us what you need, and we'll guide you through the next
              steps.
            </p>

            <div className="mt-8">
              <Link
                to="/request"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#123D2B] px-7 py-4 text-sm font-semibold !text-white transition-colors hover:bg-[#245B3E]"
              >
                Make a Shopping Request
                <ArrowRight size={19} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Services;
