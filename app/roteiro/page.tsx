"use client";

import { useEffect, useState } from "react";
import AppShell from "@/components/AppShell";

const periods = [
  "Quero visitar",
  "Sexta tarde",
  "Sexta noite",
  "Sábado manhã",
  "Sábado tarde",
  "Sábado noite",
  "Domingo manhã",
];

type RouteItem = {
  name: string;
  type: string;
  price: number;
  priceLabel: string;
  rating: string;
  emoji: string;
  period: string;
};

export default function RoteiroPage() {
  const [route, setRoute] = useState<RouteItem[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem("sec-trips-route");

    if (saved) {
      setRoute(JSON.parse(saved));
    }
  }, []);

  function removeItem(name: string) {
    const updated = route.filter((item) => item.name !== name);
    setRoute(updated);
    localStorage.setItem("sec-trips-route", JSON.stringify(updated));
  }

  const total = route.reduce((sum, item) => sum + item.price, 0);

  return (
    <AppShell
      title="Meu Roteiro">
      <div className="rounded-3xl bg-yellow-100 p-4">
        <p className="text-sm text-zinc-600">Estimativa do roteiro</p>
        <p className="text-3xl font-black">R$ {total},00</p>
      </div>

      <div className="mt-6 space-y-4">
        {periods.map((period) => {
          const items = route.filter((item) => item.period === period);

          return (
            <section key={period} className="rounded-3xl bg-zinc-100 p-4">
              <div className="mb-3 flex items-center justify-between">
                <h2 className="font-black">{period}</h2>

                <span className="text-xs text-zinc-500">
                  {items.length} itens
                </span>
              </div>

              {items.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-zinc-300 p-4 text-center text-xs text-zinc-500">
                  Nenhum lugar neste período.
                </div>
              ) : (
                <div className="space-y-2">
                  {items.map((item) => (
                    <div
                      key={item.name}
                      className="flex items-center justify-between rounded-2xl bg-white p-3 shadow-sm"
                    >
                      <div className="flex items-center gap-3">
                        <div className="text-2xl">{item.emoji}</div>

                        <div>
                          <p className="text-sm font-black">{item.name}</p>

                          <p className="text-xs text-zinc-500">
                            {item.type} • {item.priceLabel}
                          </p>
                        </div>
                      </div>

                      <button
                        onClick={() => removeItem(item.name)}
                        className="rounded-full bg-zinc-100 px-3 py-2 text-xs font-bold"
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </section>
          );
        })}
      </div>

      <a
        href="/explorar"
        className="mt-6 block rounded-2xl bg-yellow-300 py-4 text-center font-black"
      >
        + Adicionar lugares
      </a>
    </AppShell>
  );
}