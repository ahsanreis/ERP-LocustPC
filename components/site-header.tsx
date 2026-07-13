import Link from "next/link";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Our Products", href: "/our-products" },
  { label: "Our Location", href: "/our-locations" },
  { label: "Login", href: "/login" },
];

export function SiteHeader() {
  return (
    <header className="site-header">
      <Link className="brand-mark" href="/" aria-label="Locust Store home">
        <span className="brand-icon" aria-hidden="true">
          LS
        </span>
        <span>
          <span className="brand-name">Locust Store</span>
          <span className="brand-tagline">Computer Hardware</span>
        </span>
      </Link>

      <nav className="site-nav" aria-label="Primary navigation">
        {navItems.map((item) => (
          <Link key={item.href} href={item.href}>
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
