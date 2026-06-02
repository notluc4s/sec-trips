import AppShell from "@/components/AppShell";

const trips = [
  {
    title: "Rio de Janeiro 2026",
    status: "Viagem atual",
    description: "Visita técnica à CSN e ao Aeroporto Santos Dumont.",
    emoji: "🌊",
  },
  {
    title: "Santos 2025",
    status: "Viagem anterior",
    description: "Porto de Santos, Guarujá e visita técnica portuária.",
    emoji: "⚓",
  },
  {
    title: "Feicon 2025",
    status: "Viagem anterior",
    description: "Feira de construção civil e inovação em São Paulo.",
    emoji: "🏗️",
  },
  {
    title: "Brasília 2024",
    status: "Viagem anterior",
    description: "Arquitetura, urbanismo e visitas institucionais.",
    emoji: "🏛️",
  },
];

export default function HistoricoPage() {
  return (
    <AppShell title="Histórico">
      <div className="space-y-3">
        {trips.map((trip) => (
          <article
            key={trip.title}
            className="rounded-3xl border border-zinc-200 bg-white p-4 shadow-sm"
          >
            <div className="flex gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-yellow-100 text-3xl">
                {trip.emoji}
              </div>

              <div>
                <p className="text-xs font-bold uppercase text-yellow-700">
                  {trip.status}
                </p>

                <h2 className="font-black">{trip.title}</h2>

                <p className="mt-1 text-sm text-zinc-500">
                  {trip.description}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </AppShell>
  );
}