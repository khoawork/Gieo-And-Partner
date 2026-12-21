"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Eye, EyeOff, Loader2, Lock } from "lucide-react";
import { GieoLogo } from "@/components/ui/GieoLogo";

export function LoginForm({ logoUrl }: { logoUrl: string }) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setShowPassword(false);
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Invalid credentials");
      }
      router.push("/admin");
      router.refresh();
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="gieo-hero-bg flex min-h-dvh items-center justify-center px-4 py-6">
      <div className="w-full max-w-md rounded-3xl border border-white/15 bg-[#1f283a] p-6 text-white shadow-2xl [color-scheme:dark] sm:p-10">
        <div className="flex flex-col items-center text-center">
          <GieoLogo
            src={logoUrl}
            variant="light"
            className={logoUrl ? "-mt-4 h-24 [&_img]:object-center" : "mb-5 h-10"}
          />
          <h1 className="font-display text-2xl font-bold">
            GIEO CMS Admin
          </h1>
          <p className="mt-1 text-sm text-slate-300">
            Sign in to manage content &amp; media
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-8 space-y-4">
          {error && (
            <div role="alert" className="rounded-lg bg-red-400/10 p-3 text-xs font-medium text-red-200">
              {error}
            </div>
          )}

          <div>
            <label htmlFor="email" className="block text-xs font-semibold text-slate-100">
              Email
            </label>
            <input
              id="email"
              type="email"
              autoComplete="username"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-white/20 bg-[#111a2c] px-3.5 py-3 text-sm focus:border-gieo-cyan focus:ring-2 focus:ring-gieo-cyan/20 focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-xs font-semibold text-slate-100">
              Password
            </label>
            <div className="relative mt-1.5">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-xl border border-white/20 bg-[#111a2c] py-3 pl-3.5 pr-12 text-sm focus:border-gieo-cyan focus:ring-2 focus:ring-gieo-cyan/20 focus:outline-none [&::-ms-reveal]:hidden"
              />
              <button
                type="button"
                aria-label={showPassword ? "Hide password" : "Show password"}
                aria-controls="password"
                onClick={() => setShowPassword((shown) => !shown)}
                className="absolute inset-y-0 right-0 grid w-12 cursor-pointer place-items-center rounded-xl text-slate-300 hover:text-white focus-visible:outline-2 focus-visible:outline-gieo-cyan"
              >
                {showPassword ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#1240FF] py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-600 disabled:opacity-60"
          >
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Lock className="h-4 w-4" />}
            Sign In
          </button>
        </form>

        <div className="mt-6 text-center">
          <Link href="/" className="text-xs font-medium text-slate-300 hover:text-white">
            ← Back to Website
          </Link>
        </div>
      </div>
    </div>
  );
}
