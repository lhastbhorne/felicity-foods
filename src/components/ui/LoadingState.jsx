import { motion } from "motion/react";
import { ShoppingBasket } from "lucide-react";

function LoadingState({
  message = "Getting everything ready for you...",
  fullPage = false,
}) {
  return (
    <div
      className={`flex flex-col items-center justify-center px-5 ${
        fullPage ? "min-h-[70vh]" : "min-h-[280px]"
      }`}
      role="status"
      aria-live="polite"
    >
      <div className="relative flex h-20 w-20 items-center justify-center rounded-full bg-[#123D2B]/10">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          <ShoppingBasket size={34} className="text-[#123D2B]" />
        </motion.div>

        <motion.span
          animate={{ scale: [1, 1.3, 1], opacity: [0.5, 1, 0.5] }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
          }}
          className="absolute -right-1 -top-1 h-4 w-4 rounded-full bg-[#E8B85C]"
        />
      </div>

      <p className="mt-6 text-sm font-semibold text-[#123D2B]">{message}</p>

      <div className="mt-4 h-1.5 w-36 overflow-hidden rounded-full bg-[#123D2B]/10">
        <motion.div
          animate={{ x: ["-100%", "200%"] }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="h-full w-1/2 rounded-full bg-[#245B3E]"
        />
      </div>
    </div>
  );
}

export default LoadingState;
