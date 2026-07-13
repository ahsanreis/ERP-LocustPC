import Link from "next/link";

export default function NotFound() {
  return (
    <section className="error-state" aria-labelledby="not-found-title">
      <p className="eyebrow">404</p>
      <h1 id="not-found-title">That hardware aisle does not exist.</h1>
      <p>Return to the storefront to continue browsing components and service desks.</p>
      <Link className="button button-primary" href="/">
        Back to home
      </Link>
    </section>
  );
}
