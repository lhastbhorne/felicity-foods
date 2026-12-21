import { motion } from "motion/react";
import { AlertCircle, RefreshCw, Home } from "lucide-react";
import { Link } from "react-router";

function ErrorState({
  title = "Something went wrong",
  message = "We couldn't complete your request. Please try again.",
  onRetry,
}) {
  return (
    <div
      className="flex min-h-[300px] items-center justify-center px-5 py-12"
      role="alert"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mx-auto max-w-md text-center"
      >
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-red-50">
          <AlertCircle size={38} className="text-red-600" />
        </div>

        <h2 className="mt-6 text-2xl font-bold text-[#123D2B]">{title}</h2>

        <p className="mt-3 text-sm leading-7 text-gray-600">{message}</p>

        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          {onRetry && (
            <button
              type="button"
              onClick={onRetry}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#123D2B] px-6 py-3.5 text-sm font-bold !text-white transition hover:bg-[#245B3E]"
            >
              <RefreshCw size={17} />
              Try Again
            </button>
          )}

          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#123D2B]/20 px-6 py-3.5 text-sm font-bold text-[#123D2B] transition hover:bg-[#EAEFE9]"
          >
            <Home size={17} />
            Back Home
          </Link>
        </div>
      </motion.div>
    </div>
  );
}

export default ErrorState;
