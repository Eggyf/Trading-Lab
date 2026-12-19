"use client";

const stats = [
  { value: "50+", label: "Indicadores Técnicos" },
  { value: "10k+", label: "Símbolos Disponibles" },
  { value: "Real-time", label: "Datos de Mercado" },
  { value: "Gratis", label: "Para Empezar" },
];

export default function Stats() {
  return (
    <section className="py-16 border-y border-[rgb(var(--border))]/30 bg-[rgb(var(--bg-panel))]/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex gap-8 text-center">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col items-center gap-2">
              <div className="text-2xl font-mono font-bold text-[rgb(var(--fg))]">{stat.value}</div>
              <div className="text-sm text-[rgb(var(--fg-muted))]">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
