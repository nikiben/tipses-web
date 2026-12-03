import type { Organization } from "./types";

/**
 * Organization profile — single source for contact details and social channels.
 * Used by the footer, the contact page and form error messages.
 */
export const organization: Organization = {
  name: "TIPSES Upskilling Inc.",
  email: "skill@tipses.ca",
  // PLACEHOLDER: confirm with client — phone number looks like a dummy value.
  phone: { display: "(+1) 647-709-0452", tel: "+16477090452" },
  address: { locality: "Toronto", region: "Ontario", country: "Canada" },
  // PLACEHOLDER: confirm with client — social profile URLs.
  socials: [
    { platform: "x", label: "X (Twitter)", url: "#" },
    { platform: "youtube", label: "YouTube", url: "#" },
    { platform: "instagram", label: "Instagram", url: "#" },
  ],
};
