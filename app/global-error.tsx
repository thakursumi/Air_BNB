"use client";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "grid",
          placeItems: "center",
          padding: "24px",
          background: "#f8f0e7",
          color: "#2c1f1b",
          fontFamily: "Georgia, 'Iowan Old Style', serif",
        }}
      >
        <main style={{ maxWidth: 560, border: "1px solid rgba(44,31,27,0.18)", background: "#fffbf6", padding: "36px 32px" }}>
          <p style={{ margin: 0, fontFamily: "system-ui, sans-serif", fontSize: 11, fontWeight: 600, letterSpacing: "0.16em", textTransform: "uppercase", color: "#924326" }}>
            Manishree Residency
          </p>
          <h1 style={{ margin: "12px 0 0", fontSize: 38, fontWeight: 400, lineHeight: 1.05 }}>
            Something unexpected occurred.
          </h1>
          <p style={{ margin: "14px 0 24px", fontFamily: "system-ui, sans-serif", fontSize: 15, lineHeight: 1.65, color: "#594b42" }}>
            Please refresh the page to continue exploring the residence.
          </p>
          <button
            type="button"
            onClick={reset}
            style={{
              minHeight: 46,
              padding: "0 22px",
              border: 0,
              background: "#2c1f1b",
              color: "#fffbf6",
              fontFamily: "system-ui, sans-serif",
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              cursor: "pointer",
            }}
          >
            Reload page
          </button>
        </main>
      </body>
    </html>
  );
}
