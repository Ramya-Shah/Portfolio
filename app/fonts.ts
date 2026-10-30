import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";

export const display = Bricolage_Grotesque({
  subsets: ["latin"],
  axes: ["wdth", "opsz"],
  variable: "--font-display",
});

export const body = Instrument_Sans({ subsets: ["latin"], variable: "--font-body" });
