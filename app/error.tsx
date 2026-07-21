"use client";
export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <main className="error-page">
      <span className="eyebrow">SYSTEM NOTICE</span>
      <h1>This workspace could not load.</h1>
      <p>No information was sent. You can safely retry the page.</p>
      <button className="button" onClick={reset}>
        Try again
      </button>
    </main>
  );
}
