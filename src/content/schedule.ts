import type { WorkshopSession } from "./types";

/**
 * Workshop schedule — one entry per scheduled run, linked to the catalog by
 * `workshopId`. Add more sessions for the same workshop to run it again; the
 * site lists each workshop with its next session. `null` renders as "TBA".
 *
 * Example of a confirmed session:
 *   { id: "cb-2027-03", workshopId: 6, startDate: "2027-03-08", endDate: "2027-03-12",
 *     location: { city: "Lagos", country: "Nigeria" },
 *     fee: { amount: 1500, currency: "USD", unit: "per participant" } }
 */
// PLACEHOLDER: confirm with client — dates, locations and fees for every session.
export const workshopSessions: WorkshopSession[] = [
  { id: "collective-bargaining-tba", workshopId: 6, startDate: null, location: null, fee: null },
  { id: "budget-defence-tba", workshopId: 9, startDate: null, location: null, fee: null },
  { id: "food-insecurity-tba", workshopId: 10, startDate: null, location: null, fee: null },
  { id: "best-labour-practices-tba", workshopId: 5, startDate: null, location: null, fee: null },
  { id: "cybersecurity-tba", workshopId: 3, startDate: null, location: null, fee: null },
  { id: "trade-union-membership-tba", workshopId: 4, startDate: null, location: null, fee: null },
  { id: "conflict-management-tba", workshopId: 7, startDate: null, location: null, fee: null },
];
