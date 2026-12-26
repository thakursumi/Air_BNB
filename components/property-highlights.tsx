import { Bath, BedDouble, KeyRound, MapPin, Users } from "lucide-react";
import { PROPERTY } from "@/lib/site-data";

const HIGHLIGHTS = [
  {
    icon: BedDouble,
    label: `${PROPERTY.bedrooms} Bedrooms`,
    detail: "The Sun Room & The Sky Room",
  },
  {
    icon: Users,
    label: `Up to ${PROPERTY.maximumGuests} Guests`,
    detail: "Extra bedding by arrangement",
  },
  {
    icon: Bath,
    label: `${PROPERTY.bathrooms} Bathrooms`,
    detail: "Step-free ground-floor layout",
  },
  {
    icon: KeyRound,
    label: "Entire Private Residence",
    detail: "Independent guest entrance",
  },
  {
    icon: MapPin,
    label: PROPERTY.neighborhood,
    detail: "Patrakar Puram area",
  },
] as const;

export function PropertyHighlights() {
  return (
    <section
      className="property-highlights"
      aria-label="Key residence highlights"
    >
      <ul className="property-highlights-grid">
        {HIGHLIGHTS.map(({ icon: Icon, label, detail }) => (
          <li key={label} className="property-highlight-item">
            <span className="property-highlight-icon" aria-hidden="true">
              <Icon size={18} strokeWidth={1.35} />
            </span>
            <div className="property-highlight-copy">
              <strong>{label}</strong>
              <span>{detail}</span>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
