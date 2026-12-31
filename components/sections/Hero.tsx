import localFont from "next/font/local";
import Link from "next/link";
import { cn } from "@/lib/utils";
import styles from "./Hero.module.css";

/* Bodoni Moda (licence in app/fonts/OFL-bodoni-moda.txt). Only this headline uses it, so no other page loads it. */
const bodoni = localFont({ src: "../../app/fonts/bodoni-moda-italic.woff2", weight: "400", style: "italic", variable: "--font-bodoni", adjustFontFallback: "Times New Roman" });

export default function Hero() {
  return (
    <section className={cn("band-black", bodoni.variable, styles.hero)}>
      <div className={styles.stage}>
        <Sheets />
        <span className={styles.blade} aria-hidden="true" />
        <div className={styles.grid}>
          <h1 className={styles.headline}>
            <span className={styles.idea}>
              <span>Bring </span>
              <span>the&nbsp;idea. </span>
            </span>
            <span className={styles.software}>
              <span>We engineer </span>
              <span>the software.</span>
            </span>
          </h1>
          <div className={styles.say}>
            <p>
              <b>Techfamz is a software development company.</b> We turn ideas and complex operations into secure, high-performing platforms.
            </p>
            <div className={styles.links}>
              <Link href="/services" className="under">
                Explore our services
              </Link>
              <Link href="/products" className="under">
                View our products
              </Link>
            </div>
          </div>
          <Link href="/contact" className={styles.start}>
            Start a project
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ─── The background: sheets of light with the slant of the logo ─── */

const HEIGHT = 1000;
const ACROSS = Math.round((HEIGHT * 48) / 59);
/** Where each sheet starts at the top, its width, its colour and how strong it is. */
const SHEETS: [x: number, width: number, colour: number, strength: number][] = [
  [260, 150, 0, 0.16],
  [570, 64, 1, 0.34],
  [740, 170, 2, 0.34],
  [1010, 96, 0, 0.8],
  [1170, 54, 1, 0.95],
  [1280, 230, 2, 0.42],
  [1570, 90, 0, 0.7],
  [1720, 260, 1, 0.5],
  [2040, 120, 2, 0.5],
];
const COLOURS: [colour: string, opacity: number][] = [
  ["#015afe", 0.95],
  ["#0a3fae", 0.95],
  ["#3d82ff", 0.75],
];
/** The sheets whose edge carries a light. */
const LIT = [2, 4, 7];

function Sheets() {
  return (
    <svg className={styles.sheets} viewBox={`0 0 1600 ${HEIGHT}`} preserveAspectRatio="xMidYMin slice" aria-hidden="true" focusable="false">
      <defs>
        {COLOURS.map(([colour, opacity], i) => (
          <linearGradient key={colour} id={`sheet-${i}`} x1="1" y1="0" x2="0" y2="1">
            <stop stopColor={colour} stopOpacity={opacity} />
            <stop offset=".6" stopColor={colour} stopOpacity={opacity * 0.34} />
            <stop offset="1" stopColor={colour} stopOpacity=".02" />
          </linearGradient>
        ))}
        <linearGradient id="sheet-edge" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#fff" stopOpacity=".9" />
          <stop offset=".5" stopColor="#7ba9ff" stopOpacity=".55" />
          <stop offset="1" stopColor="#015afe" stopOpacity="0" />
        </linearGradient>
      </defs>
      {SHEETS.map(([x, width, colour, strength]) => (
        <g key={x}>
          <path d={`M${x} 0h${width}l${-ACROSS} ${HEIGHT}h${-width}z`} fill={`url(#sheet-${colour})`} opacity={strength} />
          <path d={`M${x + width} 0l${-ACROSS} ${HEIGHT}`} stroke="url(#sheet-edge)" strokeWidth="1.5" opacity={Math.min(1, strength + 0.15)} />
        </g>
      ))}
      {LIT.map((sheet, i) => (
        <path
          key={sheet}
          className={styles.light}
          style={{ animationDelay: `${-3.1 * i}s` }}
          d={`M${SHEETS[sheet][0] + SHEETS[sheet][1] + 27} -33l-27 33`}
          stroke="#fff"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      ))}
    </svg>
  );
}
