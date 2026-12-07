import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Link, Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const { register, user, loading, authError } = useAuth();
  const [form, setForm] = useState({
    displayName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [verificationEmail, setVerificationEmail] = useState("");

  if (!loading && user) {
    return <Navigate to="/dashboard" replace />;
  }

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    if (form.password !== form.confirmPassword) {
      setError("Your passwords do not match.");
      return;
    }

    setSubmitting(true);
    try {
      const email = await register(form);
      setVerificationEmail(email);
    } catch (registrationError) {
      console.error("Registration Error Code:", registrationError.code);
      console.error("Registration Error Message:", registrationError.message);
      console.error("Full Registration Error:", registrationError);
      if (registrationError.code === "auth/email-already-in-use") {
        setError("This email already has an account. Please log in instead.");
      } else if (registrationError.code === "auth/invalid-email") {
        setError("Enter a valid email address.");
      } else if (registrationError.code === "auth/weak-password") {
        setError("Choose a stronger password with at least 6 characters.");
      } else if (registrationError.code === "auth/network-request-failed") {
        setError("You appear to be offline. Check your connection and try again.");
      } else {
        setError("We could not create your account. Please try again.");
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="section-space bg-sage/20">
      <div className="site-container grid max-w-5xl items-center gap-10 md:grid-cols-[0.85fr_1.15fr] md:gap-16">
        <div>
          <p className="eyebrow">Make room for you</p>
          <h1 className="section-heading mt-3">
            A little care, made personal.
          </h1>
          <p className="mt-4 leading-7 text-ink/65">
            Create an account to keep your Pluto bookings and details together.
          </p>
        </div>
        <form
          onSubmit={handleSubmit}
          className="rounded-3xl bg-white p-7 shadow-sm ring-1 ring-forest/5 sm:p-9"
        >
          <h2 className="font-display text-2xl text-forest">
            Create your account
          </h2>
          {verificationEmail ? (
            <div
              role="status"
              className="mt-6 rounded-2xl bg-sage/40 p-5 text-sm leading-7 text-forest"
            >
              <p className="font-semibold">
                Check your inbox to verify your email.
              </p>
              <p className="mt-2">
                We sent a verification link to {verificationEmail}. Open that
                link, then sign in to enter the member space.
              </p>
              <Link
                to="/login"
                className="mt-4 inline-flex items-center gap-2 font-semibold underline underline-offset-4"
              >
                Continue to log in <ArrowRight size={16} />
              </Link>
            </div>
          ) : (
            <>
              {(error || authError) && (
                <p
                  role="alert"
                  className="mt-5 rounded-xl bg-red-50 p-3 text-sm text-red-800"
                >
                  {error || authError}
                </p>
              )}
              <label className="field-label mt-6">
                Your name
                <input
                  className="form-input"
                  name="displayName"
                  autoComplete="name"
                  maxLength={100}
                  value={form.displayName}
                  onChange={handleChange}
                  required
                />
              </label>
              <label className="field-label mt-5">
                Email address
                <input
                  className="form-input"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </label>
              <label className="field-label mt-5">
                Password{" "}
                <span className="font-normal text-ink/50">
                  (at least 6 characters)
                </span>
                <input
                  className="form-input"
                  name="password"
                  type="password"
                  autoComplete="new-password"
                  minLength={6}
                  value={form.password}
                  onChange={handleChange}
                  required
                />
              </label>
              <label className="field-label mt-5">
                Confirm password
                <input
                  className="form-input"
                  name="confirmPassword"
                  type="password"
                  autoComplete="new-password"
                  minLength={6}
                  value={form.confirmPassword}
                  onChange={handleChange}
                  required
                />
              </label>
              <button
                type="submit"
                className="button button-dark mt-7 w-full justify-center"
                disabled={submitting}
              >
                {submitting ? "Creating account…" : "Create account"}{" "}
                <ArrowRight size={17} />
              </button>
              <p className="mt-6 text-center text-sm text-ink/60">
                Already have an account?{" "}
                <Link
                  to="/login"
                  className="font-semibold text-forest underline underline-offset-4"
                >
                  Sign in
                </Link>
              </p>
            </>
          )}
        </form>
      </div>
    </section>
  );
}
