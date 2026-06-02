import AppShell from "@/components/AppShell";

const notices = [
  {
    title: "Horário de saída",
    text: "Saída às 22h no estacionamento da Arquitetura.",
    important: true,
  },
  {
    title: "Documentos importantes",
    text: "Levar documento original com foto e carteirinha de estudante.",
    important: true,
  },
  {
    title: "Checklist",
    text: "Confira seus itens antes do embarque.",
    important: false,
  },
];

export default function AvisosPage() {
  return (
    <AppShell title="Avisos">
      <div className="space-y-3">
        {notices.map((notice) => (
          <div
            key={notice.title}
            className={`rounded-3xl p-4 shadow-sm ${
              notice.important
                ? "border border-yellow-200 bg-yellow-100"
                : "border border-zinc-200 bg-white"
            }`}
          >
            <p className="font-black">
              {notice.important ? "📌 " : "📢 "}
              {notice.title}
            </p>

            <p className="mt-2 text-sm text-zinc-600">{notice.text}</p>
          </div>
        ))}
      </div>
    </AppShell>
  );
}