import React, { useMemo, useState } from "react";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import SendMessage from "./pages/SendMessage";
import CheckStatus from "./pages/CheckStatus";
import History from "./pages/History";
import Scheduled from "./pages/Scheduled";

type PageKey = "dashboard" | "send" | "status" | "history" | "scheduled";

export default function App() {
  const [page, setPage] = useState<PageKey>("dashboard");

  const pageMeta = useMemo(() => {
    switch (page) {
      case "send":
        return { title: "Отправить сообщение", subtitle: "Соберите яркое уведомление и отправьте его прямо сейчас." };
      case "status":
        return { title: "Проверить статус", subtitle: "Отслеживайте доставку сообщений в реальном времени." };
      case "history":
        return { title: "История уведомлений", subtitle: "Список последних рассылок и статусы их доставки." };
      case "scheduled":
        return { title: "Запланированные", subtitle: "Запланируйте уведомления, чтобы они уходили вовремя." };
      default:
        return { title: "Главная", subtitle: "Главный обзор центра уведомлений и свежая статистика." };
    }
  }, [page]);

  return (
    <div className="min-h-screen px-4 py-6 md:px-10">
      <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[280px_1fr]">
        <Sidebar currentPage={page} onNavigate={setPage} />
        <main className="flex flex-col gap-6">
          <Header title={pageMeta.title} subtitle={pageMeta.subtitle} onNavigateHome={() => setPage("dashboard")} />
          {page === "dashboard" && <Dashboard onNavigate={setPage} />}
          {page === "send" && <SendMessage />}
          {page === "status" && <CheckStatus />}
          {page === "history" && <History />}
          {page === "scheduled" && <Scheduled />}
        </main>
      </div>
    </div>
  );
}
