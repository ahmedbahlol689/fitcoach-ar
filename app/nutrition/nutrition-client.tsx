"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, X, UtensilsCrossed } from "lucide-react";
import { BottomNav } from "@/components/bottom-nav";

type Meal = {
  id: string;
  mealName: string;
  calories: number;
  proteinG: number;
  carbsG: number;
  fatG: number;
};

export function NutritionClient({
  dailyTarget,
  macroTargets,
  initialMeals,
}: {
  dailyTarget: number;
  macroTargets: { proteinG: number; carbsG: number; fatG: number };
  initialMeals: Meal[];
}) {
  const router = useRouter();
  const [meals, setMeals] = useState(initialMeals);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    mealName: "",
    calories: "",
    proteinG: "",
    carbsG: "",
    fatG: "",
  });
  const [saving, setSaving] = useState(false);

  const consumed = meals.reduce((sum, m) => sum + m.calories, 0);
  const remaining = Math.max(dailyTarget - consumed, 0);
  const consumedProtein = meals.reduce((sum, m) => sum + m.proteinG, 0);
  const consumedCarbs = meals.reduce((sum, m) => sum + m.carbsG, 0);
  const consumedFat = meals.reduce((sum, m) => sum + m.fatG, 0);

  async function handleAddMeal(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);

    const res = await fetch("/api/nutrition-logs", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    setSaving(false);

    if (res.ok) {
      const { log } = await res.json();
      setMeals((prev) => [log, ...prev]);
      setForm({ mealName: "", calories: "", proteinG: "", carbsG: "", fatG: "" });
      setShowForm(false);
      router.refresh();
    }
  }

  async function handleDelete(id: string) {
    setMeals((prev) => prev.filter((m) => m.id !== id));
    await fetch("/api/nutrition-logs", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
  }

  function macroBar(label: string, consumedVal: number, target: number, color: string) {
    const pct = Math.min((consumedVal / target) * 100, 100);
    return (
      <div className="flex-1">
        <div className="flex justify-between text-xs mb-1">
          <span className="text-on-surface-variant">{label}</span>
          <span className="font-bold" style={{ color }}>
            {consumedVal}g / {target}g
          </span>
        </div>
        <div className="h-2 bg-surface-container-highest rounded-full overflow-hidden">
          <div
            className="h-full rounded-full"
            style={{ width: `${pct}%`, backgroundColor: color }}
          />
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen px-margin-mobile py-8 max-w-lg mx-auto pb-28">
      <h1 className="text-headline-lg-mobile font-bold mb-6">اليوم</h1>

      <div className="glass-panel rounded-lg p-6 flex flex-col items-center mb-6">
        <div className="relative w-40 h-40 mb-4">
          <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
            <circle cx="50" cy="50" r="42" fill="none" stroke="#353534" strokeWidth="10" />
            <circle
              cx="50"
              cy="50"
              r="42"
              fill="none"
              stroke="#c5f400"
              strokeWidth="10"
              strokeDasharray={`${Math.min((consumed / dailyTarget) * 264, 264)} 264`}
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-3xl font-bold text-primary-fixed">{remaining}</span>
            <span className="text-xs text-on-surface-variant">(ك.كالوري) متبقي</span>
          </div>
        </div>

        <div className="flex gap-4 w-full text-center mb-4">
          <div className="flex-1 glass-panel rounded p-3">
            <p className="text-xs text-on-surface-variant">المستهلك</p>
            <p className="font-bold text-lg">{consumed}</p>
          </div>
          <div className="flex-1 glass-panel rounded p-3">
            <p className="text-xs text-on-surface-variant">الهدف اليومي</p>
            <p className="font-bold text-lg">{dailyTarget}</p>
          </div>
        </div>

        <div className="w-full flex gap-4">
          {macroBar("بروتين", consumedProtein, macroTargets.proteinG, "#00e3fd")}
          {macroBar("كارب", consumedCarbs, macroTargets.carbsG, "#c5f400")}
          {macroBar("دهون", consumedFat, macroTargets.fatG, "#e5e2e1")}
        </div>
      </div>

      <button
        onClick={() => setShowForm(true)}
        className="w-full bg-primary-fixed text-on-primary py-3 rounded font-bold flex items-center justify-center gap-2 mb-6"
      >
        <Plus size={18} /> إضافة وجبة
      </button>

      {showForm && (
        <form
          onSubmit={handleAddMeal}
          className="glass-panel rounded-lg p-4 flex flex-col gap-3 mb-6"
        >
          <div className="flex justify-between items-center">
            <h3 className="font-bold">وجبة جديدة</h3>
            <button type="button" onClick={() => setShowForm(false)}>
              <X size={18} className="text-on-surface-variant" />
            </button>
          </div>
          <input
            required
            placeholder="اسم الوجبة"
            value={form.mealName}
            onChange={(e) => setForm({ ...form, mealName: e.target.value })}
            className="bg-surface-container-low border border-outline-variant rounded px-3 py-2 focus:outline-none focus:border-secondary-fixed-dim"
          />
          <div className="grid grid-cols-2 gap-2">
            <input
              required
              type="number"
              placeholder="سعرات"
              value={form.calories}
              onChange={(e) => setForm({ ...form, calories: e.target.value })}
              className="bg-surface-container-low border border-outline-variant rounded px-3 py-2 focus:outline-none focus:border-secondary-fixed-dim"
            />
            <input
              type="number"
              placeholder="بروتين (g)"
              value={form.proteinG}
              onChange={(e) => setForm({ ...form, proteinG: e.target.value })}
              className="bg-surface-container-low border border-outline-variant rounded px-3 py-2 focus:outline-none focus:border-secondary-fixed-dim"
            />
            <input
              type="number"
              placeholder="كارب (g)"
              value={form.carbsG}
              onChange={(e) => setForm({ ...form, carbsG: e.target.value })}
              className="bg-surface-container-low border border-outline-variant rounded px-3 py-2 focus:outline-none focus:border-secondary-fixed-dim"
            />
            <input
              type="number"
              placeholder="دهون (g)"
              value={form.fatG}
              onChange={(e) => setForm({ ...form, fatG: e.target.value })}
              className="bg-surface-container-low border border-outline-variant rounded px-3 py-2 focus:outline-none focus:border-secondary-fixed-dim"
            />
          </div>
          <button
            type="submit"
            disabled={saving}
            className="bg-primary-fixed text-on-primary py-2 rounded font-bold disabled:opacity-50"
          >
            {saving ? "جاري الحفظ..." : "حفظ الوجبة"}
          </button>
        </form>
      )}

      <h2 className="font-bold mb-3">سجل اليوم</h2>
      <div className="flex flex-col gap-2">
        {meals.map((m) => (
          <div
            key={m.id}
            className="glass-panel rounded-lg p-4 flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <span className="bg-surface-container-high p-2 rounded text-on-surface-variant">
                <UtensilsCrossed size={16} />
              </span>
              <div>
                <p className="font-bold">{m.mealName}</p>
                <p className="text-xs text-on-surface-variant">
                  F: {m.fatG}g، C: {m.carbsG}g، P: {m.proteinG}g
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="font-bold text-primary-fixed">{m.calories}</span>
              <button
                onClick={() => handleDelete(m.id)}
                className="text-on-surface-variant hover:text-error"
              >
                <X size={16} />
              </button>
            </div>
          </div>
        ))}

        {meals.length === 0 && (
          <p className="text-center text-on-surface-variant py-10">
            لسه مسجلتش أي وجبة النهاردة.
          </p>
        )}
      </div>

      <BottomNav />
    </main>
  );
}
