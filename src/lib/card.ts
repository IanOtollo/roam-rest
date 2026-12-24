import type { Property } from "./property";

/**
 * A property cut down to what the home page uses (hero, cards, search and filters), so the
 * page doesn't send every room photo, description and review to every visitor. The stay page
 * loads the full record. Emptied fields keep the `Property` shape; if the home page starts
 * showing one of them, stop emptying it here.
 */
export function toCard(p: Property): Property {
  return {
    ...p,
    previousSlugs: [],
    tagline: "",
    locationNote: "",
    locationBlurb: "",
    checkIn: "",
    checkOut: "",
    walkthrough: [],
    units: p.units.map((u) => ({ ...u, note: "", cover: "" })),
    amenities: p.amenities.map((a) => ({ ...a, detail: "" })),
    // Cards only average the ratings.
    reviews: p.reviews.map((r) => ({ ...r, author: "", stayed: "", quote: "" })),
  };
}
