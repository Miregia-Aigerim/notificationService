import React from "react";

export default function About() {
  return (
    <section className="page-appear space-y-6">
      <div className="rounded-3xl border border-white/70 bg-white/70 p-8 shadow-[0_20px_45px_rgba(15,15,20,0.12)]">
        <p className="text-xs uppercase tracking-[0.3em] text-slate-500">О проекте</p>
        <h2 className="mt-3 text-3xl text-[var(--pink)]">Notification Service 1.0</h2>
        <p className="mt-4 text-base text-slate-700">
          Notification Service 1.0 — это мощный инструмент для автоматизации коммуникаций.
          Наша система объединяет популярные мессенджеры и электронную почту в единый узел управления.
        </p>
        <p className="mt-4 text-base text-slate-700">
          Мы строим инфраструктуру, где каждое уведомление проходит через надежный шлюз, остается под
          контролем статусов и доставляется вовремя. Проект создан как совместная работа продуктовой,
          инженерной и операционной команд — с фокусом на скорость, прозрачность и масштаб.
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="rounded-3xl border border-white/70 bg-white/70 p-6 shadow-[0_18px_40px_rgba(15,15,20,0.1)]">
          <h3 className="text-lg text-[var(--pink)]">Backend</h3>
          <p className="mt-2 text-sm text-slate-600">
            Микросервисная архитектура на Java обеспечивает устойчивость и простое масштабирование.
          </p>
        </div>
        <div className="rounded-3xl border border-white/70 bg-white/70 p-6 shadow-[0_18px_40px_rgba(15,15,20,0.1)]">
          <h3 className="text-lg text-[var(--pink)]">Очереди</h3>
          <p className="mt-2 text-sm text-slate-600">
            RabbitMQ отвечает за надежную доставку и повторные попытки отправки сообщений.
          </p>
        </div>
        <div className="rounded-3xl border border-white/70 bg-white/70 p-6 shadow-[0_18px_40px_rgba(15,15,20,0.1)]">
          <h3 className="text-lg text-[var(--pink)]">Frontend</h3>
          <p className="mt-2 text-sm text-slate-600">
            React обеспечивает быстрый, отзывчивый интерфейс и удобную работу операторов.
          </p>
        </div>
      </div>

      <div className="rounded-3xl border border-white/70 bg-[var(--pink)]/10 p-6 shadow-[0_18px_40px_rgba(15,15,20,0.1)]">
        <p className="text-sm text-slate-700">
          Мы создали это решение, чтобы бизнес мог общаться с клиентами там, где им удобно,
          не теряя ни секунды времени.
        </p>
      </div>
    </section>
  );
}
