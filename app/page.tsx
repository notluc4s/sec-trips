import AppShell from "@/components/AppShell";

const menuItems = [
  {
    icon: "📢",
    title: "Avisos",
    subtitle: "Comunicados da diretoria",
    href: "/avisos",
  },
  {
    icon: "📅",
    title: "Cronograma",
    subtitle: "Programação oficial",
    href: "/cronograma",
  },
  {
    icon: "🗺️",
    title: "Explorar",
    subtitle: "Atrações e restaurantes",
    href: "/explorar",
  },
  {
    icon: "📋",
    title: "Meu Roteiro",
    subtitle: "Monte seu passeio",
    href: "/roteiro",
  },
  {
    icon: "🎒",
    title: "Checklist",
    subtitle: "Itens essenciais",
    href: "/checklist",
  },
  {
    icon: "💰",
    title: "Orçamento",
    subtitle: "Controle seus gastos",
    href: "/orcamento",
  },
];

export default function Home() {
  return (
    <AppShell
      title="SEC&apos;s Trips"
      subtitle="Rio de Janeiro 2026 • 15 a 18 de maio"
      showBack={false}
    >
      <section className="text-center">
        <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-3xl bg-yellow-300 text-3xl font-black shadow-sm">
          SEC
        </div>

        <p className="mx-auto max-w-xs text-sm text-zinc-500">
          Tudo da viagem em um único lugar.
        </p>
      </section>

      <section className="mt-6 rounded-3xl bg-gradient-to-br from-yellow-200 to-yellow-400 p-5 shadow-sm">
        <p className="text-xs font-bold uppercase tracking-wide text-zinc-700">
          Próxima atividade
        </p>

        <h2 className="mt-2 text-xl font-black">
          Visita técnica à CSN
        </h2>

        <p className="mt-1 text-sm text-zinc-700">
          Sexta-feira • 08:00
        </p>

        <p className="mt-3 text-sm">
          Saída do hotel em direção à Companhia Siderúrgica Nacional.
        </p>
      </section>

      <section className="mt-6">
        <h2 className="mb-3 text-sm font-bold uppercase tracking-wide text-zinc-500">
          Acesso rápido
        </h2>

        <div className="grid grid-cols-2 gap-3">
          {menuItems.map((item) => (
            <a
              key={item.title}
              href={item.href}
              className="rounded-3xl border border-zinc-200 bg-white p-4 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <span className="text-2xl">{item.icon}</span>

              <h3 className="mt-3 font-bold">
                {item.title}
              </h3>

              <p className="mt-1 text-xs text-zinc-500">
                {item.subtitle}
              </p>
            </a>
          ))}
        </div>
      </section>
    </AppShell>
  );
}