import BottomNav from "@/components/BottomNav";

type AppShellProps = {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  showBack?: boolean;
};

export default function AppShell({
  title,
  subtitle,
  children,
  showBack = true,
}: AppShellProps) {
  const headerHeight = showBack ? (subtitle ? 118 : 88) : 82;

  return (
    <main
      style={{
        position: "fixed",
        inset: 0,
        overflow: "hidden",
        background: "#f4f4f5",
        color: "#09090b",
      }}
    >
      <div
        style={{
          position: "relative",
          width: "100%",
          maxWidth: "430px",
          height: "100%",
          margin: "0 auto",
          background: "white",
          boxShadow: "0 0 30px rgba(0,0,0,0.08)",
          overflow: "hidden",
        }}
      >
        <header
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: `${headerHeight}px`,
            background: "white",
            borderBottom: "1px solid #e4e4e7",
            padding: showBack ? "14px 20px 12px" : "20px 20px 12px",
            zIndex: 20,
          }}
        >
          {showBack && (
            <a
              href="/"
              style={{
                display: "inline-block",
                marginBottom: "8px",
                fontSize: "13px",
                color: "#71717a",
                textDecoration: "none",
              }}
            >
              ← Voltar
            </a>
          )}

          <h1
            style={{
              fontSize: showBack ? "28px" : "26px",
              lineHeight: showBack ? "32px" : "30px",
              fontWeight: 900,
              margin: 0,
            }}
          >
            {title}
          </h1>

          {subtitle && (
            <p
              style={{
                marginTop: "4px",
                marginBottom: 0,
                fontSize: "13px",
                color: "#52525b",
              }}
            >
              {subtitle}
            </p>
          )}
        </header>

        <section
          style={{
            position: "absolute",
            top: `${headerHeight}px`,
            left: 0,
            right: 0,
            bottom: "82px",
            overflowY: "auto",
            padding: "16px 20px 40px",
            WebkitOverflowScrolling: "touch",
          }}
        >
          {children}
        </section>
      </div>

      <BottomNav />
    </main>
  );
}