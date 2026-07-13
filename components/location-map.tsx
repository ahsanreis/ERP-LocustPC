import type { StoreLocation } from "@/lib/types";

type LocationMapProps = {
  location: StoreLocation;
};

export function LocationMap({ location }: LocationMapProps) {
  return (
    <div className="map-panel">
      <iframe
        title={`${location.name} map`}
        src={location.mapUrl}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );
}
