"use client";

import type React from "react";
import { useState } from "react";
import Image from "next/image";
import { CheckCircle2, ShieldCheck, Sparkles, TrendingUp } from "lucide-react";

export default function LoginSection() {
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [role, setRole] = useState<"employee" | "employer">("employee");
  const [submittedMsg, setSubmittedMsg] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === "signup" && password !== confirmPassword) {
      setSubmittedMsg("Passwords do not match. Please try again.");
      return;
    }
    setSubmittedMsg(
      mode === "signin"
        ? "Thank you! You have signed in to SkillKwiz."
        : "Thank you for signing up! Your SkillKwiz account request has been received."
    );
  };

  return (
    <section className="py-16 bg-[#000c2a]">
      <div className="max-w-5xl mx-auto px-6">
        <div className="bg-white rounded-2xl overflow-hidden shadow-2xl flex flex-col md:flex-row">
          {/* Left side — Bright, light-toned brand visual panel */}
          <div className="w-full md:w-1/2 p-8 md:p-10 bg-gradient-to-br from-[#f2f8ff] via-[#e8f3ff] to-[#fdfaf2] relative flex flex-col justify-between overflow-hidden">
            {/* Soft decorative shapes */}
            <div className="absolute -top-12 -right-12 w-40 h-40 rounded-full bg-[#c3dfff]/50 blur-xl pointer-events-none" />
            <div className="absolute -bottom-10 -left-10 w-44 h-44 rounded-full bg-[#f6c648]/25 blur-xl pointer-events-none" />

            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-white rounded-xl p-2 shadow-sm">
                  <Image
                    src="/images/logo.png"
                    alt="SkillKwiz"
                    width={40}
                    height={40}
                    className="w-8 h-8 object-contain"
                  />
                </div>
                <div>
                  <p className="text-xl font-extrabold text-[#00418d] leading-tight">
                    Skill<span className="text-[#f73e5d]">Kwiz</span>
                  </p>
                  <p className="text-xs text-gray-600">How much do you know?</p>
                </div>
              </div>

              <h3 className="text-2xl md:text-3xl font-bold text-[#00418d] mb-3 leading-snug">
                Verified Talent,
                <br />
                Brighter Hiring Decisions
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed mb-6">
                Access proctored assessments, instant skill reports, and
                data-driven insights designed for modern teams and ambitious
                professionals.
              </p>
            </div>

            {/* Light illustration cards */}
            <div className="relative z-10 space-y-3">
              <div className="bg-white/90 backdrop-blur rounded-xl p-3.5 shadow-sm border border-blue-100 flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#e6f1ff] flex items-center justify-center text-[#00418d]">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#00418d]">
                    Secure Proctored Centers
                  </p>
                  <p className="text-xs text-gray-500">
                    Biometric & multi-layer verification
                  </p>
                </div>
              </div>

              <div className="bg-white/90 backdrop-blur rounded-xl p-3.5 shadow-sm border border-blue-100 flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#fff7e0] flex items-center justify-center text-[#d49600]">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#00418d]">
                    Instant Verified Reports
                  </p>
                  <p className="text-xs text-gray-500">
                    Quantified percentile scores in real time
                  </p>
                </div>
              </div>

              <div className="bg-white/90 backdrop-blur rounded-xl p-3.5 shadow-sm border border-blue-100 flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#ffeef2] flex items-center justify-center text-[#f73e5d]">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#00418d]">
                    Faster Recruitment
                  </p>
                  <p className="text-xs text-gray-500">
                    Eliminate lengthy technical screening rounds
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right side — Sign In / Sign Up Form */}
          <div className="w-full md:w-1/2 bg-[#00418d] p-8 md:p-10 flex items-center">
            <div className="w-full">
              {/* Toggle Tabs */}
              <div className="flex bg-[#002f66] rounded-lg p-1 mb-6">
                <button
                  type="button"
                  onClick={() => {
                    setMode("signin");
                    setSubmittedMsg(null);
                  }}
                  className={`flex-1 py-2 text-sm font-semibold rounded-md transition-all ${
                    mode === "signin"
                      ? "bg-[#f73e5d] text-white shadow"
                      : "text-blue-100 hover:text-white"
                  }`}
                >
                  Sign In
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMode("signup");
                    setSubmittedMsg(null);
                  }}
                  className={`flex-1 py-2 text-sm font-semibold rounded-md transition-all ${
                    mode === "signup"
                      ? "bg-[#f73e5d] text-white shadow"
                      : "text-blue-100 hover:text-white"
                  }`}
                >
                  Sign Up
                </button>
              </div>

              <h2 className="text-xl font-bold text-white mb-5">
                {mode === "signin"
                  ? "Sign in to SkillKwiz"
                  : "Create your SkillKwiz account"}
              </h2>

              {submittedMsg && (
                <div className="mb-4 p-3 rounded-md bg-white/15 border border-white/30 text-white text-sm flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-[#f6c648] shrink-0 mt-0.5" />
                  <span>{submittedMsg}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                {mode === "signup" && (
                  <>
                    <div>
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Full Name"
                        required
                        className="w-full bg-gray-100 text-gray-800 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-[#f6c648]"
                      />
                    </div>
                    <div className="flex gap-3">
                      <button
                        type="button"
                        onClick={() => setRole("employee")}
                        className={`flex-1 py-2 rounded-md text-xs font-semibold border transition-all ${
                          role === "employee"
                            ? "bg-white text-[#00418d] border-white"
                            : "bg-transparent text-blue-100 border-blue-300/60"
                        }`}
                      >
                        Candidate / Employee
                      </button>
                      <button
                        type="button"
                        onClick={() => setRole("employer")}
                        className={`flex-1 py-2 rounded-md text-xs font-semibold border transition-all ${
                          role === "employer"
                            ? "bg-white text-[#00418d] border-white"
                            : "bg-transparent text-blue-100 border-blue-300/60"
                        }`}
                      >
                        Employer / Recruiter
                      </button>
                    </div>
                  </>
                )}

                <div>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email"
                    required
                    className="w-full bg-gray-100 text-gray-800 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-[#f6c648]"
                  />
                </div>

                <div>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Password"
                    required
                    className="w-full bg-gray-100 text-gray-800 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-[#f6c648]"
                  />
                </div>

                {mode === "signup" && (
                  <div>
                    <input
                      type="password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Confirm Password"
                      required
                      className="w-full bg-gray-100 text-gray-800 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-[#f6c648]"
                    />
                  </div>
                )}

                {mode === "signin" && (
                  <div className="flex items-center justify-between text-sm">
                    <label className="flex items-center text-white">
                      <input type="checkbox" className="h-4 w-4 mr-2" />
                      Remember me
                    </label>
                    <a href="/services" className="text-blue-200 hover:underline">
                      Forgot Password?
                    </a>
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full bg-[#f73e5d] text-white p-3 rounded-md font-semibold hover:bg-opacity-90 transition-all shadow-md"
                >
                  {mode === "signin" ? "Sign In" : "Create Account"}
                </button>

                <div className="text-center text-white text-sm pt-1">
                  {mode === "signin" ? (
                    <p>
                      Don&apos;t have an account?{" "}
                      <button
                        type="button"
                        onClick={() => {
                          setMode("signup");
                          setSubmittedMsg(null);
                        }}
                        className="text-[#f6c648] font-semibold hover:underline"
                      >
                        Sign Up
                      </button>
                    </p>
                  ) : (
                    <p>
                      Already have an account?{" "}
                      <button
                        type="button"
                        onClick={() => {
                          setMode("signin");
                          setSubmittedMsg(null);
                        }}
                        className="text-[#f6c648] font-semibold hover:underline"
                      >
                        Sign In
                      </button>
                    </p>
                  )}
                </div>

                <div className="text-center text-white pt-1">
                  <p className="mb-2 text-xs text-blue-100">
                    — Or Continue with —
                  </p>
                  <div className="flex justify-center space-x-4">
                    <button
                      type="button"
                      className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow hover:scale-105 transition-transform"
                      aria-label="Continue with Google"
                    >
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z"
                          fill="white"
                        />
                        <path
                          d="M17.2 10.8H12.8V7.2H11.2V10.8H6.8V12.4H11.2V16H12.8V12.4H17.2V10.8Z"
                          fill="#DB4437"
                        />
                      </svg>
                    </button>
                    <button
                      type="button"
                      className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow hover:scale-105 transition-transform"
                      aria-label="Continue with Apple"
                    >
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M17.0532 12.5282C17.0699 14.0268 17.6762 15.4512 18.7212 16.4962C18.7678 16.5428 18.7911 16.6077 18.7857 16.6733C18.5987 17.6267 18.2697 18.5467 17.8122 19.3992C17.4222 20.1372 16.5372 21.0792 15.6392 21.0852C14.8042 21.0912 14.5022 20.6142 13.5372 20.6142C12.5722 20.6142 12.2342 21.0672 11.4522 21.0912C10.6042 21.1152 9.63221 20.0702 9.23421 19.3362C8.0022 17.3882 7.0252 13.7852 8.3042 11.3582C8.9342 10.1522 10.1042 9.3882 11.3642 9.3642C12.1762 9.3402 12.9342 9.8702 13.4582 9.8702C13.9822 9.8702 14.9232 9.2342 15.9192 9.3402C16.7372 9.3882 17.4702 9.7782 17.9822 10.4022C17.9941 10.4156 18.0026 10.4319 18.0069 10.4496C18.0112 10.4673 18.0111 10.4857 18.0067 10.5033C17.7647 11.1953 17.0622 12.0073 17.0532 12.5282Z"
                          fill="black"
                        />
                        <path
                          d="M15.0002 8.0002C15.0002 7.0722 14.6372 6.1802 14.0002 5.5372C13.3692 4.9002 12.4862 4.5312 11.5702 4.5002C11.5522 4.5002 11.5342 4.5092 11.5222 4.5212C11.5102 4.5332 11.5042 4.5512 11.5042 4.5692V4.5692C11.5042 5.4872 11.8672 6.3792 12.5042 7.0222C13.1352 7.6592 14.0182 8.0282 14.9342 8.0592C14.9522 8.0592 14.9702 8.0502 14.9822 8.0382C14.9942 8.0262 15.0002 8.0082 15.0002 7.9902V8.0002Z"
                          fill="black"
                        />
                      </svg>
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
