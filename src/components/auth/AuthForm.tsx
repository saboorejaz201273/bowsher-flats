"use client";

import { useState } from "react";
import Link from "next/link";
import { Eye, EyeOff, Mail, Lock, User } from "lucide-react";
import { SocialIcon } from "@/components/shared/SocialIcon";

export function AuthForm() {
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="mx-auto w-full max-w-md rounded-2xl border border-border bg-surface p-8">
      <div className="mb-6 flex rounded-full border border-border p-1">
        <button
          onClick={() => setMode("login")}
          className={`flex-1 rounded-full py-2 text-sm font-semibold transition-colors ${
            mode === "login" ? "bg-primary text-white" : "text-muted"
          }`}
        >
          Log In
        </button>
        <button
          onClick={() => setMode("signup")}
          className={`flex-1 rounded-full py-2 text-sm font-semibold transition-colors ${
            mode === "signup" ? "bg-primary text-white" : "text-muted"
          }`}
        >
          Sign Up
        </button>
      </div>

      <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
        {mode === "signup" && (
          <div className="relative">
            <User className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" size={16} />
            <input
              required
              placeholder="Full name"
              className="w-full rounded-lg border border-border bg-background py-2.5 pl-10 pr-3 text-sm outline-none focus:border-primary"
            />
          </div>
        )}

        <div className="relative">
          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" size={16} />
          <input
            required
            type="email"
            placeholder="Email address"
            className="w-full rounded-lg border border-border bg-background py-2.5 pl-10 pr-3 text-sm outline-none focus:border-primary"
          />
        </div>

        <div className="relative">
          <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" size={16} />
          <input
            required
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            className="w-full rounded-lg border border-border bg-background py-2.5 pl-10 pr-10 text-sm outline-none focus:border-primary"
          />
          <button
            type="button"
            onClick={() => setShowPassword((v) => !v)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted"
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        </div>

        {mode === "login" ? (
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 text-foreground">
              <input type="checkbox" className="h-4 w-4 rounded border-border accent-primary" />
              Remember me
            </label>
            <Link href="/forgot-password" className="font-semibold text-primary hover:underline">
              Forgot password?
            </Link>
          </div>
        ) : (
          <label className="flex items-start gap-2 text-xs text-muted">
            <input required type="checkbox" className="mt-0.5 h-4 w-4 rounded border-border accent-primary" />
            I agree to the Terms of Service and Privacy Policy.
          </label>
        )}

        <button
          type="submit"
          className="w-full rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-white hover:bg-primary-dark"
        >
          {mode === "login" ? "Log In" : "Create Account"}
        </button>
      </form>

      <div className="my-6 flex items-center gap-3 text-xs text-muted">
        <span className="h-px flex-1 bg-border" /> or continue with <span className="h-px flex-1 bg-border" />
      </div>

      <div className="flex gap-3">
        {(["facebook", "twitter", "linkedin"] as const).map((platform) => (
          <button
            key={platform}
            className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-border py-2.5 text-sm font-medium text-foreground hover:bg-surface-alt"
          >
            <SocialIcon platform={platform} size={16} />
          </button>
        ))}
      </div>
    </div>
  );
}
