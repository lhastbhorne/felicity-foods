import { useState } from "react";
import { signInWithEmailAndPassword, signOut } from "firebase/auth";
import { Link, useLocation, useNavigate } from "react-router";
import { Eye, EyeOff, LockKeyhole, ShieldCheck } from "lucide-react";
import { auth } from "../../services/firebase/firebase";

export default function AdminLogin() {
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const credential = await signInWithEmailAndPassword(
        auth,
        email.trim(),
        password,
      );

      const tokenResult = await credential.user.getIdTokenResult(true);

      if (tokenResult.claims.admin !== true) {
        await signOut(auth);
        throw new Error("This account is not authorised for admin access.");
      }

      navigate(location.state?.from?.pathname || "/admin", {
        replace: true,
      });
    } catch (err) {
      console.error("Admin login failed:", err);

      setError(
        err.message === "This account is not authorised for admin access."
          ? err.message
          : "Unable to sign in. Check your email and password.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F5F2E9] px-4 py-12">
      <div className="w-full max-w-md rounded-3xl border border-[#123D2B]/10 bg-white p-8 shadow-xl sm:p-10">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#123D2B] text-[#E8B85C]">
            <ShieldCheck size={32} />
          </div>

          <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-[#245B3E]">
            Felicity Food Ventures
          </p>

          <h1 className="text-3xl font-bold text-[#123D2B]">Admin Portal</h1>

          <p className="mt-2 text-sm text-gray-500">
            Sign in to manage your business.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Email address
            </label>

            <input
              type="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="admin@example.com"
              autoComplete="username"
              className="w-full rounded-xl border border-gray-200 px-4 py-3 text-gray-900 outline-none transition focus:border-[#245B3E] focus:ring-2 focus:ring-[#245B3E]/10"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Password
            </label>

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Enter your password"
                autoComplete="current-password"
                className="w-full rounded-xl border border-gray-200 px-4 py-3 pr-12 text-gray-900 outline-none transition focus:border-[#245B3E] focus:ring-2 focus:ring-[#245B3E]/10"
              />

              <button
                type="button"
                onClick={() => setShowPassword((current) => !current)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
              </button>
            </div>
          </div>

          {error && (
            <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#123D2B] px-5 py-3.5 font-semibold text-white transition hover:bg-[#245B3E] disabled:cursor-not-allowed disabled:opacity-60"
          >
            <LockKeyhole size={18} />
            {loading ? "Signing in..." : "Sign in to dashboard"}
          </button>
        </form>

        <p className="mt-8 text-center text-xs text-gray-500">
          Authorised personnel only.
        </p>

        <div className="mt-5 text-center">
          <Link
            to="/"
            className="text-sm font-medium text-[#245B3E] hover:underline"
          >
            Return to website
          </Link>
        </div>
      </div>
    </main>
  );
}
