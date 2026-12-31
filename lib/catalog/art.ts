/**
 * The illustrations of the services, drawn in code with the cut of the logo: 48 across for every 59 down.
 *
 * Colours are CSS variables, so one drawing works on white, black and blue (see .ill in app/catalog.css):
 * i = ink, b = blue, p = paper, g = grey, s = pale grey, m = dark grey, d = dark blue, c = the card behind it.
 * The part in "mv" moves a little when somebody points at the card.
 */

type Point = [number, number];

const K = 48 / 59;
const fill = (c: string) => ` fill="var(--a${c})"`;
const n = (v: number) => Math.round(v * 10) / 10;
const f = fill;
const R = (x: number, y: number, w: number, h: number, c: string, r = 0, more = "") =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}"${r ? ` rx="${r}"` : ""}${fill(c)}${more}/>`;
const P = (points: Point[], c: string) =>
  `<path d="M${points.map(([x, y]) => `${n(x)} ${n(y)}`).join("L")}Z"${fill(c)} stroke="var(--a${c})" stroke-width="3" stroke-linejoin="round"/>`;
const L = (d: string, c: string, w = 4) =>
  `<path d="${d}" fill="none" stroke="var(--a${c})" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const C = (x: number, y: number, r: number, c: string, more = "") => `<circle cx="${x}" cy="${y}" r="${r}"${fill(c)}${more}/>`;
/** Slanted on the right, like the arm of the logo. */
const arm = (x: number, y: number, w: number, h: number, c: string) => P([[x, y], [x + w, y], [x + w - h * K, y + h], [x, y + h]], c);
/** Slanted on both sides. */
const lean = (x: number, y: number, w: number, h: number, c: string) => P([[x + h * K, y], [x + w + h * K, y], [x + w, y + h], [x, y + h]], c);
const mv = (part: string, x: number, y: number) => `<g class="mv" style="--x:${x}px;--y:${y}px">${part}</g>`;
/** A plate seen from above: its front edge at y, going back along the cut. */
const plate = (x: number, y: number, w: number, d: number, c: string, e: string) => {
  const k = d * K;
  return (
    P([[x, y], [x + w, y], [x + w, y + 9], [x, y + 9]], e) +
    P([[x + w, y], [x + w + k, y - d], [x + w + k, y - d + 9], [x + w, y + 9]], e) +
    P([[x, y], [x + w, y], [x + w + k, y - d], [x + k, y - d]], c)
  );
};
const flat = (x: number, y: number, part: string) => `<g transform="matrix(1 0 ${(-K).toFixed(4)} 1 ${x} ${y})">${part}</g>`;

const DRAWINGS: Record<string, [name: string, drawing: string]> = {
  custom: ["Layers", plate(24, 152, 140, 62, "g", "m")+mv(plate(24, 121, 140, 62, "b", "d"), 0, 4)+plate(24, 88, 140, 62, "i", "m")
    + flat(24, 88, R(11, -51, 24, 40, "p", 2)+R(44, -51, 84, 8, "g", 2)+R(44, -11, 12, 0, "p")+R(44, -24, 14, 13, "p", 1)+R(64, -32, 14, 21, "p", 1)+R(84, -27, 14, 16, "p", 1)+R(104, -38, 14, 27, "b", 1))],
  web: ["Website", lean(8, 44, 150, 124, "s")+R(34, 22, 172, 130, "i", 7)+R(39, 42, 162, 105, "p", 3)+C(46, 32, 3, "p")+C(56, 32, 3, "p")+C(66, 32, 3, "p")+R(82, 28, 72, 8, "g", 4)
    + arm(50, 54, 140, 42, "b")+R(60, 63, 52, 8, "p", 2)+R(60, 77, 34, 6, "p", 2)+R(48, 107, 42, 29, "s", 2)+R(99, 107, 42, 29, "s", 2)+R(150, 107, 40, 29, "s", 2)
    + mv('<path d="M168 98l0 58 14.500-12.500 9.500 21.500 11-5-9.500-21 19-2z" fill="var(--ai)" stroke="var(--ap)" stroke-width="5" stroke-linejoin="round" paint-order="stroke"/>', -9, -9)],
  webapp: ["Dashboard", R(16, 20, 180, 128, "i", 7)+R(26, 31, 34, 106, "m", 3)+R(32, 39, 22, 6, "b", 2)+R(32, 53, 22, 5, "g", 2)+R(32, 65, 22, 5, "g", 2)+R(32, 77, 22, 5, "g", 2)+R(70, 31, 54, 9, "p", 2)+R(70, 45, 32, 5, "g", 2)
    + [[68, 34], [88, 52], [108, 42], [128, 68]].map((q, i) => P([[q[0], 137-q[1]+11], [q[0]+12, 137-q[1]], [q[0]+12, 136], [q[0], 136]], i===3?"b":"p")).join("")
    + R(162, 31, 24, 24, "m", 3)+mv(R(144, 92, 80, 76, "p", 6, ' stroke="var(--ai)" stroke-width="4"')+C(184, 117, 11, "b")+'<path d="M164 151c0-22 40-22 40 0z"'+f("i")+"/>"+R(166, 156, 36, 5, "g", 2), 0, -6)],
  mobile: ["Phone", lean(20, 40, 132, 122, "s")+R(76, 8, 88, 168, "i", 17)+R(82, 14, 76, 156, "p", 12)+R(107, 19, 26, 6, "i", 3)
    + R(91, 36, 58, 40, "b", 5)+'<path d="M113 46l0 20 17-10z"'+f("p")+' stroke="var(--ap)" stroke-width="3" stroke-linejoin="round"/>'+[0, 1, 2].map((c) => R(91+c*21, 86, 16, 16, c===1?"b":"i", 4)+R(91+c*21, 109, 16, 16, c===2?"g":"i", 4)).join("")+R(91, 136, 58, 7, "g", 3)+R(91, 149, 36, 7, "g", 3)
    + mv(R(134, 58, 88, 42, "i", 8, ' stroke="var(--ac)" stroke-width="5" paint-order="stroke"')+C(154, 79, 10, "b")+R(171, 69, 40, 7, "p", 3)+R(171, 82, 26, 6, "g", 3), 0, -7)],
  ai: ["AI", L("M82 60H52L36 40M82 92H28M82 124H52L36 144M158 60h30l16-20M158 92h54M158 124h30l16 20", "g", 4)+C(33, 36, 8, "i")+C(24, 92, 8, "i")+C(33, 148, 8, "i")+C(207, 36, 8, "i")+C(216, 92, 8, "b")+C(207, 148, 8, "i")
    + [94, 111, 128, 145].map((x) => L("M"+x+" 40v104", "i", 6)).join("")+R(76, 48, 88, 88, "i", 10)+R(86, 58, 68, 68, "m", 5)
    + mv('<path d="M120 62c3 20 10 27 30 30-20 3-27 10-30 30-3-20-10-27-30-30 20-3 27-10 30-30z"'+f("b")+"/>"+'<path d="M146 64c1 6 3 8 9 9-6 1-8 3-9 9-1-6-3-8-9-9 6-1 8-3 9-9z"'+f("p")+"/>", 0, -3)],
  pay: ["Payments", '<g transform="rotate(-9 120 92)">'+mv(R(56, 30, 140, 88, "b", 9), 7, -7)+R(34, 54, 146, 92, "i", 9)+R(34, 72, 146, 15, "m")+R(48, 100, 26, 20, "p", 4)+L("M48 110h26M61 100v20", "m", 2)+R(48, 128, 58, 7, "g", 3)+"</g>"
    + C(190, 132, 30, "p", ' stroke="var(--ai)" stroke-width="4"')+L("M177 125h24l-7-8M203 139h-24l7 8", "b", 5)],
  care: ["Hosting", '<path d="M60 92c-24 0-34-32-10-42 2-32 46-42 62-16 24-10 48 10 42 32 26 2 26 26 6 26z"'+f("b")+' class="mv" style="--x:0px;--y:-6px"/>'
    + [0, 1, 2].map((k) => { const y=72+k*33; return R(44, y, 128, 27, "i", 5, ' stroke="var(--ac)" stroke-width="5" paint-order="stroke"')+C(58, y+13.5, 4, k===1?"b":"p")+C(71, y+13.5, 4, "g")+L("M118 "+(y+13.5)+"h40", "g", 5); }).join("")
    + '<path d="M178 98l30 10v24c0 20-14 32-30 38-16-6-30-18-30-38v-24z"'+f("p")+' stroke="var(--ai)" stroke-width="4" stroke-linejoin="round"/>'+L("M165 134l9 10 18-21", "b", 6)],
  shop: ["Online shop", lean(4, 60, 150, 108, "s")+R(46, 66, 148, 98, "i", 4)+R(54, 82, 132, 74, "p", 2)+R(64, 96, 48, 38, "s", 2)+R(126, 92, 46, 64, "i", 2)+C(163, 126, 3, "p")+R(64, 140, 48, 7, "g", 2)
    + [0, 1, 2, 3, 4].map((k) => { const x=38+k*33; return P([[x+(k<3?8-k*2:4-k*1), 26], [x+33-(k>1?(k-1)*2:0), 26], [x+33, 62], [x, 62]], k%2?"p":"b")+'<path d="M'+x+" 61h33v5a16.500 13 0 0 1-33 0z\""+f(k%2?"p":"b")+' stroke="var(--ai)" stroke-width="2.500"/>'; }).join("")
    + mv(R(150, 120, 56, 48, "b", 4, ' stroke="var(--ac)" stroke-width="5" paint-order="stroke"')+L("M165 130v-9a13 13 0 0 1 26 0v9", "i", 5)+L("M168 145c5 9 15 9 20 0", "p", 5), 0, -6)],
  security: ["Security", '<path d="M120 10l72 24v54c0 46-34 74-72 88-38-14-72-42-72-88V34z"'+f("i")+' stroke="var(--ai)" stroke-width="4" stroke-linejoin="round"/>'
    + mv('<path d="M184 41v47c0 40-29 65-64 78-9-4-17-8-25-13z"'+f("b")+' stroke="var(--ab)" stroke-width="3" stroke-linejoin="round"/>', 4, 3)
    + R(90, 82, 60, 46, "p", 6)+L("M102 82v-13a18 18 0 0 1 36 0v13", "p", 9)+C(120, 101, 7, "i")+L("M120 104v11", "i", 6)],
  data: ["Data and reports", '<path d="M28 44v96c0 11 26 20 58 20s58-9 58-20V44z"'+f("i")+"/>"+'<ellipse cx="86" cy="44" rx="58" ry="19"'+f("g")+"/>"+'<ellipse cx="86" cy="44" rx="42" ry="11"'+f("m")+"/>"
    + L("M28 76c0 11 26 20 58 20s58-9 58-20M28 108c0 11 26 20 58 20s58-9 58-20", "g", 4)+C(44, 72, 4, "b")+C(44, 105, 4, "p")+C(44, 137, 4, "p")
    + mv(R(110, 74, 114, 92, "p", 7, ' stroke="var(--ai)" stroke-width="4"')+L("M124 146l24-26 20 14 38-46", "b", 7)+L("M190 86h17v17", "b", 7), 0, -7)],
};

export type Art = { name: string; svg: string };

export const ART: Record<string, Art> = Object.fromEntries(
  Object.entries(DRAWINGS).map(([id, [name, drawing]]) => [id, { name, svg: `<svg viewBox="0 0 240 184" aria-hidden="true" focusable="false">${drawing}</svg>` }])
);

export const artOf = (id: string): Art => (Object.hasOwn(ART, id) ? ART[id] : ART.custom);
