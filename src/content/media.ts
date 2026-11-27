import type { ImageAsset } from "./types";

/** Image library. A CMS would return these as asset references. */
export const images = {
  logo: {
    src: "/images/tipses-logo.webp",
    alt: "TIPSES Upskilling Inc.",
    width: 500,
    height: 138,
  },
  torontoSkyline: {
    src: "/images/toronto-skyline.jpg",
    alt: "Aerial view of the CN Tower and downtown Toronto skyline at golden hour",
    width: 1200,
    height: 1500,
  },
  facilitatorGroup: {
    src: "/images/facilitator-group-discussion.webp",
    alt: "Facilitator guiding a group discussion",
    width: 736,
    height: 1308,
  },
  learnersCollaborating: {
    src: "/images/learners-collaborating.webp",
    alt: "TIPSES learners collaborating",
    width: 960,
    height: 640,
  },
  trainingParticipants: {
    src: "/images/training-session-participants.webp",
    alt: "Participants in a TIPSES training session",
    width: 1080,
    height: 1312,
  },
  officeTraining: {
    src: "/images/office-training-session.jpg",
    alt: "Facilitator presenting to professionals in a modern office training session",
    width: 2000,
    height: 1333,
  },
} satisfies Record<string, ImageAsset>;
