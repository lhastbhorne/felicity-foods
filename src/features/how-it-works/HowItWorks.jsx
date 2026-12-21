import { Link } from "react-router";
import {
  Search,
  ShoppingCart,
  ClipboardCheck,
  Truck,
  ArrowRight,
} from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Search,
    title: "Explore Our Store",
    description:
      "Browse our collection of groceries, food provisions, and everyday essentials to find what you need.",
  },
  {
    number: "02",
    icon: ShoppingCart,
    title: "Add to Your Cart",
    description:
      "Choose your preferred products, select the quantities you need and add them to your shopping cart.",
  },
  {
    number: "03",
    icon: ClipboardCheck,
    title: "Place Your Order",
    description:
      "Proceed to checkout, provide your contact and delivery details, and submit your order for review and confirmation.",
  },
  {
    number: "04",
    icon: Truck,
    title: "Receive Your Order",
    description:
      "Once your order and delivery arrangements are confirmed, we'll get your shopping ready and arrange delivery.",
  },
];

function HowItWorks() {
  return (
    <section className="bg-cream py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        {/* Section Heading */}
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <span className="text-sm font-bold uppercase tracking-widest text-[#245B3E]">
            Simple Process
          </span>

          <h2 className="mt-4 text-3xl font-bold text-[#123D2B] sm:text-4xl">
            How it works
          </h2>

          <p className="mt-5 leading-7 text-gray-600">
            Shopping for your everyday essentials has never been easier. Here's
            how to get started with Felicity Food Ventures.
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <article
                key={step.number}
                className="relative rounded-2xl border border-gray-100 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#123D2B]/10">
                    <Icon size={27} className="text-[#123D2B]" />
                  </div>

                  <span className="text-3xl font-bold text-[#123D2B]/15">
                    {step.number}
                  </span>
                </div>

                <h3 className="mt-7 text-xl font-bold text-gray-900">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-600">
                  {step.description}
                </p>
              </article>
            );
          })}
        </div>

        {/* Main CTA */}
        <div className="mt-14 text-center">
          <Link
            to="/shop"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#123D2B] px-7 py-4 text-sm font-semibold !text-white transition-all duration-300 hover:bg-[#245B3E] hover:shadow-lg"
          >
            Start Shopping
            <ArrowRight size={19} />
          </Link>
        </div>

        {/* Custom Shopping Request */}
        <p className="mt-6 text-center text-sm text-gray-600">
          Looking for something specific?{" "}
          <Link
            to="/request"
            className="font-semibold text-[#245B3E] underline underline-offset-4 transition-colors hover:text-[#123D2B]"
          >
            Make a custom shopping request
          </Link>
          .
        </p>
      </div>
    </section>
  );
}

export default HowItWorks;
