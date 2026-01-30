import React from "react";

type StatCardProps = {
  title: string;
  value: string;
  caption: string;
};

export default function StatCard({ title, value, caption }: StatCardProps) {
  return (
    <div className="rounded-3xl border border-white/70 bg-white/70 p-5 shadow-[0_16px_36px_rgba(15,15,20,0.1)]">
      <p className="text-xs uppercase tracking-[0.25em] text-slate-500">{title}</p>
      <p className="mt-3 text-3xl text-[var(--pink)]">{value}</p>
      <p className="mt-2 text-sm text-slate-500">{caption}</p>
    </div>
  );
}
