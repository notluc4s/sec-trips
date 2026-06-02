"use client";

import { useState } from "react";
import AppShell from "@/components/AppShell";

export default function AdminPage() {
  const [key, setKey] = useState("");
  const [allowed, setAllowed] = useState(false);
  const [error, setError] = useState("");

  function handleAccess() {
    if (key.trim().toLowerCase() === "sec-rio-2026") {
      setAllowed(true);
      setError("");
    } else {
      setError("Chave incorreta. Tente: sec-rio-2026");
    }
  }

  return (
    <AppShell
      title="Administração">
      {!allowed ? (
        <section className="rounded-3xl bg-zinc-100 p-4">
          <h2 className="font-black">Chave de acesso</h2>

          <p className="mt-1 text-sm text-zinc-500">
            Na V1, a diretoria poderá acessar com uma chave simples.
          </p>

          <input
            value={key}
            onChange={(event) => setKey(event.target.value)}
            placeholder="Digite a chave"
            className="mt-4 w-full rounded-2xl border border-zinc-200 px-4 py-3 text-sm"
          />

          {error && (
            <p className="mt-3 text-sm font-bold text-red-600">
              {error}
            </p>
          )}

          <button
            onClick={handleAccess}
            className="mt-4 w-full rounded-2xl bg-yellow-300 py-4 font-black"
          >
            Entrar
          </button>

          <p className="mt-3 text-xs text-zinc-500">
            Chave de demonstração: <strong>sec-rio-2026</strong>
          </p>
        </section>
      ) : (
        <section className="space-y-3">
          <div className="rounded-3xl bg-yellow-100 p-4">
            <p className="text-sm text-zinc-600">Acesso liberado</p>

            <h2 className="text-2xl font-black">
              Painel da Diretoria
            </h2>
          </div>

          <div className="rounded-3xl border border-zinc-200 bg-white p-4 shadow-sm">
            <h3 className="font-black">📢 Gerenciar avisos</h3>

            <p className="mt-1 text-sm text-zinc-500">
              Criar, editar e fixar comunicados importantes.
            </p>
          </div>

          <div className="rounded-3xl border border-zinc-200 bg-white p-4 shadow-sm">
            <h3 className="font-black">🗺️ Editar atrações</h3>

            <p className="mt-1 text-sm text-zinc-500">
              Cadastrar locais, preços, riscos e links úteis.
            </p>
          </div>

          <div className="rounded-3xl border border-zinc-200 bg-white p-4 shadow-sm">
            <h3 className="font-black">📅 Atualizar cronograma</h3>

            <p className="mt-1 text-sm text-zinc-500">
              Alterar horários, locais de encontro e atividades oficiais.
            </p>
          </div>
        </section>
      )}
    </AppShell>
  );
}