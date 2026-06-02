"use client";

import { useEffect, useState } from "react";
import AppShell from "@/components/AppShell";

type ChecklistItem = {
  id: number;
  text: string;
  checked: boolean;
  custom: boolean;
};

const defaultItems: ChecklistItem[] = [
  { id: 1, text: "RG ou CNH", checked: true, custom: false },
  { id: 2, text: "Carteirinha de estudante", checked: true, custom: false },
  { id: 3, text: "Carregador de celular", checked: false, custom: false },
  { id: 4, text: "Power bank", checked: false, custom: false },
  { id: 5, text: "Roupa para visita técnica", checked: false, custom: false },
  { id: 6, text: "Tênis confortável", checked: false, custom: false },
  { id: 7, text: "Agasalho", checked: false, custom: false },
  { id: 8, text: "Itens de higiene pessoal", checked: false, custom: false },
];

export default function ChecklistPage() {
  const [items, setItems] = useState<ChecklistItem[]>(defaultItems);
  const [newItem, setNewItem] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("sec-trips-checklist");

    if (saved) {
      setItems(JSON.parse(saved));
    }
  }, []);

  function saveItems(updatedItems: ChecklistItem[]) {
    setItems(updatedItems);
    localStorage.setItem("sec-trips-checklist", JSON.stringify(updatedItems));
  }

  function toggleItem(id: number) {
    const updatedItems = items.map((item) =>
      item.id === id ? { ...item, checked: !item.checked } : item
    );

    saveItems(updatedItems);
  }

  function addItem() {
    if (!newItem.trim()) return;

    const updatedItems = [
      ...items,
      {
        id: Date.now(),
        text: newItem.trim(),
        checked: false,
        custom: true,
      },
    ];

    saveItems(updatedItems);
    setNewItem("");
  }

  function removeItem(id: number) {
    const updatedItems = items.filter((item) => item.id !== id);
    saveItems(updatedItems);
  }

  const checkedCount = items.filter((item) => item.checked).length;
  const progress =
    items.length > 0 ? Math.round((checkedCount / items.length) * 100) : 0;

  return (
    <AppShell
      title="Checklist">
      <section className="rounded-3xl bg-yellow-100 p-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-zinc-600">Progresso</p>

            <p className="text-3xl font-black">
              {progress}%
            </p>
          </div>

          <p className="text-sm font-bold text-zinc-600">
            {checkedCount}/{items.length} itens
          </p>
        </div>

        <div className="mt-4 h-3 rounded-full bg-white">
          <div
            className="h-3 rounded-full bg-yellow-400"
            style={{ width: `${progress}%` }}
          />
        </div>
      </section>

      <section className="mt-6">
        <h2 className="mb-3 font-black">
          Itens da viagem
        </h2>

        <div className="space-y-2">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between gap-3 rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm"
            >
              <label className="flex flex-1 items-center gap-3">
                <input
                  type="checkbox"
                  checked={item.checked}
                  onChange={() => toggleItem(item.id)}
                  className="h-5 w-5"
                />

                <span
                  className={`text-sm font-semibold ${
                    item.checked
                      ? "text-zinc-400 line-through"
                      : "text-zinc-900"
                  }`}
                >
                  {item.text}
                </span>
              </label>

              {item.custom && (
                <button
                  onClick={() => removeItem(item.id)}
                  className="rounded-full bg-zinc-100 px-3 py-2 text-xs font-bold"
                >
                  ✕
                </button>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="mt-6 rounded-3xl bg-zinc-100 p-4">
        <h2 className="font-black">
          Adicionar item pessoal
        </h2>

        <div className="mt-3 flex gap-2">
          <input
            value={newItem}
            onChange={(event) => setNewItem(event.target.value)}
            placeholder="Ex: protetor solar"
            className="min-w-0 flex-1 rounded-2xl border border-zinc-200 px-4 py-3 text-sm"
          />

          <button
            onClick={addItem}
            className="rounded-2xl bg-yellow-300 px-4 py-3 text-sm font-black"
          >
            +
          </button>
        </div>
      </section>
    </AppShell>
  );
}