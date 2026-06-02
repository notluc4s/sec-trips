"use client";

import { usePathname } from "next/navigation";
import { useState } from "react";

const navItems = [
  {
    label: "Início",
    icon: "🏠",
    href: "/",
  },
  {
    label: "Explorar",
    icon: "🔎",
    href: "/explorar",
  },
  {
    label: "Roteiro",
    icon: "📋",
    href: "/roteiro",
  },
  {
    label: "Checklist",
    icon: "🎒",
    href: "/checklist",
  },
];

const moreItems = [
  {
    icon: "💰",
    title: "Orçamento",
    subtitle: "Controle seus gastos",
    href: "/orcamento",
  },
  {
    icon: "📢",
    title: "Avisos",
    subtitle: "Comunicados oficiais",
    href: "/avisos",
  },
  {
    icon: "📅",
    title: "Cronograma",
    subtitle: "Programação oficial",
    href: "/cronograma",
  },
  {
    icon: "📚",
    title: "Histórico",
    subtitle: "Viagens anteriores da SEC",
    href: "/historico",
  },
  {
    icon: "🔐",
    title: "Administração",
    subtitle: "Acesso da diretoria",
    href: "/admin",
  },
];

const moreRoutes = [
  "/orcamento",
  "/avisos",
  "/cronograma",
  "/historico",
  "/admin",
];

export default function BottomNav() {
  const pathname = usePathname();
  const [showMore, setShowMore] = useState(false);

  const isMoreActive = moreRoutes.includes(pathname);

  return (
    <>
      <nav
        style={{
          position: "fixed",
          left: 0,
          right: 0,
          bottom: 0,
          height: "82px",
          zIndex: 9999,
          background: "rgba(255,255,255,0.98)",
          borderTop: "1px solid #e4e4e7",
          boxShadow: "0 -8px 30px rgba(0,0,0,0.08)",
          padding: "8px 12px 10px",
          backdropFilter: "blur(12px)",
        }}
      >
        <div
          style={{
            maxWidth: "430px",
            height: "100%",
            margin: "0 auto",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-around",
            gap: "4px",
          }}
        >
          {navItems.map((item) => {
            const active = pathname === item.href;

            return (
              <a
                key={item.href}
                href={item.href}
                style={{
                  flex: 1,
                  textAlign: "center",
                  textDecoration: "none",
                  color: active ? "#a16207" : "#71717a",
                  background: active ? "#fef3c7" : "transparent",
                  borderRadius: "16px",
                  padding: "8px 4px",
                  fontSize: "11px",
                  fontWeight: active ? 900 : 600,
                }}
              >
                <span style={{ display: "block", fontSize: "16px" }}>
                  {item.icon}
                </span>

                <span style={{ display: "block", marginTop: "2px" }}>
                  {item.label}
                </span>
              </a>
            );
          })}

          <button
            type="button"
            onClick={() => setShowMore(true)}
            style={{
              flex: 1,
              textAlign: "center",
              border: 0,
              cursor: "pointer",
              color: isMoreActive ? "#a16207" : "#71717a",
              background: isMoreActive ? "#fef3c7" : "transparent",
              borderRadius: "16px",
              padding: "8px 4px",
              fontSize: "11px",
              fontWeight: isMoreActive ? 900 : 600,
            }}
          >
            <span style={{ display: "block", fontSize: "16px" }}>☰</span>

            <span style={{ display: "block", marginTop: "2px" }}>
              Mais
            </span>
          </button>
        </div>
      </nav>

      {showMore && (
        <div
          onClick={() => setShowMore(false)}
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

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "16px",
              }}
            >
              <h2 style={{ fontSize: "20px", fontWeight: 900 }}>
                Mais opções
              </h2>

              <button
                type="button"
                onClick={() => setShowMore(false)}
                style={{
                  border: 0,
                  borderRadius: "999px",
                  background: "#f4f4f5",
                  padding: "8px 12px",
                  fontWeight: 700,
                  cursor: "pointer",
                }}
              >
                ✕
              </button>
            </div>

            <div style={{ display: "grid", gap: "12px" }}>
              {moreItems.map((item) => (
                <a
                  key={item.title}
                  href={item.href}
                  style={{
                    display: "flex",
                    gap: "14px",
                    alignItems: "center",
                    padding: "16px",
                    borderRadius: "18px",
                    background: "#f4f4f5",
                    color: "black",
                    textDecoration: "none",
                  }}
                >
                  <span style={{ fontSize: "24px" }}>{item.icon}</span>

                  <div>
                    <p style={{ fontWeight: 900 }}>{item.title}</p>

                    <p style={{ fontSize: "12px", color: "#71717a" }}>
                      {item.subtitle}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}