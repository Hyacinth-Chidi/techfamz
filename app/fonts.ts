import { Archivo } from "next/font/google";
import localFont from "next/font/local";

/*
  Archivo in three cuts: the text, "wide" for the large headings and "mid" for headings of articles and lists.
  One file that can do every width weighs 90 KB; these three weigh 64 KB, and next/font makes a stand-in of the right
  width for each, so nothing moves when they arrive.

  The files in app/fonts are Google's own (Archivo v25, weight 800, width 125% and 112.5%, licence in OFL.txt).
  The "latin-ext" and "vietnamese" files hold letters such as ọ, ẹ, ṣ and ₦, and load only on pages that use them.
  next/font reads these calls when it builds, so every value has to be written out.
*/

const text = Archivo({ variable: "--font-archivo", subsets: ["latin"] });

const wide = localFont({
  src: "./fonts/archivo-wide.woff2",
  weight: "800",
  variable: "--font-archivo-wide",
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",
    },
  ],
});

const wideLatinExt = localFont({
  src: "./fonts/archivo-wide-latin-ext.woff2",
  weight: "800",
  variable: "--font-archivo-wide-latin-ext",
  preload: false,
  adjustFontFallback: false,
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF",
    },
  ],
});

const wideVietnamese = localFont({
  src: "./fonts/archivo-wide-vietnamese.woff2",
  weight: "800",
  variable: "--font-archivo-wide-vietnamese",
  preload: false,
  adjustFontFallback: false,
  declarations: [{ prop: "unicode-range", value: "U+0300-0301, U+0303, U+0309, U+0323, U+1EA0-1EF9" }],
});

const mid = localFont({
  src: "./fonts/archivo-mid.woff2",
  weight: "700 900",
  variable: "--font-archivo-mid",
  preload: false,
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",
    },
  ],
});

const midLatinExt = localFont({
  src: "./fonts/archivo-mid-latin-ext.woff2",
  weight: "700 900",
  variable: "--font-archivo-mid-latin-ext",
  preload: false,
  adjustFontFallback: false,
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF",
    },
  ],
});

const midVietnamese = localFont({
  src: "./fonts/archivo-mid-vietnamese.woff2",
  weight: "700 900",
  variable: "--font-archivo-mid-vietnamese",
  preload: false,
  adjustFontFallback: false,
  declarations: [{ prop: "unicode-range", value: "U+0300-0301, U+0303, U+0309, U+0323, U+1EA0-1EF9" }],
});

/** Goes on <html>. globals.css turns these into font-sans, font-wide and font-mid. */
export const fontVariables = [text, wide, wideLatinExt, wideVietnamese, mid, midLatinExt, midVietnamese]
  .map((font) => font.variable)
  .join(" ");
