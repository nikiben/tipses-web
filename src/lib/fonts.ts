import { Bricolage_Grotesque, Instrument_Sans, Instrument_Serif } from "next/font/google";

/** Display face: headings, numbers, large UI labels. Variable weight + optical size. */
export const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: "variable",
  axes: ["opsz"],
  variable: "--font-bricolage",
  display: "swap",
});

/** Body face. */
export const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-instrument-sans",
  display: "swap",
});

/** Italic accent face used for emphasised words in headings. */
export const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

export const fontVariables = [
  bricolage.variable,
  instrumentSans.variable,
  instrumentSerif.variable,
].join(" ");
