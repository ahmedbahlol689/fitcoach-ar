"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { signIn, getSession } from "next-auth/react";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const result = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    setLoading(false);

    if (result?.error) {
      setError("البريد الإلكتروني أو كلمة المرور غير صحيحة.");
      return;
    }

    const session = await getSession();
    if (session?.user?.onboardingDone) {
      router.push("/dashboard");
    } else {
      router.push("/onboarding");
    }
    router.refresh();
  }

  return (
    <main className="relative z-10 flex min-h-screen w-full max-w-md mx-auto flex-col items-center justify-center px-margin-mobile py-8">
      {/* شعار التطبيق */}
      <div className="mb-stack-lg text-center">
        <h1 className="font-lexend text-headline-lg-mobile font-bold text-primary-fixed tracking-tight uppercase">
          FitCoach AR
        </h1>
        <p className="font-body-md text-on-surface-variant mt-2">
          دخول إلى منصة التدريب
        </p>
      </div>

      {/* الفورم */}
      <div className="glass-panel w-full rounded p-6 flex flex-col gap-stack-md shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-full h-1 bg-primary-fixed" />

        <form onSubmit={handleSubmit} className="flex flex-col gap-stack-md">
          <div className="flex flex-col gap-1">
            <label
              htmlFor="email"
              className="font-label-caps text-on-surface-variant uppercase tracking-wider"
            >
              البريد الإلكتروني
            </label>
            <input
              id="email"
              type="email"
              dir="ltr"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="athlete@example.com"
              className="w-full bg-transparent border-0 border-b-2 border-outline-variant py-2 px-1 text-on-surface focus:outline-none focus:border-secondary-fixed-dim transition-colors placeholder:text-on-surface-variant/40"
            />
          </div>

          <div className="flex flex-col gap-1">
            <div className="flex justify-between items-baseline">
              <label
                htmlFor="password"
                className="font-label-caps text-on-surface-variant uppercase tracking-wider"
              >
                كلمة المرور
              </label>
              <a
                href="#"
                className="font-label-caps text-secondary-fixed-dim hover:text-secondary-fixed transition-colors"
              >
                نسيت الكلمة؟
              </a>
            </div>
            <input
              id="password"
              type="password"
              dir="ltr"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full bg-transparent border-0 border-b-2 border-outline-variant py-2 px-1 text-on-surface focus:outline-none focus:border-secondary-fixed-dim transition-colors placeholder:text-on-surface-variant/40"
            />
          </div>

          {error && (
            <p className="text-error text-sm text-center">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-primary-fixed text-background font-headline-md text-[18px] py-3 mt-stack-sm rounded font-bold uppercase tracking-wide hover:bg-primary-fixed-dim transition-colors disabled:opacity-60"
          >
            {loading ? "جاري الدخول..." : "تسجيل الدخول"}
          </button>
        </form>

        <div className="text-center mt-4">
          <p className="font-body-md text-on-surface-variant">
            ليس لديك حساب؟{" "}
            <Link
              href="/signup"
              className="text-primary-fixed hover:text-primary-fixed-dim font-bold transition-colors"
            >
              إنشاء حساب جديد
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
