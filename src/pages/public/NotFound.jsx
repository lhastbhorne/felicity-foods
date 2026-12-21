import { Link } from "react-router";
import { motion } from "motion/react";
import { ArrowLeft, ArrowRight, Home, Search, ShoppingBag } from "lucide-react";

function NotFound() {
  return (
    <main className="flex min-h-[75vh] items-center justify-center bg-[#FAF9F5] px-5 py-16">
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mx-auto max-w-xl text-center"
      >
        <div className="relative mx-auto flex h-32 w-32 items-center justify-center rounded-full bg-[#123D2B]/10">
          <ShoppingBag size={55} className="text-[#123D2B]" />

          <span className="absolute -right-2 -top-2 flex h-12 w-12 items-center justify-center rounded-full bg-[#E8B85C] text-lg font-bold text-[#123D2B]">
            ?
          </span>
        </div>

        <p className="mt-8 text-sm font-bold uppercase tracking-[0.2em] text-[#A77B31]">
          Page not found
        </p>

        <h1 className="mt-3 text-7xl font-extrabold tracking-tight text-[#123D2B] sm:text-8xl">
          404
        </h1>

        <h2 className="mt-4 text-2xl font-bold text-[#123D2B] sm:text-3xl">
          Oops! Nothing here.
        </h2>

        <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-gray-600">
          It looks like the page you're trying to visit doesn't exist, may have
          been moved, or the link might be incorrect.
        </p>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#123D2B] px-7 py-4 text-sm font-bold !text-white shadow-md transition hover:bg-[#245B3E]"
          >
            <Home size={18} />
            Back to Home
          </Link>

          <Link
            to="/shop"
            className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#123D2B] px-7 py-4 text-sm font-bold text-[#123D2B] transition hover:bg-[#EAEFE9]"
          >
            <Search size={18} />
            Explore Products
            <ArrowRight size={17} />
          </Link>
        </div>

        <p className="mt-10 text-xs text-gray-400">Felicity Food Ventures</p>
      </motion.div>
    </main>
  );
}

export default NotFound;
