import { Link } from "react-router";
import { motion } from "motion/react";
import {
  Heart,
  ShieldCheck,
  ShoppingBasket,
  Users,
  ArrowRight,
  ShoppingCart,
} from "lucide-react";

import ValueCard from "../../features/about/ValueCard";

const values = [
  {
    icon: Heart,
    title: "Customer First",
    description:
      "We put our customers at the heart of everything we do, making their shopping experience simple, convenient and enjoyable.",
  },
  {
    icon: ShieldCheck,
    title: "Trust and Reliability",
    description:
      "We believe in building lasting relationships through dependable service and clear communication with our customers.",
  },
  {
    icon: ShoppingBasket,
    title: "Quality and Convenience",
    description:
      "We aim to make everyday shopping easier by bringing groceries, food provisions and essential items together in one place.",
  },
  {
    icon: Users,
    title: "Personal Service",
    description:
      "Every customer matters. We strive to understand individual needs and provide helpful support throughout the shopping experience.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

function About() {
  return (
    <main className="overflow-hidden">
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#123D2B] py-20 lg:py-28">
        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/5"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-[#E8B85C]/10"
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="relative mx-auto max-w-7xl px-5 text-center lg:px-8"
        >
          <motion.span
            variants={fadeUp}
            className="text-sm font-bold uppercase tracking-widest text-[#E8B85C]"
          >
            About Felicity Food Ventures
          </motion.span>

          <motion.h1
            variants={fadeUp}
            className="mx-auto mt-5 max-w-4xl text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl"
          >
            Making everyday shopping simpler and more convenient.
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mx-auto mt-6 max-w-2xl text-base leading-8 text-white/80 sm:text-lg"
          >
            Your everyday destination for groceries, food provisions and
            essential items. We're here to make getting what you need easier.
          </motion.p>

          <motion.div variants={fadeUp}>
            <Link
              to="/shop"
              className="mt-9 inline-flex items-center gap-2 rounded-lg bg-[#E8B85C] px-7 py-4 text-sm font-bold text-[#123D2B] transition-all duration-300 hover:-translate-y-1 hover:bg-white"
            >
              Explore Our Shop
              <ArrowRight size={18} />
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* Our Story */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-5 lg:grid-cols-2 lg:px-8">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <motion.span
              variants={fadeUp}
              className="text-sm font-bold uppercase tracking-widest text-[#245B3E]"
            >
              Our Story
            </motion.span>

            <motion.h2
              variants={fadeUp}
              className="mt-4 text-3xl font-bold leading-tight text-[#123D2B] sm:text-4xl"
            >
              Everyday essentials, made easier to find.
            </motion.h2>

            <motion.div
              variants={fadeUp}
              className="mt-6 space-y-5 leading-8 text-gray-600"
            >
              <p>
                Shopping for groceries, food provisions and household essentials
                is part of everyday life. At Felicity Food Ventures, we believe
                finding the items you need should be a simple and convenient
                experience.
              </p>

              <p>
                Our online store brings a range of everyday products together in
                one place, giving customers an easier way to explore available
                items and place their orders.
              </p>

              <p>
                Whether you're shopping for your household or arranging
                essentials for someone else, we're committed to making the
                experience straightforward and personal.
              </p>
            </motion.div>

            <motion.div
              variants={fadeUp}
              className="mt-8 flex flex-col gap-4 sm:flex-row"
            >
              <Link
                to="/shop"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#123D2B] px-7 py-4 text-sm font-semibold !text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#245B3E]"
              >
                Start Shopping
                <ArrowRight size={18} />
              </Link>

              <Link
                to="/contact"
                className="inline-flex items-center justify-center rounded-lg border border-[#123D2B]/20 px-7 py-4 text-sm font-semibold text-[#123D2B] transition-all duration-300 hover:-translate-y-1 hover:bg-[#F5F2E9]"
              >
                Contact Us
              </Link>
            </motion.div>
          </motion.div>

          {/* Story Visual */}
          <motion.div
            initial={{ opacity: 0, x: 45 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.2 }}
            className="relative"
          >
            <div className="aspect-[4/3] overflow-hidden rounded-3xl bg-[#F5F2E9]">
              <motion.img
                whileHover={{ scale: 1.06 }}
                transition={{ duration: 0.6 }}
                src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=1000&auto=format&fit=crop&q=85"
                alt="Fresh groceries and vegetables"
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              className="absolute -bottom-6 -left-3 rounded-2xl bg-white p-5 shadow-xl sm:-left-6"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#123D2B]/10">
                  <Heart className="text-[#123D2B]" size={22} />
                </div>

                <div>
                  <p className="font-bold text-[#123D2B]">Shopping with care</p>
                  <p className="text-xs text-gray-500">
                    Your needs matter to us.
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Our Mission */}
      <section className="bg-[#F5F2E9] py-20 lg:py-24">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="mx-auto max-w-4xl px-5 text-center"
        >
          <motion.span
            variants={fadeUp}
            className="text-sm font-bold uppercase tracking-widest text-[#245B3E]"
          >
            Our Mission
          </motion.span>

          <motion.h2
            variants={fadeUp}
            className="mt-4 text-3xl font-bold leading-tight text-[#123D2B] sm:text-4xl"
          >
            Making everyday shopping more convenient for everyone.
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="mt-6 text-base leading-8 text-gray-600"
          >
            Our mission is to simplify how people access groceries, food
            provisions and everyday essentials by providing a convenient
            shopping experience backed by helpful and reliable customer service.
          </motion.p>
        </motion.div>
      </section>

      {/* Our Values */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="mx-auto mb-14 max-w-2xl text-center"
          >
            <motion.span
              variants={fadeUp}
              className="text-sm font-bold uppercase tracking-widest text-[#245B3E]"
            >
              What We Stand For
            </motion.span>

            <motion.h2
              variants={fadeUp}
              className="mt-4 text-3xl font-bold text-[#123D2B] sm:text-4xl"
            >
              The values behind our business
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="mt-5 leading-7 text-gray-600"
            >
              These are the principles that guide how we serve our customers and
              approach everyday shopping.
            </motion.p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4"
          >
            {values.map((value) => (
              <motion.div
                key={value.title}
                variants={fadeUp}
                whileHover={{ y: -8 }}
                transition={{ duration: 0.25 }}
              >
                <ValueCard {...value} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="bg-[#123D2B] py-20 lg:py-24">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="mx-auto max-w-3xl px-5 text-center"
        >
          <motion.div
            variants={fadeUp}
            className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#E8B85C]/15"
          >
            <ShoppingCart className="text-[#E8B85C]" size={30} />
          </motion.div>

          <motion.h2
            variants={fadeUp}
            className="mt-6 text-3xl font-bold text-white sm:text-4xl"
          >
            Your next shopping experience starts here.
          </motion.h2>

          <motion.p variants={fadeUp} className="mt-5 leading-7 text-white/80">
            Explore our store, discover everyday essentials and let us help make
            shopping a little easier.
          </motion.p>

          <motion.div variants={fadeUp}>
            <Link
              to="/shop"
              className="mt-8 inline-flex items-center gap-2 rounded-lg bg-[#E8B85C] px-7 py-4 text-sm font-bold !text-[#123D2B] transition-all duration-300 hover:-translate-y-1 hover:bg-white"
            >
              Shop Our Products
              <ArrowRight size={18} />
            </Link>
          </motion.div>

          <motion.p variants={fadeUp} className="mt-6 text-sm text-white/65">
            Can't find what you're looking for?{" "}
            <Link
              to="/request"
              className="font-semibold text-[#E8B85C] underline underline-offset-4 hover:text-white"
            >
              Make a custom request
            </Link>
            .
          </motion.p>
        </motion.div>
      </section>
    </main>
  );
}

export default About;
