import type { Stat } from "./types";

/** Reach figures shown on Home and Impact. Values are numbers; formatting happens at render. */
// PLACEHOLDER: confirm with client — reach figures need verification.
export const reachStats: Stat[] = [
  { id: "professionals-trained", value: 2000, suffix: "+", label: "Professionals trained" },
  { id: "partner-organizations", value: 120, suffix: "", label: "Partner organizations" },
  { id: "countries-reached", value: 20, suffix: "", label: "Countries reached" },
  { id: "workshops-delivered", value: 200, suffix: "+", label: "Workshops delivered" },
];
