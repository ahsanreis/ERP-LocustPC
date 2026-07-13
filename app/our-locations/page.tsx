import { LocationCard } from "@/components/location-card";
import { LocationMap } from "@/components/location-map";
import { getLocations } from "@/lib/api";

export const metadata = {
  title: "Our Locations | Locust Store",
  description: "Find Locust Store locations, service hours, and contact details.",
};

export default async function OurLocationsPage() {
  const locations = await getLocations();
  const primaryLocation = locations[0];

  return (
    <div className="page-shell">
      <section className="page-hero">
        <p className="eyebrow">Our Locations</p>
        <h1>Pickup counters and service desks for your next hardware move.</h1>
        <p>
          Visit Locust Store for component pickup, build checks, repair intake,
          and upgrade planning.
        </p>
      </section>

      <section className="locations-page-grid">
        <div className="locations-list">
          {locations.map((location) => (
            <LocationCard key={location.id} location={location} />
          ))}
        </div>
        <LocationMap location={primaryLocation} />
      </section>
    </div>
  );
}
