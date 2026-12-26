"use client";

import { useState } from "react";
import { LineChart, Line, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts";
import { TrendingUp, Trophy, Plus } from "lucide-react";
import { BottomNav } from "@/components/bottom-nav";

export function ProgressClient({
  weightData,
  consistencyDays,
  consistencyPercent,
  prs,
}: {
  weightData: { date: string; weight: number }[];
  consistencyDays: { completed: boolean; label: number }[];
  consistencyPercent: number;
  prs: { nameAr: string; weightKg: number }[];
}) {
  const [showForm, setShowForm] = useState(false);
  const [newWeight, setNewWeight] = useState("");
  const [saving, setSaving] = useState(false);

  const latestWeight = weightData.at(-1)?.weight;
  const firstWeight = weightData[0]?.weight;
  const weightChange =
    latestWeight && firstWeight ? (latestWeight - firstWeight).toFixed(1) : null;

  async function handleAddWeight(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    await fetch("/api/body-metrics", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ weightKg: Number(newWeight) }),
    });
    setSaving(false);
    setShowForm(false);
    window.location.reload();
  }

  return (
    <main className="min-h-screen px-margin-mobile py-8 max-w-lg mx-auto pb-28">
      <h1 className="text-headline-lg-mobile font-bold mb-6">المتابعة</h1>

      {/* تطور الوزن */}
      <section className="glass-panel rounded-lg p-4 mb-6">
        <div className="flex justify-between items-start mb-2">
          <div>
            <p className="text-xs text-on-surface-variant">تطور الوزن</p>
            <p className="text-2xl font-bold text-primary-fixed">
              {latestWeight ?? "--"} <span className="text-sm">كجم</span>
            </p>
            {weightChange && (
              <p
                className={`text-xs flex items-center gap-1 ${
                  Number(weightChange) <= 0 ? "text-primary-fixed" : "text-secondary-fixed-dim"
                }`}
              >
                <TrendingUp size={12} /> {weightChange} كجم آخر 30 يوم
              </p>
            )}
          </div>
          <button
            onClick={() => setShowForm(!showForm)}
            className="bg-surface-container-high p-2 rounded text-primary-fixed"
          >
            <Plus size={16} />
          </button>
        </div>

        {showForm && (
          <form onSubmit={handleAddWeight} className="flex gap-2 mb-4">
            <input
              type="number"
              step="0.1"
              required
              placeholder="الوزن الحالي (كجم)"
              value={newWeight}
              onChange={(e) => setNewWeight(e.target.value)}
              className="flex-1 bg-surface-container-low border border-outline-variant rounded px-3 py-2 focus:outline-none focus:border-secondary-fixed-dim"
            />
            <button
              type="submit"
              disabled={saving}
              className="bg-primary-fixed text-on-primary px-4 rounded font-bold"
            >
              حفظ
            </button>
          </form>
        )}

        {weightData.length > 1 ? (
          <div className="h-40">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={weightData}>
                <XAxis dataKey="date" tick={{ fontSize: 10, fill: "#c4c9ad" }} />
                <YAxis hide domain={["dataMin - 2", "dataMax + 2"]} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1c1b1b",
                    border: "1px solid #444933",
                    borderRadius: 4,
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="weight"
                  stroke="#c5f400"
                  strokeWidth={2}
                  dot={{ fill: "#c5f400", r: 3 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <p className="text-center text-sm text-on-surface-variant py-6">
            سجّل وزنك كذا مرة عشان نقدر نرسملك منحنى التطور.
          </p>
        )}
      </section>

      {/* الالتزام */}
      <section className="glass-panel rounded-lg p-4 mb-6">
        <div className="flex justify-between items-center mb-3">
          <p className="font-bold">الالتزام (آخر 4 أسابيع)</p>
          <span className="text-primary-fixed font-bold">{consistencyPercent}%</span>
        </div>
        <div className="grid grid-cols-7 gap-1">
          {consistencyDays.map((d, i) => (
            <div
              key={i}
              className={`aspect-square rounded flex items-center justify-center text-[10px] ${
                d.completed
                  ? "bg-primary-fixed text-on-primary font-bold"
                  : "bg-surface-container-highest text-on-surface-variant"
              }`}
            >
              {d.label}
            </div>
          ))}
        </div>
      </section>

      {/* الأرقام القياسية */}
      <section>
        <h2 className="font-bold mb-3 flex items-center gap-2">
          <Trophy size={18} className="text-primary-fixed" />
          أعلى الأرقام القياسية (PR)
        </h2>
        <div className="flex flex-col gap-3">
          {prs.map((pr) => (
            <div
              key={pr.nameAr}
              className="glass-panel rounded-lg p-4 border-r-4 border-primary-fixed-dim flex justify-between items-center"
            >
              <p className="font-bold">{pr.nameAr}</p>
              <p className="text-2xl font-bold text-primary-fixed">
                {pr.weightKg} <span className="text-sm">كجم</span>
              </p>
            </div>
          ))}
          {prs.length === 0 && (
            <p className="text-center text-on-surface-variant py-6">
              سجّل تمارين السكوات والبنش والديدليفت عشان تظهر أرقامك القياسية هنا.
            </p>
          )}
        </div>
      </section>

      <BottomNav />
    </main>
  );
}
