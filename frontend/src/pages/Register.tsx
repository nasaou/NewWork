import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import { Lock, Mail, User, Briefcase, Check } from "lucide-react";
import { motion } from "framer-motion";

export const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("candidate");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await register(name, email, password, role);
      navigate("/dashboard");
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to register");
    } finally {
      setLoading(false);
    }
  };

  const getPasswordStrength = (pass: string) => {
    let strength = 0;
    if (pass.length > 5) strength += 1;
    if (pass.length > 8) strength += 1;
    if (/[A-Z]/.test(pass)) strength += 1;
    if (/[0-9]/.test(pass)) strength += 1;
    return strength;
  };

  const strength = getPasswordStrength(password);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      <div className="text-center">
        <h2 className="text-3xl font-bold text-neutral-900 tracking-tight">
          Create account
        </h2>
        <p className="text-neutral-500 mt-2">
          Candidates swipe, recruiters post. Pick one to start.
        </p>
      </div>

      {/* Social Login Removed */}

      <form onSubmit={handleSubmit} className="space-y-5">
        {error && (
          <div className="p-4 rounded-xl bg-red-50 border border-red-100 text-red-600 text-sm flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-red-500" />
            {error}
          </div>
        )}

        {/* Role Selection */}
        <div className="grid grid-cols-2 gap-4">
          <button
            type="button"
            onClick={() => setRole("candidate")}
            className={`relative p-4 rounded-xl border-2 text-left transition-all duration-200 ${
              role === "candidate"
                ? "border-brand-600 bg-brand-50/50 ring-1 ring-brand-600"
                : "border-neutral-100 hover:border-brand-200 hover:bg-neutral-50"
            }`}
          >
            <div
              className={`w-8 h-8 rounded-lg flex items-center justify-center mb-3 ${
                role === "candidate"
                  ? "bg-brand-100 text-brand-600"
                  : "bg-neutral-100 text-neutral-500"
              }`}
            >
              <User className="w-5 h-5" />
            </div>
            <div className="font-semibold text-neutral-900">Candidate</div>
            <div className="text-xs text-neutral-500 mt-1">
              I want to find a job
            </div>
            {role === "candidate" && (
              <div className="absolute top-3 right-3 text-brand-600">
                <Check className="w-4 h-4" />
              </div>
            )}
          </button>

          <button
            type="button"
            onClick={() => setRole("recruiter")}
            className={`relative p-4 rounded-xl border-2 text-left transition-all duration-200 ${
              role === "recruiter"
                ? "border-brand-600 bg-brand-50/50 ring-1 ring-brand-600"
                : "border-neutral-100 hover:border-brand-200 hover:bg-neutral-50"
            }`}
          >
            <div
              className={`w-8 h-8 rounded-lg flex items-center justify-center mb-3 ${
                role === "recruiter"
                  ? "bg-brand-100 text-brand-600"
                  : "bg-neutral-100 text-neutral-500"
              }`}
            >
              <Briefcase className="w-5 h-5" />
            </div>
            <div className="font-semibold text-neutral-900">Recruiter</div>
            <div className="text-xs text-neutral-500 mt-1">
              I want to hire talent
            </div>
            {role === "recruiter" && (
              <div className="absolute top-3 right-3 text-brand-600">
                <Check className="w-4 h-4" />
              </div>
            )}
          </button>
        </div>

        <div className="space-y-4">
          <Input
            label="Full Name"
            type="text"
            placeholder="John Doe"
            value={name}
            onChange={(e) => setName(e.target.value)}
            icon={<User className="w-4 h-4" />}
            required
          />

          <Input
            label="Email"
            type="email"
            placeholder="name@company.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            icon={<Mail className="w-4 h-4" />}
            required
          />

          <div>
            <Input
              label="Password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              icon={<Lock className="w-4 h-4" />}
              required
            />
            {/* Password Strength */}
            {password && (
              <div className="mt-2 flex gap-1">
                {[...Array(4)].map((_, i) => (
                  <div
                    key={i}
                    className={`h-1 flex-1 rounded-full transition-colors duration-300 ${
                      i < strength
                        ? strength > 2
                          ? "bg-green-500"
                          : strength > 1
                          ? "bg-yellow-500"
                          : "bg-red-500"
                        : "bg-neutral-200"
                    }`}
                  />
                ))}
              </div>
            )}
          </div>
        </div>

        <Button
          type="submit"
          className="w-full py-2.5 text-base"
          isLoading={loading}
        >
          Create Account
        </Button>

        <p className="text-center text-sm text-neutral-500">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-brand-600 font-bold hover:text-brand-700 hover:underline"
          >
            Sign in
          </Link>
        </p>
      </form>
    </motion.div>
  );
};
