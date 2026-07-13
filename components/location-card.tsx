import type { StoreLocation } from "@/lib/types";

type LocationCardProps = {
  location: StoreLocation;
};

export function LocationCard({ location }: LocationCardProps) {
  return (
    <article className="location-card">
      <p className="eyebrow">{location.city}</p>
      <h3>{location.name}</h3>
      <p>{location.address}</p>
      <dl>
        <div>
          <dt>Phone</dt>
          <dd>{location.phone}</dd>
        </div>
        <div>
          <dt>Hours</dt>
          <dd>{location.hours}</dd>
        </div>
      </dl>
    </article>
  );
}
