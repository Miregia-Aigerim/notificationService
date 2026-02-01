import React from "react";
import zarminaPhoto from "../Zarmina.jpeg";
import danielPhoto from "../Daniel.png";
import aigerimPhoto from "../Aigerim.jpg";

const team = [
  {
    name: "Зармина Раимова",
    email: "raimovazarminakhon@gmail.com",
    photo: zarminaPhoto,
    role: "Product / Frontend",
  },
  {
    name: "Даниел Жаркынбаев",
    email: "danchousss13@gmail.com",
    photo: danielPhoto,
    role: "Backend / Integrations",
  },
  {
    name: "Айгерим Бекболотова",
    email: "aigesha031018@gmail.com",
    photo: aigerimPhoto,
    role: "Backend / Messaging",
  },
];

export default function Contacts() {
  return (
    <section className="page-appear space-y-6">
      <div className="rounded-3xl border border-white/70 bg-white/70 p-8 shadow-[0_20px_45px_rgba(15,15,20,0.12)]">
        <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Контакты</p>
        <h2 className="mt-3 text-3xl text-[var(--pink)]">Команда Notification Service</h2>
        <p className="mt-4 text-base text-slate-700">
          Мы всегда на связи, чтобы помочь с интеграцией и развитием сервиса.
          Ниже — основные контакты команды проекта.
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        {team.map((member) => (
          <div
            key={member.email}
            className="group rounded-3xl border border-white/70 bg-white/70 p-6 shadow-[0_18px_40px_rgba(15,15,20,0.1)]"
          >
            <div className="relative overflow-hidden rounded-2xl">
              <img
                src={member.photo}
                alt={member.name}
                className="h-56 w-full object-cover transition duration-300 group-hover:scale-[1.02]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
              <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-slate-700">
                {member.role}
              </span>
            </div>
            <h3 className="mt-4 text-lg text-slate-800">{member.name}</h3>
            <a
              href={`mailto:${member.email}`}
              className="mt-2 inline-flex text-sm font-semibold text-[var(--pink)] hover:underline"
            >
              {member.email}
            </a>
          </div>
        ))}
      </div>

      <div className="rounded-3xl border border-white/70 bg-[var(--pink)]/10 p-6 shadow-[0_18px_40px_rgba(15,15,20,0.1)]">
        <p className="text-sm text-slate-700">
          Пишите нам по любым вопросам: интеграция, поддержка, развитие новых каналов.
          Мы открыты для обратной связи и партнерств.
        </p>
      </div>
    </section>
  );
}
