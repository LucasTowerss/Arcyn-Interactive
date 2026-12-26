"use client";

/** Only used when the page frame itself fails, so it brings its own styles. */
export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, minHeight: "100vh", display: "grid", placeItems: "center", background: "#080a0f", color: "#fff", font: "18px/1.6 system-ui, sans-serif", textAlign: "center" }}>
        <title>ARCYN Interactive</title>
        <main style={{ padding: 24 }}>
          <h1 style={{ fontSize: 34, lineHeight: 1.2 }}>The website could not load</h1>
          <p style={{ color: "#a1a8b7" }}>Trying again often helps.</p>
          <button type="button" onClick={reset} style={{ marginTop: 16, minHeight: 48, padding: "0 28px", border: 0, borderRadius: 8, background: "#3666f0", color: "#fff", font: "inherit", fontWeight: 600, cursor: "pointer" }}>Try again</button>
        </main>
      </body>
    </html>
  );
}
