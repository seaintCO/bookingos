import Link from "next/link";
export default function NotFound() {
  return (
    <main className="error-page">
      <span className="eyebrow">404 · BOOKING OS</span>
      <h1>That page is not in the system.</h1>
      <p>
        Return to the interactive demonstration or review the available
        packages.
      </p>
      <div>
        <Link className="button" href="/">
          Open sandbox
        </Link>
        <Link href="/packages">View packages</Link>
      </div>
    </main>
  );
}
