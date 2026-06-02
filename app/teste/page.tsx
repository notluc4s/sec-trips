"use client";

import { useState } from "react";

export default function TestePage() {
  const [count, setCount] = useState(0);

  return (
    <main style={{ padding: 30 }}>
      <h1>Teste de JavaScript</h1>

      <p>Contador: {count}</p>

      <button
        onClick={() => setCount(count + 1)}
        style={{
          padding: 20,
          background: "yellow",
          borderRadius: 12,
          fontWeight: 900,
        }}
      >
        Clicar
      </button>
    </main>
  );
}