"use client";

import { useEffect } from "react";

type GlobalErrorProps = {
  error: Error & { digest?: string };
  unstable_retry: () => void;
};

export default function GlobalError({ error, unstable_retry }: GlobalErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en">
      <body
        style={{
          alignItems: "center",
          background: "#07090d",
          color: "#f4f7fb",
          display: "flex",
          fontFamily: "Arial, Helvetica, sans-serif",
          justifyContent: "center",
          margin: 0,
          minHeight: "100vh",
          padding: "24px",
        }}
      >
        <title>Locust Store is unavailable</title>
        <main style={{ maxWidth: "560px" }}>
          <p style={{ color: "#ffd52e", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase" }}>
            Locust Store
          </p>
          <h1 style={{ fontSize: "clamp(2.5rem, 8vw, 4.5rem)", lineHeight: 0.95, margin: "0 0 20px" }}>
            The storefront needs a refresh.
          </h1>
          <p style={{ color: "#b9c4d0", lineHeight: 1.6, marginBottom: "28px" }}>
            Please try again. If the issue persists, return shortly while we restore the service.
          </p>
          <button
            type="button"
            onClick={unstable_retry}
            style={{
              background: "#ffd52e",
              border: 0,
              color: "#0a0c10",
              cursor: "pointer",
              fontSize: "1rem",
              fontWeight: 800,
              padding: "14px 20px",
            }}
          >
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}
