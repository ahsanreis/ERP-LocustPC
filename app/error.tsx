"use client";

import { useEffect } from "react";

type ErrorPageProps = {
  error: Error & { digest?: string };
  unstable_retry: () => void;
};

export default function ErrorPage({ error, unstable_retry }: ErrorPageProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="error-state" aria-labelledby="error-title">
      <p className="eyebrow">Storefront interrupted</p>
      <h1 id="error-title">We could not load this page.</h1>
      <p>The store is still here. Please try loading this page again.</p>
      <button className="button button-primary" type="button" onClick={unstable_retry}>
        Try again
      </button>
    </section>
  );
}
