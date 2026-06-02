"use client";

import { useEffect, useState } from "react";
import AppShell from "@/components/AppShell";

type RouteItem = {
  id?: string;
  name: string;
  type: string;
  price: number;
  priceLabel: string;
  rating: string;
  emoji: string;
  period: string;
  actualPrice?: number;
};

type Expense = {
  id: number;
  title: string;
  category: string;
  value: number;
  icon: string;
};

const defaultExpenses: Expense[] = [];

const categories = [
  { name: "Alimentação", icon: "🍽️" },
  { name: "Transporte", icon: "🚕" },
  { name: "Lazer", icon: "🍻" },
  { name: "Ingresso", icon: "🎟️" },
  { name: "Compras", icon: "🛍️" },
  { name: "Outro", icon: "💸" },
];

function formatMoney(value: number) {
  return value.toFixed(2).replace(".", ",");
}

function parseMoney(valueToParse: string) {
  return Number(valueToParse.replace(",", "."));
}

function getRouteKey(item: RouteItem) {
  return item.id || item.name;
}

export default function OrcamentoPage() {
  const [route, setRoute] = useState<RouteItem[]>([]);
  const [expenses, setExpenses] = useState<Expense[]>(defaultExpenses);

  const [budget, setBudget] = useState<number | null>(null);
  const [budgetInput, setBudgetInput] = useState("");

  const [showExpenseForm, setShowExpenseForm] = useState(false);
  const [editingExpenseId, setEditingExpenseId] = useState<number | null>(null);

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Alimentação");
  const [value, setValue] = useState("");
  const [selectedExpense, setSelectedExpense] = useState<Expense | null>(null);

  const [editingRouteKey, setEditingRouteKey] = useState<string | null>(null);
  const [routeValue, setRouteValue] = useState("");

  useEffect(() => {
    const savedRoute = localStorage.getItem("sec-trips-route");
    const savedExpenses = localStorage.getItem("sec-trips-expenses");
    const savedBudget = localStorage.getItem("sec-trips-budget");

    if (savedRoute) {
      setRoute(JSON.parse(savedRoute));
    }

    if (savedExpenses) {
      setExpenses(JSON.parse(savedExpenses));
    }

    if (savedBudget) {
      setBudget(Number(savedBudget));
    }
  }, []);

  function saveBudget() {
    if (!budgetInput.trim()) return;

    const numericValue = parseMoney(budgetInput);

    if (Number.isNaN(numericValue) || numericValue <= 0) return;

    setBudget(numericValue);
    localStorage.setItem("sec-trips-budget", String(numericValue));
    setBudgetInput("");
  }

  function changeBudget() {
    if (budget === null) return;

    setBudgetInput(String(budget).replace(".", ","));
    setBudget(null);
  }

  function saveExpenses(updatedExpenses: Expense[]) {
    setExpenses(updatedExpenses);
    localStorage.setItem("sec-trips-expenses", JSON.stringify(updatedExpenses));
  }

  function resetExpenseForm() {
    setTitle("");
    setCategory("Alimentação");
    setValue("");
    setEditingExpenseId(null);
    setShowExpenseForm(false);
    setSelectedExpense(null);
  }

  function startNewExpense() {
    setTitle("");
    setCategory("Alimentação");
    setValue("");
    setEditingExpenseId(null);
    setSelectedExpense(null);
    setShowExpenseForm(true);
  }

  function startEditExpense(expense: Expense) {
    setSelectedExpense(expense);
    setTitle(expense.title);
    setCategory(expense.category);
    setValue(String(expense.value).replace(".", ","));
    setEditingExpenseId(expense.id);
    setShowExpenseForm(false);
  }

  function saveExpense() {
    if (!title.trim()) return;
    if (!value.trim()) return;

    const numericValue = parseMoney(value);

    if (Number.isNaN(numericValue) || numericValue <= 0) return;

    const selectedCategory = categories.find((item) => item.name === category);

    if (editingExpenseId) {
      const updatedExpenses = expenses.map((expense) =>
        expense.id === editingExpenseId
          ? {
              ...expense,
              title: title.trim(),
              category,
              value: numericValue,
              icon: selectedCategory?.icon || "💸",
            }
          : expense
      );

      saveExpenses(updatedExpenses);
      resetExpenseForm();
      return;
    }

    const newExpense: Expense = {
      id: Date.now(),
      title: title.trim(),
      category,
      value: numericValue,
      icon: selectedCategory?.icon || "💸",
    };

    saveExpenses([...expenses, newExpense]);
    resetExpenseForm();
  }

  function removeExpense(id: number) {
    const updatedExpenses = expenses.filter((expense) => expense.id !== id);
    saveExpenses(updatedExpenses);
  }

  function startEditRouteValue(item: RouteItem) {
    const key = getRouteKey(item);

    setEditingRouteKey(key);
    setRouteValue(String(item.actualPrice ?? item.price).replace(".", ","));
  }

  function saveRouteValue(itemToEdit: RouteItem) {
    if (!routeValue.trim()) return;

    const numericValue = parseMoney(routeValue);

    if (Number.isNaN(numericValue) || numericValue < 0) return;

    const keyToEdit = getRouteKey(itemToEdit);

    const updatedRoute = route.map((item) =>
      getRouteKey(item) === keyToEdit
        ? { ...item, actualPrice: numericValue }
        : item
    );

    setRoute(updatedRoute);
    localStorage.setItem("sec-trips-route", JSON.stringify(updatedRoute));

    setEditingRouteKey(null);
    setRouteValue("");
  }

  function resetRouteValue(itemToEdit: RouteItem) {
    const keyToEdit = getRouteKey(itemToEdit);

    const updatedRoute = route.map((item) => {
      if (getRouteKey(item) !== keyToEdit) return item;

      const { actualPrice, ...rest } = item;
      return rest;
    });

    setRoute(updatedRoute);
    localStorage.setItem("sec-trips-route", JSON.stringify(updatedRoute));
  }

  const planned = route.reduce(
    (sum, item) => sum + (item.actualPrice ?? item.price),
    0
  );

  const spent = expenses.reduce((total, item) => total + item.value, 0);
  const currentBudget = budget ?? 0;
  const remaining = currentBudget - spent;
  const totalIfEverythingHappens = planned + spent;

  return (
    <AppShell title="Orçamento">
      {budget === null ? (
        <section className="rounded-3xl bg-yellow-100 p-5">
          <h2 className="text-xl font-black">
            Defina seu orçamento
          </h2>

          <p className="mt-2 text-sm text-zinc-600">
            Informe quanto você pretende gastar na viagem. Esse valor ficará
            salvo no seu navegador e poderá ser alterado depois.
          </p>

          <input
            value={budgetInput}
            onChange={(event) => setBudgetInput(event.target.value)}
            placeholder="Ex: 800"
            inputMode="decimal"
            className="mt-4 w-full rounded-2xl border border-zinc-200 px-4 py-3 text-sm"
          />

          <button
            onClick={saveBudget}
            className="mt-3 w-full rounded-2xl bg-yellow-300 py-4 font-black"
          >
            Salvar orçamento
          </button>
        </section>
      ) : (
        <>
          <section className="rounded-3xl bg-gradient-to-br from-yellow-200 to-yellow-400 p-5 shadow-sm">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-zinc-700">
                  Saldo restante
                </p>

                <h2 className="mt-2 text-4xl font-black">
                  R$ {formatMoney(remaining)}
                </h2>

                <p className="mt-2 text-sm text-zinc-700">
                  De um orçamento inicial de R$ {formatMoney(budget)}
                </p>
              </div>

              <button
                onClick={changeBudget}
                className="rounded-full bg-white/70 px-3 py-2 text-xs font-black"
              >
                editar
              </button>
            </div>
          </section>

          <section className="mt-5 grid grid-cols-2 gap-3">
            <div className="rounded-3xl border border-zinc-200 bg-white p-4 shadow-sm">
              <p className="text-xs text-zinc-500">
                Previsto pelo roteiro
              </p>

              <p className="mt-1 text-xl font-black">
                R$ {formatMoney(planned)}
              </p>
            </div>

            <div className="rounded-3xl border border-zinc-200 bg-white p-4 shadow-sm">
              <p className="text-xs text-zinc-500">
                Gasto real
              </p>

              <p className="mt-1 text-xl font-black">
                R$ {formatMoney(spent)}
              </p>
            </div>
          </section>

          <section className="mt-5 rounded-3xl bg-zinc-100 p-4">
            <p className="text-xs text-zinc-500">
              Cenário se fizer todo o roteiro planejado
            </p>

            <p className="mt-1 text-2xl font-black">
              R$ {formatMoney(totalIfEverythingHappens)}
            </p>

            <p className="mt-1 text-xs text-zinc-500">
              Soma dos gastos reais registrados com os lugares planejados.
            </p>
          </section>

          <section className="mt-6">
            <h2 className="mb-3 font-black">
              Valores do roteiro
            </h2>

            {route.length === 0 ? (
              <div className="rounded-3xl border border-dashed border-zinc-300 p-6 text-center text-sm text-zinc-500">
                Nenhum lugar adicionado ainda.
                <br />
                Vá em Explorar e monte seu roteiro.
              </div>
            ) : (
              <div className="space-y-3">
                {route.map((item) => {
                  const routeKey = getRouteKey(item);
                  const usedValue = item.actualPrice ?? item.price;
                  const hasCustomValue = item.actualPrice !== undefined;
                  const isEditingThisItem = editingRouteKey === routeKey;

                  return (
                    <div
                      key={routeKey}
                      className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex min-w-0 items-center gap-3">
                          <div className="shrink-0 text-2xl">
                            {item.emoji}
                          </div>

                          <div className="min-w-0">
                            <p className="truncate text-sm font-black">
                              {item.name}
                            </p>

                            <p className="text-xs text-zinc-500">
                              {item.period}
                            </p>
                          </div>
                        </div>

                        <div className="shrink-0 text-right">
                          <p className="text-sm font-black">
                            R$ {formatMoney(usedValue)}
                          </p>

                          <button
                            onClick={() => startEditRouteValue(item)}
                            className="mt-1 rounded-full bg-yellow-100 px-3 py-1 text-xs font-bold text-yellow-800"
                          >
                            ajustar
                          </button>
                        </div>
                      </div>

                      {hasCustomValue && (
                        <p className="mt-3 rounded-full bg-yellow-100 px-3 py-1 text-xs font-bold text-yellow-800">
                          Valor ajustado manualmente
                        </p>
                      )}

                      {isEditingThisItem && (
                        <div className="mt-3 rounded-2xl bg-zinc-100 p-3">
                          <p className="text-xs font-bold text-zinc-500">
                            Novo valor previsto/real
                          </p>

                          <input
                            value={routeValue}
                            onChange={(event) =>
                              setRouteValue(event.target.value)
                            }
                            inputMode="decimal"
                            className="mt-2 w-full rounded-2xl border border-zinc-200 px-4 py-3 text-sm"
                          />

                          <div className="mt-2 grid grid-cols-2 gap-2">
                            <button
                              onClick={() => saveRouteValue(item)}
                              className="rounded-2xl bg-yellow-300 py-3 text-sm font-black"
                            >
                              Salvar
                            </button>

                            <button
                              onClick={() => setEditingRouteKey(null)}
                              className="rounded-2xl bg-white py-3 text-sm font-black"
                            >
                              Cancelar
                            </button>
                          </div>

                          {hasCustomValue && (
                            <button
                              onClick={() => resetRouteValue(item)}
                              className="mt-2 w-full rounded-2xl bg-white py-3 text-sm font-black text-zinc-500"
                            >
                              Usar estimativa original
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          <section className="mt-6">
            <div className="mb-3 flex items-center justify-between gap-3">
              <h2 className="font-black">
                Gastos registrados
              </h2>

              <button
                onClick={showExpenseForm ? resetExpenseForm : startNewExpense}
                className="rounded-full bg-yellow-100 px-3 py-2 text-sm font-black text-yellow-800"
              >
                {showExpenseForm ? "Cancelar" : "+ Novo"}
              </button>
            </div>

            {showExpenseForm && (
              <div className="mb-4 rounded-3xl bg-zinc-100 p-4">
                <h3 className="font-black">
                  Novo gasto
                </h3>

                <input
                  value={title}
                  onChange={(event) => setTitle(event.target.value)}
                  placeholder="Ex: jantar na Lapa"
                  className="mt-3 w-full rounded-2xl border border-zinc-200 px-4 py-3 text-sm"
                />

                <select
                  value={category}
                  onChange={(event) => setCategory(event.target.value)}
                  className="mt-3 w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-sm"
                >
                  {categories.map((item) => (
                    <option key={item.name} value={item.name}>
                      {item.icon} {item.name}
                    </option>
                  ))}
                </select>

                <input
                  value={value}
                  onChange={(event) => setValue(event.target.value)}
                  placeholder="Valor em R$"
                  inputMode="decimal"
                  className="mt-3 w-full rounded-2xl border border-zinc-200 px-4 py-3 text-sm"
                />

                <button
                  onClick={saveExpense}
                  className="mt-3 w-full rounded-2xl bg-yellow-300 py-4 font-black"
                >
                  Salvar gasto
                </button>
              </div>
            )}

            {expenses.length === 0 ? (
              <div className="rounded-3xl border border-dashed border-zinc-300 p-6 text-center text-sm text-zinc-500">
                Nenhum gasto registrado ainda.
              </div>
            ) : (
              <div className="space-y-3">
                {expenses.map((expense) => (
                  <button
                    key={expense.id}
                    onClick={() => startEditExpense(expense)}
                    className="w-full rounded-2xl border border-zinc-200 bg-white p-4 text-left shadow-sm transition active:scale-[0.99]"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-3">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-zinc-100 text-xl">
                          {expense.icon}
                        </div>

                        <div className="min-w-0">
                          <p className="truncate text-sm font-black">
                            {expense.title}
                          </p>

                          <p className="text-xs text-zinc-500">
                            {expense.category}
                          </p>
                        </div>
                      </div>

                      <div className="shrink-0 text-right">
                        <p className="text-sm font-black">
                          R$ {formatMoney(expense.value)}
                        </p>

                        <p className="mt-1 text-xs font-bold text-zinc-400">
                          tocar para editar
                        </p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </section>

          {selectedExpense && (
            <div
              onClick={resetExpenseForm}
              style={{
                position: "fixed",
                inset: 0,
                background: "rgba(0,0,0,0.45)",
                zIndex: 99999,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "20px",
              }}
            >
              <div
                onClick={(event) => event.stopPropagation()}
                style={{
                  width: "100%",
                  maxWidth: "380px",
                  background: "white",
                  borderRadius: "28px",
                  padding: "20px",
                  boxShadow: "0 20px 60px rgba(0,0,0,0.25)",
                }}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-bold uppercase text-zinc-500">
                      Editar gasto
                    </p>

                    <h2 className="mt-1 text-2xl font-black">
                      {selectedExpense.title}
                    </h2>
                  </div>

                  <button
                    onClick={resetExpenseForm}
                    className="rounded-full bg-zinc-100 px-3 py-2 text-sm font-black"
                  >
                    ✕
                  </button>
                </div>

                <div className="mt-5">
                  <label className="text-xs font-bold text-zinc-500">
                    Nome do gasto
                  </label>

                  <input
                    value={title}
                    onChange={(event) => setTitle(event.target.value)}
                    className="mt-2 w-full rounded-2xl border border-zinc-200 px-4 py-3 text-sm"
                  />
                </div>

                <div className="mt-4">
                  <label className="text-xs font-bold text-zinc-500">
                    Categoria
                  </label>

                  <select
                    value={category}
                    onChange={(event) => setCategory(event.target.value)}
                    className="mt-2 w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-sm"
                  >
                    {categories.map((item) => (
                      <option key={item.name} value={item.name}>
                        {item.icon} {item.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="mt-4">
                  <label className="text-xs font-bold text-zinc-500">
                    Valor
                  </label>

                  <input
                    value={value}
                    onChange={(event) => setValue(event.target.value)}
                    inputMode="decimal"
                    className="mt-2 w-full rounded-2xl border border-zinc-200 px-4 py-3 text-sm"
                  />
                </div>

                <div className="mt-6 grid grid-cols-1 gap-2">
                  <button
                    onClick={saveExpense}
                    className="rounded-2xl bg-yellow-300 py-4 text-sm font-black text-black"
                  >
                    Salvar alterações
                  </button>

                  <button
                    onClick={() => {
                      removeExpense(selectedExpense.id);
                      resetExpenseForm();
                    }}
                    className="rounded-2xl bg-red-100 py-4 text-sm font-black text-red-700"
                  >
                    🗑️ Excluir gasto
                  </button>
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </AppShell>
  );
}