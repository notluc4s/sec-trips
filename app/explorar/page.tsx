"use client";

import { useEffect, useState } from "react";
import AppShell from "@/components/AppShell";
import { Place, places } from "@/data/places";

const periods = [
  "Quero visitar",
  "Sexta tarde",
  "Sexta noite",
  "Sábado manhã",
  "Sábado tarde",
  "Sábado noite",
  "Domingo manhã",
];

const filters = [
  "Todos",
  "Atração",
  "Engenharia",
  "Restaurante",
  "Bar",
];

type RouteItem = Place & {
  period: string;
};

export default function ExplorarPage() {
  const [route, setRoute] = useState<RouteItem[]>([]);
  const [message, setMessage] = useState("");
  const [selectedPeriods, setSelectedPeriods] = useState<Record<string, string>>(
    {}
  );
  const [selectedPlace, setSelectedPlace] = useState<Place | null>(null);
  const [activeFilter, setActiveFilter] = useState("Todos");
  const [search, setSearch] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("sec-trips-route");

    if (saved) {
      const parsedRoute = JSON.parse(saved);
      setRoute(parsedRoute);

      const initialPeriods: Record<string, string> = {};

      parsedRoute.forEach((item: RouteItem) => {
        initialPeriods[item.id] = item.period;
      });

      setSelectedPeriods(initialPeriods);
    }
  }, []);

  function addToRoute(place: Place) {
    const period = selectedPeriods[place.id] || "Quero visitar";

    const itemToSave: RouteItem = {
      ...place,
      period,
    };

    const alreadyExists = route.some((item) => item.id === place.id);

    let updatedRoute: RouteItem[];

    if (alreadyExists) {
      updatedRoute = route.map((item) =>
        item.id === place.id ? itemToSave : item
      );

      setMessage(`${place.name} atualizado para ${period}.`);
    } else {
      updatedRoute = [...route, itemToSave];

      setMessage(`${place.name} adicionado em ${period}.`);
    }

    setRoute(updatedRoute);
    localStorage.setItem("sec-trips-route", JSON.stringify(updatedRoute));

    setTimeout(() => setMessage(""), 2500);
  }

  function isAdded(placeId: string) {
    return route.some((item) => item.id === placeId);
  }

  function getSavedPeriod(placeId: string) {
    return route.find((item) => item.id === placeId)?.period;
  }

  const filteredPlaces = places.filter((place) => {
    const matchesFilter =
      activeFilter === "Todos" || place.type === activeFilter;

    const matchesSearch =
      place.name.toLowerCase().includes(search.toLowerCase()) ||
      place.region.toLowerCase().includes(search.toLowerCase()) ||
      place.tags.some((tag) =>
        tag.toLowerCase().includes(search.toLowerCase())
      );

    return matchesFilter && matchesSearch;
  });

  return (
    <AppShell
      title="Explorar">
      {message && (
        <div className="mb-4 rounded-2xl bg-yellow-100 p-3 text-sm font-bold">
          {message}
        </div>
      )}

      <input
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        placeholder="Buscar por lugar, região ou tag..."
        className="mb-4 w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-sm"
      />

      <div className="-mx-5 mb-4 flex gap-2 overflow-x-auto px-5 pb-2">
        {filters.map((filter) => (
          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={`shrink-0 rounded-full px-4 py-2 text-sm font-bold ${
              activeFilter === filter
                ? "bg-yellow-300 text-black"
                : "bg-zinc-100 text-zinc-600"
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {filteredPlaces.map((place) => {
          const added = isAdded(place.id);
          const savedPeriod = getSavedPeriod(place.id);

          return (
            <article
              key={place.id}
              className={`rounded-3xl border p-4 shadow-sm ${
                added
                  ? "border-yellow-300 bg-yellow-50"
                  : "border-zinc-200 bg-white"
              }`}
            >
              <button
                onClick={() => setSelectedPlace(place)}
                className="w-full text-left"
              >
                <div className="flex gap-4">
                  <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-yellow-100 text-4xl">
                    {place.emoji}
                  </div>

                  <div className="flex-1">
                    <div className="flex justify-between gap-3">
                      <div>
                        <h2 className="font-black">{place.name}</h2>

                        <p className="text-xs text-zinc-500">
                          {place.type} • {place.region}
                        </p>
                      </div>

                      <span className="text-sm font-bold text-yellow-600">
                        ★ {place.rating}
                      </span>
                    </div>

                    <p className="mt-2 text-sm font-semibold">
                      {place.priceLabel}
                    </p>

                    <div className="mt-2 flex flex-wrap gap-1">
                      {place.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-zinc-100 px-2 py-1 text-[11px] text-zinc-600"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </button>

              {added && (
                <p className="mt-3 rounded-full bg-yellow-300 px-3 py-1 text-xs font-black text-black">
                  ✓ Adicionado em {savedPeriod}
                </p>
              )}

              <label className="mt-3 block text-xs font-bold text-zinc-500">
                Período
              </label>

              <select
                value={selectedPeriods[place.id] || "Quero visitar"}
                onChange={(event) =>
                  setSelectedPeriods({
                    ...selectedPeriods,
                    [place.id]: event.target.value,
                  })
                }
                className="mt-1 w-full rounded-2xl border border-zinc-200 bg-white px-3 py-3 text-sm font-semibold"
              >
                {periods.map((period) => (
                  <option key={period} value={period}>
                    {period}
                  </option>
                ))}
              </select>

              <button
                onClick={() => addToRoute(place)}
                className={`mt-3 w-full rounded-2xl py-3 text-sm font-black ${
                  added ? "bg-black text-white" : "bg-yellow-300 text-black"
                }`}
              >
                {added ? "Atualizar período" : "Adicionar ao roteiro"}
              </button>
            </article>
          );
        })}
      </div>

      {selectedPlace && (
        <div
          onClick={() => setSelectedPlace(null)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.45)",
            zIndex: 99999,
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "center",
          }}
        >
          <div
            onClick={(event) => event.stopPropagation()}
            style={{
              width: "100%",
              maxWidth: "430px",
              maxHeight: "82vh",
              overflowY: "auto",
              background: "white",
              borderTopLeftRadius: "28px",
              borderTopRightRadius: "28px",
              padding: "20px",
              boxShadow: "0 -10px 40px rgba(0,0,0,0.2)",
            }}
          >
            <div
              style={{
                width: "48px",
                height: "6px",
                borderRadius: "999px",
                background: "#d4d4d8",
                margin: "0 auto 16px",
              }}
            />

            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-5xl">{selectedPlace.emoji}</div>

                <h2 className="mt-3 text-2xl font-black">
                  {selectedPlace.name}
                </h2>

                <p className="text-sm text-zinc-500">
                  {selectedPlace.type} • {selectedPlace.region}
                </p>
              </div>

              <button
                onClick={() => setSelectedPlace(null)}
                className="rounded-full bg-zinc-100 px-3 py-2 text-sm font-bold"
              >
                ✕
              </button>
            </div>

            <div className="mt-5 grid grid-cols-3 gap-2 text-center">
              <div className="rounded-2xl bg-zinc-100 p-3">
                <p className="text-xs text-zinc-500">Preço</p>
                <p className="text-sm font-black">
                  {selectedPlace.priceLabel}
                </p>
              </div>

              <div className="rounded-2xl bg-zinc-100 p-3">
                <p className="text-xs text-zinc-500">Risco</p>
                <p className="text-sm font-black">
                  {selectedPlace.risk}/5
                </p>
              </div>

              <div className="rounded-2xl bg-zinc-100 p-3">
                <p className="text-xs text-zinc-500">Duração</p>
                <p className="text-sm font-black">
                  {selectedPlace.duration}
                </p>
              </div>
            </div>

            <section className="mt-5">
              <h3 className="font-black">Descrição</h3>

              <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                {selectedPlace.description}
              </p>
            </section>

            <section className="mt-5 rounded-2xl bg-yellow-100 p-4">
              <h3 className="font-black">Por que visitar?</h3>

              <p className="mt-2 text-sm leading-relaxed text-zinc-700">
                {selectedPlace.whyVisit}
              </p>
            </section>

            <section className="mt-5">
              <h3 className="font-black">Sugestões próximas</h3>

              <div className="mt-2 flex flex-wrap gap-2">
                {selectedPlace.nearby.map((item) => (
                  <span
                    key={item}
                    className="rounded-full bg-zinc-100 px-3 py-2 text-xs font-bold text-zinc-600"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </section>

            <div className="mt-5 grid grid-cols-1 gap-2">
              {selectedPlace.ticketUrl && (
                <a
                  href={selectedPlace.ticketUrl}
                  target="_blank"
                  className="rounded-2xl bg-black py-3 text-center text-sm font-black text-white"
                >
                  Comprar ingresso
                </a>
              )}

              {selectedPlace.menuUrl && (
                <a
                  href={selectedPlace.menuUrl}
                  target="_blank"
                  className="rounded-2xl bg-black py-3 text-center text-sm font-black text-white"
                >
                  Ver cardápio
                </a>
              )}

              <button
                onClick={() => addToRoute(selectedPlace)}
                className="rounded-2xl bg-yellow-300 py-3 text-sm font-black text-black"
              >
                Adicionar ao roteiro
              </button>
            </div>
          </div>
        </div>
      )}
    </AppShell>
  );
}