import React, { useState } from "react";
import { ShieldCheck, Mail, Lock, User, RefreshCw, KeyRound, CheckCircle2 } from "lucide-react";

interface AuthProps {
  onSuccess: (email: string) => void;
}

type AuthMode = "login" | "signup" | "forgot" | "otp";

export default function Auth({ onSuccess }: AuthProps) {
  const [mode, setMode] = useState<AuthMode>("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [otpCode, setOtpCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");

    setTimeout(() => {
      setLoading(false);
      if (mode === "login") {
        if (!email || !password) {
          setErrorMsg("Please fill in all fields.");
          return;
        }
        onSuccess(email);
      } else if (mode === "signup") {
        if (!fullName || !email || !password) {
          setErrorMsg("Please complete all registration fields.");
          return;
        }
        // Redirect to OTP step for higher security
        setSuccessMsg("Account pre-created! A 6-digit OTP code has been sent to your email.");
        setMode("otp");
      } else if (mode === "otp") {
        if (otpCode.length < 6) {
          setErrorMsg("Please enter a valid 6-digit OTP code.");
          return;
        }
        onSuccess(email);
      } else if (mode === "forgot") {
        if (!email) {
          setErrorMsg("Please enter your registered email address.");
          return;
        }
        setSuccessMsg("Password recovery link sent successfully! Check your inbox.");
        setTimeout(() => {
          setSuccessMsg("");
          setMode("login");
        }, 3000);
      }
    }, 1200);
  };

  const handleSocialLogin = (platform: string) => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onSuccess(`social_user_${platform.toLowerCase()}@aura.fit`);
    }, 1000);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 relative overflow-hidden" style={{ background: "radial-gradient(circle at 0% 0%, #1e293b 0%, #0f172a 100%)" }}>
      {/* Background Mesh Orbs */}
      <div className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-blue-600/15 blur-[100px]"></div>
      <div className="pointer-events-none absolute top-1/2 -right-24 w-80 h-80 rounded-full bg-emerald-500/10 blur-[80px]"></div>
      <div className="pointer-events-none absolute bottom-0 left-1/4 w-64 h-64 rounded-full bg-rose-500/10 blur-[80px]"></div>

      <div className="w-full max-w-md glass-card p-6 sm:p-8 flex flex-col transition-all relative z-10">
        
        {/* Brand Header */}
        <div className="flex flex-col items-center text-center mb-8">
          <div className="w-12 h-12 rounded-2xl bg-emerald-400/10 flex items-center justify-center text-emerald-400 mb-3 border border-emerald-400/20">
            <ShieldCheck className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight">
            {mode === "login" && "Welcome Back"}
            {mode === "signup" && "Create Your Account"}
            {mode === "forgot" && "Reset Password"}
            {mode === "otp" && "Secure Verification"}
          </h2>
          <p className="text-sm text-slate-300 mt-1.5">
            {mode === "login" && "Access your personalized fitness profile"}
            {mode === "signup" && "Begin your custom physical transformation"}
            {mode === "forgot" && "We'll send recovery credentials to your inbox"}
            {mode === "otp" && "Enter the verification code sent to your email"}
          </p>
        </div>

        {/* Messaging Box */}
        {successMsg && (
          <div className="mb-6 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex gap-3 text-emerald-300 text-sm">
            <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-0.5 text-emerald-400" />
            <span>{successMsg}</span>
          </div>
        )}

        {errorMsg && (
          <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-300 text-sm text-center">
            {errorMsg}
          </div>
        )}

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === "signup" && (
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                Full Name
              </label>
              <div className="relative">
                <User className="absolute left-4 top-3.5 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="John Doe"
                  className="w-full pl-11 pr-4 py-3 rounded-xl glass-input text-sm"
                />
              </div>
            </div>
          )}

          {mode !== "otp" && (
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-3.5 w-4 h-4 text-slate-400" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full pl-11 pr-4 py-3 rounded-xl glass-input text-sm"
                />
              </div>
            </div>
          )}

          {(mode === "login" || mode === "signup") && (
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider">
                  Password
                </label>
                {mode === "login" && (
                  <button
                    type="button"
                    onClick={() => setMode("forgot")}
                    className="text-xs font-medium text-emerald-400 hover:underline cursor-pointer"
                  >
                    Forgot Password?
                  </button>
                )}
              </div>
              <div className="relative">
                <Lock className="absolute left-4 top-3.5 w-4 h-4 text-slate-400" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-11 pr-4 py-3 rounded-xl glass-input text-sm"
                />
              </div>
            </div>
          )}

          {mode === "otp" && (
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2 text-center">
                6-Digit Verification Code
              </label>
              <div className="relative">
                <KeyRound className="absolute left-4 top-3.5 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  maxLength={6}
                  required
                  placeholder="123456"
                  value={otpCode}
                  onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, ""))}
                  className="w-full pl-11 pr-4 py-3 rounded-xl glass-input text-center font-mono tracking-[0.5em] text-lg"
                />
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 mt-2 glass-btn-primary rounded-xl font-semibold flex items-center justify-center gap-2 active:scale-[0.98] cursor-pointer disabled:opacity-50"
          >
            {loading ? (
              <RefreshCw className="w-4 h-4 animate-spin" />
            ) : mode === "login" ? (
              "Sign In"
            ) : mode === "signup" ? (
              "Create Account"
            ) : mode === "forgot" ? (
              "Send Reset Link"
            ) : (
              "Verify OTP"
            )}
          </button>
        </form>

        {/* Social Authentication */}
        {(mode === "login" || mode === "signup") && (
          <div className="mt-6">
            <div className="relative flex py-2 items-center">
              <div className="flex-grow border-t border-white/10"></div>
              <span className="flex-shrink mx-4 text-xs text-slate-400 uppercase tracking-widest font-medium">
                Or Continue With
              </span>
              <div className="flex-grow border-t border-white/10"></div>
            </div>

            <div className="grid grid-cols-2 gap-3 mt-4">
              <button
                type="button"
                onClick={() => handleSocialLogin("Google")}
                className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl glass-btn-secondary text-sm font-medium cursor-pointer"
              >
                <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v3.92h6.61c-.3 1.55-1.14 2.86-2.4 3.73l3.71 2.88c2.17-2 3.82-4.94 3.82-8.46Z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.71-2.88c-1.04.7-2.33 1.11-4.22 1.11-3.24 0-5.99-2.2-6.97-5.16H1.19v2.98C3.18 20.29 7.3 24 12 24Z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.03 14.16c-.25-.74-.39-1.53-.39-2.35s.14-1.61.39-2.35V6.48H1.19a11.983 11.983 0 0 0 0 11.16l3.84-2.98Z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.3 0 3.18 3.71 1.19 7.72l3.84 2.98c.98-2.96 3.73-5.16 6.97-5.16Z"
                  />
                </svg>
                Google
              </button>
              <button
                type="button"
                onClick={() => handleSocialLogin("Apple")}
                className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl glass-btn-secondary text-sm font-medium cursor-pointer text-white"
              >
                <svg className="w-4 h-4 flex-shrink-0 fill-current" viewBox="0 0 24 24">
                  <path d="M12.152 6.596c.143-.88.752-1.66 1.503-2.17.753-.52 1.688-.684 2.536-.452-.09.914-.686 1.774-1.463 2.29-.757.51-1.748.65-2.576.332zm3.834 3.6c-.035-.93.422-1.782 1.115-2.28-.465-.678-1.206-1.11-2.13-1.17-.923-.057-1.84.512-2.333.512-.516 0-1.32-.47-2.025-.457-.924.017-1.78.536-2.247 1.34-1.002 1.73-.254 4.3 1.166 6.34.7 1 1.517 2.11 2.617 2.067 1.05-.04 1.455-.66 2.735-.66 1.272 0 1.636.62 2.734.6 1.134-.017 1.83-1 2.522-2 1-.952.92-1.432.93-1.472-.02 0-1.92-.73-1.944-2.81z" />
                </svg>
                Apple
              </button>
            </div>
          </div>
        )}

        {/* Bottom Toggles */}
        <div className="mt-8 text-center border-t border-white/10 pt-4">
          {mode === "login" && (
            <p className="text-xs text-slate-300">
              Don't have an account yet?{" "}
              <button
                type="button"
                onClick={() => setMode("signup")}
                className="font-semibold text-emerald-400 hover:underline cursor-pointer"
              >
                Sign Up Free
              </button>
            </p>
          )}

          {mode === "signup" && (
            <p className="text-xs text-slate-300">
              Already have an account?{" "}
              <button
                type="button"
                onClick={() => setMode("login")}
                className="font-semibold text-emerald-400 hover:underline cursor-pointer"
              >
                Sign In
              </button>
            </p>
          )}

          {(mode === "forgot" || mode === "otp") && (
            <button
              type="button"
              onClick={() => setMode("login")}
              className="text-xs font-semibold text-slate-300 hover:underline cursor-pointer"
            >
              Back to Sign In
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
