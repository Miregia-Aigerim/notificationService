import React from "react";
import oLogo from "../Лого_О!_НУР_Телеком.png";

type PageKey = "dashboard" | "send" | "broadcast" | "status" | "history" | "scheduled";

type SidebarProps = {
  currentPage: PageKey;
  onNavigate: (page: PageKey) => void;
};

const navItems: { key: PageKey; label: string; description: string }[] = [
  { key: "send", label: "Отправить сообщение", description: "Создать уведомление" },
  { key: "broadcast", label: "Рассылка", description: "Массовая отправка" },
  { key: "status", label: "Проверить статус", description: "Поиск по ID" },
  { key: "history", label: "История уведомлений", description: "Все отправки" },
  { key: "scheduled", label: "Запланированные", description: "Очередь задач" },
];

export default function Sidebar({ currentPage, onNavigate }: SidebarProps) {
  return (
    <aside className="flex h-full w-full flex-col gap-6 rounded-3xl bg-white/70 p-6 shadow-[0_20px_45px_rgba(15,15,20,0.14)] backdrop-blur">
      <div className="rounded-2xl bg-[var(--pink)] px-5 py-4 text-white">
        <div className="flex items-center gap-3">
          <img src={oLogo} alt="O! logo" className="h-10 w-10 rounded-xl bg-white p-1" />
          <p className="text-xs uppercase tracking-[0.3em] text-white/70">O! Уведомления</p>
        </div>
        <h2 className="mt-2 text-2xl">Notification Center</h2>
      </div>
      <div className="space-y-3">
        {navItems.map((item) => {
          const isActive = currentPage === item.key;
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => onNavigate(item.key)}
              className={
                "flex w-full flex-col items-start gap-1 rounded-2xl border px-4 py-3 text-left transition " +
                (isActive
                  ? "border-[var(--pink)] bg-[var(--pink)]/10 text-[var(--pink)]"
                  : "border-white/40 bg-white/50 text-slate-700 hover:border-[var(--pink)]/40 hover:bg-white")
              }
            >
              <span className="text-sm font-semibold">{item.label}</span>
              <span className="text-xs text-slate-500">{item.description}</span>
            </button>
          );
        })}
      </div>
    </aside>
  );
}
