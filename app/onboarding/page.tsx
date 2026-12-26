"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import {
  Mars,
  Venus,
  Ruler,
  Dumbbell,
  Armchair,
  Footprints,
  PersonStanding,
  Zap,
  Flame,
  Scale,
  Rocket,
  ArrowLeft,
} from "lucide-react";

type Gender = "MALE" | "FEMALE";
type ActivityLevel = "SEDENTARY" | "LIGHT" | "MODERATE" | "ACTIVE" | "VERY_ACTIVE";
type Goal = "CUTTING" | "BULKING" | "MAINTENANCE";

const ACTIVITY_OPTIONS: {
  value: ActivityLevel;
  label: string;
  desc: string;
  icon: React.ReactNode;
}[] = [
  {
    value: "SEDENTARY",
    label: "خامل",
    desc: "عمل مكتبي، لا توجد تمارين رياضية منتظمة.",
    icon: <Armchair />,
  },
  {
    value: "LIGHT",
    label: "خفيف",
    desc: "تمارين خفيفة أو رياضة 1-3 أيام في الأسبوع.",
    icon: <Footprints />,
  },
  {
    value: "MODERATE",
    label: "متوسط",
    desc: "تمارين معتدلة أو رياضة 3-5 أيام في الأسبوع.",
    icon: <Dumbbell />,
  },
  {
    value: "ACTIVE",
    label: "نشيط",
    desc: "تمارين شاقة أو رياضة 6-7 أيام في الأسبوع.",
    icon: <PersonStanding />,
  },
  {
    value: "VERY_ACTIVE",
    label: "نشيط جدًا",
    desc: "تمارين شاقة جدًا يوميًا أو وظيفة بدنية مجهدة.",
    icon: <Zap />,
  },
];

const GOAL_OPTIONS: {
  value: Goal;
  label: string;
  desc: string;
  focus: string;
  icon: React.ReactNode;
}[] = [
  {
    value: "CUTTING",
    label: "تنشيف",
    desc: "خسارة الدهون مع الحفاظ على الكتلة العضلية الحالية.",
    focus: "FOCUS: FAT LOSS",
    icon: <Flame />,
  },
  {
    value: "BULKING",
    label: "تضخيم",
    desc: "زيادة الكتلة العضلية والقوة من خلال تدريبات مكثفة.",
    focus: "FOCUS: HYPERTROPHY",
    icon: <Dumbbell />,
  },
  {
    value: "MAINTENANCE",
    label: "محافظة",
    desc: "تحسين اللياقة البدنية العامة والبقاء في الوزن المثالي.",
    focus: "FOCUS: ENDURANCE",
    icon: <Scale />,
  },
];

const ACTIVITY_LABELS: Record<ActivityLevel, string> = {
  SEDENTARY: "خامل",
  LIGHT: "خفيف",
  MODERATE: "متوسط",
  ACTIVE: "نشيط",
  VERY_ACTIVE: "نشيط جدًا",
};

function bmiCategory(bmi: number) {
  if (bmi < 18.5) return "نحيف";
  if (bmi < 25) return "مثالي";
  if (bmi < 30) return "وزن زائد";
  return "سمنة";
}

export default function OnboardingPage() {
  const router = useRouter();
  const { update } = useSession();
  const [step, setStep] = useState(1);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [gender, setGender] = useState<Gender>("MALE");
  const [age, setAge] = useState(24);
  const [heightCm, setHeightCm] = useState(175);
  const [weightKg, setWeightKg] = useState(75);
  const [activityLevel, setActivityLevel] = useState<ActivityLevel | null>(null);
  const [goal, setGoal] = useState<Goal | null>(null);

  const bmi = weightKg / ((heightCm / 100) * (heightCm / 100));

  async function handleConfirm() {
    if (!activityLevel || !goal) return;
    setSaving(true);
    setError(null);

    const res = await fetch("/api/onboarding", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ gender, age, heightCm, weightKg, activityLevel, goal }),
    });

    setSaving(false);

    if (!res.ok) {
      const data = await res.json();
      setError(data.error ?? "حدث خطأ، حاول مرة أخرى.");
      return;
    }

    await update();
    router.push("/programs");
    router.refresh();
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative px-margin-mobile md:px-margin-desktop">
      <header className="fixed top-0 right-0 w-full flex flex-row-reverse justify-between items-center px-margin-mobile h-16 z-50 bg-background/60 backdrop-blur-xl border-b border-outline-variant">
        <h1 className="font-lexend text-headline-lg-mobile font-bold text-primary-fixed">
          FitCoach AR
        </h1>
      </header>

      <main className="w-full max-w-lg mt-16 mb-10 z-10">
        {/* مؤشر التقدم */}
        <div className="flex gap-2 mb-stack-lg w-full">
          {[1, 2, 3, 4].map((s) => (
            <div
              key={s}
              className={`h-1 rounded-full flex-1 transition-colors ${
                s <= step ? "bg-primary-fixed" : "bg-outline-variant/40"
              }`}
            />
          ))}
        </div>

        <section className="glass-panel p-8 rounded-xl">
          {/* ===== الخطوة 1: الجنس والعمر ===== */}
          {step === 1 && (
            <div className="flex flex-col gap-stack-lg">
              <div>
                <h2 className="text-headline-lg-mobile font-bold mb-2">
                  مرحباً بك في مستقبلك الرياضي
                </h2>
                <p className="text-on-surface-variant">
                  لنبدأ بتحديد بياناتك الأساسية لتخصيص برنامجك.
                </p>
              </div>

              <div>
                <label className="text-label-caps text-on-surface-variant mb-4 block uppercase tracking-wider">
                  الجنس
                </label>
                <div className="grid grid-cols-2 gap-gutter">
                  <button
                    type="button"
                    onClick={() => setGender("MALE")}
                    className={`flex flex-col items-center justify-center p-6 glass-panel rounded-lg transition-all ${
                      gender === "MALE"
                        ? "border-primary-fixed shadow-[0_0_20px_rgba(197,244,0,0.2)] text-primary-fixed"
                        : "text-on-surface-variant"
                    }`}
                  >
                    <Mars className="mb-2" size={32} />
                    <span className="font-bold">ذكر</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setGender("FEMALE")}
                    className={`flex flex-col items-center justify-center p-6 glass-panel rounded-lg transition-all ${
                      gender === "FEMALE"
                        ? "border-primary-fixed shadow-[0_0_20px_rgba(197,244,0,0.2)] text-primary-fixed"
                        : "text-on-surface-variant"
                    }`}
                  >
                    <Venus className="mb-2" size={32} />
                    <span className="font-bold">أنثى</span>
                  </button>
                </div>
              </div>

              <div>
                <div className="flex justify-between items-end mb-4">
                  <label className="text-label-caps text-on-surface-variant uppercase tracking-wider">
                    العمر
                  </label>
                  <div className="flex items-baseline gap-1">
                    <span className="text-stat-xl text-primary-fixed">{age}</span>
                    <span className="text-on-surface-variant">سنة</span>
                  </div>
                </div>
                <input
                  type="range"
                  min={12}
                  max={80}
                  value={age}
                  onChange={(e) => setAge(Number(e.target.value))}
                  className="w-full accent-primary-fixed"
                />
              </div>

              <button
                onClick={() => setStep(2)}
                className="w-full bg-primary-fixed text-on-primary py-4 rounded-[0.125rem] font-bold flex items-center justify-center gap-2 hover:bg-primary-fixed-dim transition-colors"
              >
                التالي <ArrowLeft size={20} />
              </button>
            </div>
          )}

          {/* ===== الخطوة 2: الطول والوزن ===== */}
          {step === 2 && (
            <div className="flex flex-col gap-stack-lg">
              <div className="text-center">
                <p className="text-primary-fixed text-label-caps tracking-widest">
                  المرحلة الثانية
                </p>
                <h2 className="text-headline-lg-mobile font-bold">الطول والوزن</h2>
                <p className="text-on-surface-variant mt-1">
                  نحتاج هذه البيانات لتخصيص خطتك وحساب مؤشراتك الحيوية بدقة.
                </p>
              </div>

              <div className="glass-panel rounded-xl p-stack-lg flex flex-col items-center gap-stack-md">
                <div className="flex items-center gap-2 text-on-surface-variant">
                  <Ruler className="text-primary-fixed" size={20} />
                  <label className="font-semibold">الطول (سم)</label>
                </div>
                <span className="text-stat-xl text-primary-fixed">{heightCm}</span>
                <input
                  type="range"
                  min={120}
                  max={220}
                  value={heightCm}
                  onChange={(e) => setHeightCm(Number(e.target.value))}
                  className="w-full accent-primary-fixed"
                />
              </div>

              <div className="glass-panel rounded-xl p-stack-lg flex flex-col items-center gap-stack-md">
                <div className="flex items-center gap-2 text-on-surface-variant">
                  <Dumbbell className="text-primary-fixed" size={20} />
                  <label className="font-semibold">الوزن (كجم)</label>
                </div>
                <span className="text-stat-xl text-primary-fixed">
                  {weightKg.toFixed(1)}
                </span>
                <input
                  type="range"
                  min={30}
                  max={200}
                  step={0.5}
                  value={weightKg}
                  onChange={(e) => setWeightKg(Number(e.target.value))}
                  className="w-full accent-primary-fixed"
                />
              </div>

              <div className="flex justify-between items-center px-stack-md opacity-70">
                <div className="flex flex-col items-center">
                  <span className="text-label-caps text-on-surface-variant">
                    BMI متوقع
                  </span>
                  <span className="text-headline-lg-mobile">{bmi.toFixed(1)}</span>
                </div>
                <div className="h-8 w-px bg-outline-variant" />
                <div className="flex flex-col items-center">
                  <span className="text-label-caps text-on-surface-variant">
                    الفئة
                  </span>
                  <span className="text-headline-lg-mobile">{bmiCategory(bmi)}</span>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <button
                  onClick={() => setStep(3)}
                  className="w-full bg-primary-fixed text-on-primary py-4 rounded-[0.125rem] font-bold flex items-center justify-center gap-2 hover:bg-primary-fixed-dim transition-colors"
                >
                  التالي <ArrowLeft size={20} />
                </button>
                <button
                  onClick={() => setStep(1)}
                  className="w-full py-3 text-on-surface-variant hover:text-on-surface transition-colors"
                >
                  رجوع
                </button>
              </div>
            </div>
          )}

          {/* ===== الخطوة 3: مستوى النشاط ===== */}
          {step === 3 && (
            <div className="flex flex-col gap-stack-lg">
              <div>
                <p className="text-primary-fixed text-label-caps tracking-widest">
                  الخطوة 3 من 4
                </p>
                <h2 className="text-headline-lg-mobile font-bold">مستوى النشاط</h2>
              </div>

              <div className="flex flex-col gap-3">
                {ACTIVITY_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setActivityLevel(opt.value)}
                    className={`flex items-center gap-4 p-4 rounded-lg glass-panel text-right transition-all ${
                      activityLevel === opt.value
                        ? "border-primary-fixed text-primary-fixed"
                        : "text-on-surface-variant"
                    }`}
                  >
                    <span className="shrink-0">{opt.icon}</span>
                    <span className="flex-1">
                      <span className="block font-bold text-on-surface">
                        {opt.label}
                      </span>
                      <span className="block text-sm text-on-surface-variant">
                        {opt.desc}
                      </span>
                    </span>
                  </button>
                ))}
              </div>

              <div className="flex flex-col gap-2">
                <button
                  onClick={() => setStep(4)}
                  disabled={!activityLevel}
                  className="w-full bg-primary-fixed text-on-primary py-4 rounded-[0.125rem] font-bold flex items-center justify-center gap-2 hover:bg-primary-fixed-dim transition-colors disabled:opacity-40"
                >
                  التالي <ArrowLeft size={20} />
                </button>
                <button
                  onClick={() => setStep(2)}
                  className="w-full py-3 text-on-surface-variant hover:text-on-surface transition-colors"
                >
                  رجوع
                </button>
              </div>
            </div>
          )}

          {/* ===== الخطوة 4: الهدف + الملخص ===== */}
          {step === 4 && (
            <div className="flex flex-col gap-stack-lg">
              <div className="text-center">
                <h2 className="text-headline-lg-mobile font-bold">
                  تحديد الهدف النهائي
                </h2>
                <p className="text-on-surface-variant mt-1">
                  اختر المسار الذي تود التركيز عليه حاليًا
                </p>
              </div>

              <div className="flex flex-col gap-3">
                {GOAL_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setGoal(opt.value)}
                    className={`flex items-center gap-4 p-4 rounded-lg glass-panel text-right transition-all ${
                      goal === opt.value
                        ? "border-primary-fixed text-primary-fixed"
                        : "text-on-surface-variant"
                    }`}
                  >
                    <span className="shrink-0">{opt.icon}</span>
                    <span className="flex-1">
                      <span className="block font-bold text-on-surface">
                        {opt.label}
                      </span>
                      <span className="block text-sm text-on-surface-variant">
                        {opt.desc}
                      </span>
                      <span className="block text-xs text-secondary-fixed-dim tracking-wider mt-1">
                        {opt.focus}
                      </span>
                    </span>
                  </button>
                ))}
              </div>

              {/* ملخص البيانات */}
              <div className="glass-panel rounded-xl p-stack-md">
                <h3 className="text-label-caps text-on-surface-variant uppercase mb-3">
                  ملخص البيانات
                </h3>
                <div className="grid grid-cols-4 gap-2 text-center">
                  <div>
                    <p className="text-xs text-on-surface-variant">الجنس</p>
                    <p className="font-bold">{gender === "MALE" ? "ذكر" : "أنثى"}</p>
                  </div>
                  <div>
                    <p className="text-xs text-on-surface-variant">العمر</p>
                    <p className="font-bold">{age}</p>
                  </div>
                  <div>
                    <p className="text-xs text-on-surface-variant">الطول</p>
                    <p className="font-bold">{heightCm}</p>
                  </div>
                  <div>
                    <p className="text-xs text-on-surface-variant">الوزن</p>
                    <p className="font-bold">{weightKg}</p>
                  </div>
                </div>
                {activityLevel && (
                  <p className="text-center text-sm text-on-surface-variant mt-3">
                    مستوى النشاط: {ACTIVITY_LABELS[activityLevel]}
                  </p>
                )}
              </div>

              {error && <p className="text-error text-sm text-center">{error}</p>}

              <div className="flex flex-col gap-2">
                <button
                  onClick={handleConfirm}
                  disabled={!goal || saving}
                  className="w-full bg-primary-fixed text-on-primary py-4 rounded-[0.125rem] font-bold flex items-center justify-center gap-2 hover:bg-primary-fixed-dim transition-colors disabled:opacity-40"
                >
                  {saving ? "جاري الحفظ..." : "تأكيد والبدء"} <Rocket size={20} />
                </button>
                <button
                  onClick={() => setStep(3)}
                  className="w-full py-3 text-on-surface-variant hover:text-on-surface transition-colors"
                >
                  رجوع
                </button>
              </div>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
