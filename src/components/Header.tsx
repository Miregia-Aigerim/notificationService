import React from "react";

type HeaderProps = {
  title: string;
  subtitle: string;
  onNavigateHome?: () => void;
  onNavigateAbout?: () => void;
  onNavigateContacts?: () => void;
};

const links = ["Главная", "О проекте", "Контакты"];

export default function Header({
  title,
  subtitle,
  onNavigateHome,
  onNavigateAbout,
  onNavigateContacts,
}: HeaderProps) {
  return (
    <header className="flex flex-col gap-4 rounded-3xl bg-white/70 p-6 shadow-[0_18px_40px_rgba(15,15,20,0.08)] backdrop-blur">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-slate-500">NOTIFICATION CENTER</p>
          <h1 className="mt-2 text-3xl text-black">{title}</h1>
        </div>
        <nav className="flex gap-4 text-sm font-semibold text-slate-600">
          {links.map((link) => (
            <button
              key={link}
              type="button"
              onClick={
                link === "Главная"
                  ? onNavigateHome
                  : link === "О проекте"
                    ? onNavigateAbout
                    : link === "Контакты"
                      ? onNavigateContacts
                      : undefined
              }
              className="rounded-full border border-transparent px-3 py-1 transition hover:border-[var(--pink)] hover:text-[var(--pink)]"
            >
              {link}
            </button>
          ))}
        </nav>
      </div>
      <p className="max-w-2xl text-sm text-slate-600">{subtitle}</p>
    </header>
  );
}
