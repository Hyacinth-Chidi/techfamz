/**
 * Draws a TID card (components/tid/CardFace.tsx) as a picture for the PNG download, without a library.
 * The browser has already placed every word on the page, so the picture copies those places:
 * background, inline SVGs, then the words. It knows nothing else, so a new kind of decoration on the card
 * (a border, a photo) has to be added here too.
 */

type Part = { text: string; top: number; height: number };

/** The edge of the cut goes down 1.229 for every 1 across, like .cut in globals.css. */
const CUT_ANGLE = 1.229;

/** Groups the letters of one word by the line they stand on, because a long word can break. Gives their indexes. */
export function splitAtLines(parts: Part[]): number[][] {
  const lines: number[][] = [];
  parts.forEach((part, i) => {
    const before = parts[i - 1];
    if (before && Math.abs(before.top - part.top) < part.height / 2) lines[lines.length - 1].push(i);
    else lines.push([i]);
  });
  return lines;
}

/** Canvas knows only named widths. The card uses 100% and 125%. */
function canvasFont(style: CSSStyleDeclaration) {
  const width = style.fontStretch === "125%" ? "expanded " : "";
  return `${style.fontWeight} ${width}${style.fontSize} ${style.fontFamily}`;
}

function cutOff(context: CanvasRenderingContext2D, width: number, height: number, cut: number) {
  context.beginPath();
  context.moveTo(0, 0);
  context.lineTo(width, 0);
  context.lineTo(width, height - cut * CUT_ANGLE);
  context.lineTo(width - cut, height);
  context.lineTo(0, height);
  context.closePath();
  context.clip();
}

async function drawPicture(context: CanvasRenderingContext2D, svg: SVGSVGElement, frame: DOMRect) {
  const place = svg.getBoundingClientRect();
  const copy = svg.cloneNode(true) as SVGSVGElement;
  copy.setAttribute("xmlns", "http://www.w3.org/2000/svg");
  // Without a size Firefox draws nothing
  copy.setAttribute("width", String(place.width));
  copy.setAttribute("height", String(place.height));
  // Classes and "currentColor" mean nothing outside the page, so the copy gets the real colours
  const shapes = svg.querySelectorAll("path, rect, circle, polygon");
  copy.querySelectorAll("path, rect, circle, polygon").forEach((shape, i) => {
    shape.setAttribute("fill", getComputedStyle(shapes[i]).fill);
  });

  const image = new Image();
  image.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(copy))}`;
  await image.decode();
  context.drawImage(image, place.left - frame.left, place.top - frame.top, place.width, place.height);
}

function drawText(context: CanvasRenderingContext2D, node: Text, frame: DOMRect) {
  if (!node.parentElement) return;
  const style = getComputedStyle(node.parentElement);
  context.font = canvasFont(style);
  context.fillStyle = style.color;
  context.textBaseline = "alphabetic";

  for (const word of node.data.matchAll(/\S+/g)) {
    // Whole letters, so an accent is never cut from its letter
    const letters = [...new Intl.Segmenter().segment(word[0])].map(({ segment, index }) => {
      const range = document.createRange();
      range.setStart(node, word.index + index);
      range.setEnd(node, word.index + index + segment.length);
      const { left, top, height } = range.getBoundingClientRect();
      return { text: segment, left, top, height };
    });

    for (const line of splitAtLines(letters)) {
      const text = line.map((i) => letters[i].text).join("");
      const { left, top, height } = letters[line[0]];
      const { fontBoundingBoxAscent: ascent, fontBoundingBoxDescent: descent } = context.measureText(text);
      context.fillText(text, left - frame.left, top - frame.top + (height - ascent - descent) / 2 + ascent);
    }
  }
}

export async function cardImage(card: HTMLElement, scale: number): Promise<HTMLCanvasElement> {
  await document.fonts.ready;

  const frame = card.getBoundingClientRect();
  const style = getComputedStyle(card);
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(frame.width * scale);
  canvas.height = Math.round(frame.height * scale);

  const context = canvas.getContext("2d");
  if (!context) throw new Error("This browser cannot draw pictures");
  context.scale(scale, scale);

  cutOff(context, frame.width, frame.height, parseFloat(style.getPropertyValue("--c")) || 0);
  context.fillStyle = style.backgroundColor;
  context.fillRect(0, 0, frame.width, frame.height);

  for (const svg of card.querySelectorAll("svg")) await drawPicture(context, svg, frame);

  const texts = document.createTreeWalker(card, NodeFilter.SHOW_TEXT);
  while (texts.nextNode()) drawText(context, texts.currentNode as Text, frame);

  return canvas;
}
