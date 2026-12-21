import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router";
import { motion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  ShoppingBag,
  Truck,
  ShieldCheck,
  Heart,
  Sparkles,
  Leaf,
} from "lucide-react";

import { getShopProducts } from "../../features/shop/services/shopService";
import HowItWorks from "../../features/how-it-works/HowItWorks";
import Testimonials from "../../features/testimonials/Testimonials";
import ServiceAreas from "../../features/services/ServiceAreas";
import FAQs from "../../features/faqs/FAQs";

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.13,
    },
  },
};

const benefits = [
  {
    icon: ShoppingBag,
    number: "01",
    title: "Easy Shopping",
    description:
      "Discover everyday essentials in one convenient place and shop at your own pace.",
  },
  {
    icon: ShieldCheck,
    number: "02",
    title: "Care You Can Trust",
    description:
      "We value your trust and keep you informed throughout your shopping experience.",
  },
  {
    icon: Truck,
    number: "03",
    title: "Convenient Delivery",
    description:
      "Get your shopping arranged for delivery, subject to availability in your location.",
  },
];

function Home() {
  const [products, setProducts] = useState([]);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [productsError, setProductsError] = useState(false);

  useEffect(() => {
    async function loadProducts() {
      try {
        setProductsError(false);
        const fetchedProducts = await getShopProducts();
        setProducts(fetchedProducts);
      } catch (error) {
        console.error("Unable to load homepage products:", error);
        setProductsError(true);
      } finally {
        setLoadingProducts(false);
      }
    }

    loadProducts();
  }, []);

  const featuredProducts = useMemo(
    () => products.filter((product) => product.featured).slice(0, 4),
    [products],
  );

  return (
    <main className="overflow-hidden bg-[#FAF9F5]">
      {/* HERO */}
      <section className="relative bg-[#123D2B] text-white">
        <div className="absolute -left-40 top-20 h-96 w-96 rounded-full border border-white/10" />
        <div className="absolute -left-20 top-40 h-72 w-72 rounded-full border border-white/10" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:py-20 lg:grid-cols-2 lg:gap-8 lg:px-8 lg:py-24">
          {/* Hero Copy */}
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="visible"
            className="relative z-10"
          >
            <motion.div
              variants={fadeUp}
              className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#E8B85C]"
            >
              <Sparkles size={14} />
              Everyday goodness, delivered
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="max-w-2xl text-5xl font-semibold leading-[1.08] tracking-tight sm:text-6xl lg:text-[4.5rem]"
            >
              Fresh choices.
              <span className="block font-serif font-normal italic text-[#E8B85C]">
                Better living.
              </span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mt-7 max-w-lg text-base leading-8 text-white/75 sm:text-lg"
            >
              From everyday groceries to household essentials, discover a
              simpler and more enjoyable way to shop with Felicity Food
              Ventures.
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="mt-9 flex flex-col gap-4 sm:flex-row"
            >
              <Link
                to="/shop"
                className="group inline-flex items-center justify-center gap-3 rounded-full bg-[#E8B85C] px-8 py-4 text-sm font-bold text-[#123D2B] transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-xl"
              >
                Explore Our Shop
                <ArrowRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>

              <Link
                to="/about"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-8 py-4 text-sm font-semibold text-white transition-all duration-300 hover:border-white hover:bg-white/10"
              >
                Discover Our Story
                <ArrowUpRight size={17} />
              </Link>
            </motion.div>

            <motion.div
              variants={fadeUp}
              className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-white/15 pt-7"
            >
              <div>
                <p className="text-2xl font-semibold text-[#E8B85C]">Easy</p>
                <p className="mt-1 text-xs text-white/60">
                  Shopping experience
                </p>
              </div>

              <div className="h-10 w-px bg-white/20" />

              <div>
                <p className="text-2xl font-semibold text-[#E8B85C]">
                  Everyday
                </p>
                <p className="mt-1 text-xs text-white/60">Essential products</p>
              </div>

              <div className="h-10 w-px bg-white/20" />

              <div>
                <p className="text-2xl font-semibold text-[#E8B85C]">
                  Personal
                </p>
                <p className="mt-1 text-xs text-white/60">Customer care</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Hero Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: 35 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-xl lg:ml-auto"
          >
            <div className="absolute -right-5 -top-5 h-full w-full rounded-[2rem] border border-[#E8B85C]/40 sm:-right-7 sm:-top-7" />

            <div className="relative h-[390px] overflow-hidden rounded-[2rem] sm:h-[490px]">
              <motion.img
                src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=1200&auto=format&fit=crop&q=90"
                alt="Fresh colourful groceries and vegetables"
                className="h-full w-full object-cover"
                initial={{ scale: 1.15 }}
                animate={{ scale: 1 }}
                transition={{ duration: 1.8, ease: "easeOut" }}
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#123D2B]/65 via-transparent to-transparent" />

              <div className="absolute bottom-7 left-7 right-7">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E8B85C]">
                  The everyday collection
                </p>
                <p className="mt-2 max-w-xs text-2xl font-semibold leading-tight text-white sm:text-3xl">
                  Good things for your everyday life.
                </p>
              </div>
            </div>

            {/* Floating Badge */}
            <motion.div
              animate={{ y: [0, -12, 0], rotate: [0, 2, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-6 -left-3 flex items-center gap-3 rounded-2xl bg-[#F5F2E9] p-4 text-[#123D2B] shadow-2xl sm:-left-8 sm:p-5"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#245B3E] text-[#E8B85C]">
                <Leaf size={23} />
              </div>
              <div>
                <p className="font-bold">Shop with ease</p>
                <p className="mt-1 text-xs text-gray-500">
                  Your essentials, one place.
                </p>
              </div>
            </motion.div>

            <div className="absolute -right-3 top-10 flex h-16 w-16 items-center justify-center rounded-full bg-[#E8B85C] text-[#123D2B] shadow-xl sm:-right-6 sm:h-20 sm:w-20">
              <div className="text-center">
                <Sparkles className="mx-auto" size={20} />
                <span className="mt-1 block text-[9px] font-bold uppercase tracking-wider">
                  Fresh
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* BRAND STRIP */}
      <section className="overflow-hidden border-b border-[#123D2B]/10 bg-[#E8B85C] py-5">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="flex w-max items-center gap-10 whitespace-nowrap"
        >
          {[...Array(2)].map((_, index) => (
            <div key={index} className="flex items-center gap-10">
              {[
                "GROCERIES",
                "FOOD PROVISIONS",
                "EVERYDAY ESSENTIALS",
                "CONVENIENT SHOPPING",
                "QUALITY SERVICE",
              ].map((item) => (
                <div key={item} className="flex items-center gap-10">
                  <span className="text-xs font-extrabold tracking-[0.2em] text-[#123D2B] sm:text-sm">
                    {item}
                  </span>
                  <span className="text-lg text-[#123D2B]/50">✳</span>
                </div>
              ))}
            </div>
          ))}
        </motion.div>
      </section>

      {/* INTRODUCTION */}
      <section className="bg-[#FAF9F5] py-24 lg:py-32">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-2 lg:items-end lg:px-8"
        >
          <motion.div variants={fadeUp}>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#245B3E]">
              Welcome to Felicity
            </span>

            <h2 className="mt-5 max-w-xl text-4xl font-semibold leading-tight tracking-tight text-[#123D2B] sm:text-5xl lg:text-6xl">
              A little more ease in your{" "}
              <span className="font-serif font-normal italic text-[#A77B31]">
                everyday.
              </span>
            </h2>
          </motion.div>

          <motion.div variants={fadeUp}>
            <p className="max-w-xl text-base leading-8 text-gray-600">
              Life is busy enough. Finding the groceries and essentials you need
              shouldn't be another challenge. We're bringing everyday shopping
              together in one convenient place, with customer care at the heart
              of the experience.
            </p>

            <Link
              to="/about"
              className="group mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#245B3E]"
            >
              More about us
              <ArrowRight
                size={17}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="bg-[#F0EEE5] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end"
          >
            <motion.div variants={fadeUp}>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#245B3E]">
                Handpicked for you
              </span>
              <h2 className="mt-4 text-3xl font-semibold text-[#123D2B] sm:text-5xl">
                Everyday favourites.
              </h2>
              <p className="mt-4 max-w-lg leading-7 text-gray-600">
                Explore some of the products available in our store.
              </p>
            </motion.div>

            <motion.div variants={fadeUp}>
              <Link
                to="/shop"
                className="group inline-flex items-center gap-2 rounded-full border border-[#123D2B]/25 px-6 py-3 text-sm font-semibold text-[#123D2B] transition-all hover:bg-[#123D2B] hover:text-white"
              >
                View all products
                <ArrowUpRight size={17} />
              </Link>
            </motion.div>
          </motion.div>

          {loadingProducts ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {[1, 2, 3, 4].map((item) => (
                <div
                  key={item}
                  className="h-96 animate-pulse rounded-2xl bg-white/70"
                />
              ))}
            </div>
          ) : productsError ? (
            <div className="rounded-2xl bg-white p-10 text-center text-gray-500">
              Featured products are temporarily unavailable. Please visit our
              shop.
              <Link
                to="/shop"
                className="mt-3 block font-semibold text-[#245B3E]"
              >
                Visit the shop
              </Link>
            </div>
          ) : featuredProducts.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {featuredProducts.map((product, index) => {
                const variation = product.displayVariation;

                return (
                  <motion.article
                    key={product.id}
                    initial={{ opacity: 0, y: 35 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.6,
                      delay: index * 0.12,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    whileHover={{ y: -8 }}
                    className="group overflow-hidden rounded-2xl bg-white shadow-sm transition-shadow duration-300 hover:shadow-xl"
                  >
                    <Link to={`/product/${product.id}`} className="block">
                      <div className="relative h-64 overflow-hidden bg-[#E9E6DC]">
                        <motion.img
                          src={variation?.image || ""}
                          alt={product.name}
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />

                        <span className="absolute left-4 top-4 rounded-full bg-[#123D2B] px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-white">
                          {product.category}
                        </span>

                        <div className="absolute bottom-4 right-4 flex h-11 w-11 items-center justify-center rounded-full bg-[#E8B85C] text-[#123D2B] transition-all duration-300 group-hover:rotate-45 group-hover:bg-white">
                          <ArrowUpRight size={20} />
                        </div>
                      </div>

                      <div className="p-5">
                        <h3 className="text-lg font-bold text-[#123D2B] transition-colors group-hover:text-[#A77B31]">
                          {product.name}
                        </h3>

                        <p className="mt-2 line-clamp-2 min-h-10 text-sm leading-6 text-gray-500">
                          {product.description}
                        </p>

                        <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-4">
                          <div>
                            <p className="text-lg font-bold text-[#123D2B]">
                              ₦
                              {Number(variation?.price || 0).toLocaleString(
                                "en-NG",
                              )}
                            </p>
                            <p className="text-xs text-gray-400">
                              {variation?.size || variation?.name || ""}
                            </p>
                          </div>

                          <span className="text-xs font-semibold text-[#245B3E]">
                            Explore product
                          </span>
                        </div>
                      </div>
                    </Link>
                  </motion.article>
                );
              })}
            </div>
          ) : (
            <div className="rounded-2xl bg-white p-10 text-center text-gray-500">
              Our featured products will appear here soon.
              <Link
                to="/shop"
                className="mt-3 block font-semibold text-[#245B3E]"
              >
                Visit the shop
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="bg-[#FAF9F5] py-24 lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 lg:grid-cols-2 lg:items-center lg:px-8">
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="mt-12 overflow-hidden rounded-t-full rounded-b-2xl">
                <img
                  src="https://images.unsplash.com/photo-1540420773420-3366772f4999?w=700&auto=format&fit=crop&q=85"
                  alt="Fresh vegetables"
                  loading="lazy"
                  className="h-72 w-full object-cover transition-transform duration-700 hover:scale-110 sm:h-96"
                />
              </div>

              <div className="overflow-hidden rounded-2xl rounded-t-full">
                <img
                  src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=700&auto=format&fit=crop&q=85"
                  alt="Fresh food ingredients"
                  loading="lazy"
                  className="h-72 w-full object-cover transition-transform duration-700 hover:scale-110 sm:h-96"
                />
              </div>
            </div>

            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-2xl bg-[#123D2B] px-6 py-4 text-center shadow-xl sm:bottom-8">
              <Heart className="mx-auto text-[#E8B85C]" size={23} />
              <p className="mt-2 whitespace-nowrap text-sm font-bold text-white">
                Made for everyday living
              </p>
            </div>
          </motion.div>

          <div>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
            >
              <motion.span
                variants={fadeUp}
                className="text-xs font-bold uppercase tracking-[0.2em] text-[#245B3E]"
              >
                The Felicity difference
              </motion.span>

              <motion.h2
                variants={fadeUp}
                className="mt-5 text-4xl font-semibold leading-tight text-[#123D2B] sm:text-5xl"
              >
                More than a store. A better way to shop.
              </motion.h2>

              <motion.p
                variants={fadeUp}
                className="mt-5 leading-8 text-gray-600"
              >
                We believe good service is about more than products. It's about
                making every step of the shopping experience feel easier,
                clearer and more convenient.
              </motion.p>

              <div className="mt-10 space-y-7">
                {benefits.map((benefit) => {
                  const Icon = benefit.icon;

                  return (
                    <motion.div
                      key={benefit.number}
                      variants={fadeUp}
                      className="group flex gap-5"
                    >
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#E8B85C]/25 text-[#123D2B] transition-all duration-300 group-hover:rotate-6 group-hover:bg-[#E8B85C]">
                        <Icon size={24} />
                      </div>

                      <div>
                        <h3 className="font-bold text-[#123D2B]">
                          {benefit.title}
                        </h3>
                        <p className="mt-2 text-sm leading-7 text-gray-600">
                          {benefit.description}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <HowItWorks />

      {/* TESTIMONIALS */}
      <Testimonials />

      {/* SERVICE AREAS */}
      <ServiceAreas />

      {/* FAQS */}
      <FAQs />

      {/* FINAL CTA */}
      <section className="relative overflow-hidden bg-[#123D2B] py-24 lg:py-32">
        <div className="absolute -right-20 -top-32 h-96 w-96 rounded-full border border-white/10" />
        <div className="absolute -right-5 -top-16 h-64 w-64 rounded-full border border-white/10" />

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative mx-auto max-w-4xl px-5 text-center"
        >
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#E8B85C] text-[#123D2B]">
            <ShoppingBag size={28} />
          </div>

          <p className="mt-7 text-xs font-bold uppercase tracking-[0.25em] text-[#E8B85C]">
            Your shopping starts here
          </p>

          <h2 className="mt-5 text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
            Make everyday shopping feel a little more special.
          </h2>

          <p className="mx-auto mt-6 max-w-xl leading-8 text-white/70">
            Explore our store and find the essentials that make your everyday
            life easier.
          </p>

          <Link
            to="/shop"
            className="group mt-9 inline-flex items-center gap-3 rounded-full bg-[#E8B85C] px-9 py-4 text-sm font-bold text-[#123D2B] transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-2xl"
          >
            Shop Felicity
            <ArrowRight
              size={18}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>

          <p className="mt-6 text-xs text-white/50">
            Felicity Food Ventures — A product of ASFelicity Ventures Limited.
          </p>
        </motion.div>
      </section>
    </main>
  );
}

export default Home;
