import AppShell from "@/components/AppShell";

const schedule = [
  { day: "Quinta-feira", time: "22:00", title: "Saída de São Carlos" },
  { day: "Sexta-feira", time: "08:00", title: "Visita técnica à CSN" },
  { day: "Sexta-feira", time: "13:00", title: "Chegada ao Rio e check-in" },
  { day: "Sábado", time: "Livre", title: "Passeios pela cidade" },
  { day: "Domingo", time: "09:00", title: "Visita ao Santos Dumont" },
  { day: "Domingo", time: "12:00", title: "Retorno" },
];

export default function CronogramaPage() {
  return (
    <AppShell title="Cronograma">
      <div className="space-y-3">
        {schedule.map((item) => (
          <div
            key={`${item.day}-${item.time}-${item.title}`}
            className="rounded-3xl border border-zinc-200 bg-white p-4 shadow-sm"
          >
            <p className="text-xs font-bold uppercase text-yellow-700">
              {item.day} • {item.time}
            </p>

            <p className="mt-1 font-black">{item.title}</p>
          </div>
        ))}
      </div>
    </AppShell>
  );
}