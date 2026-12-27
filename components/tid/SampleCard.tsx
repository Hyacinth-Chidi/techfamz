import { QRCodeSVG } from "qrcode.react";
import { CardFace } from "@/components/tid/CardFace";

/** An invented card that shows visitors what they get. Its QR code opens the page about the TID. */
export function SampleCard({ label, note, className }: { label?: string; note?: string; className?: string }) {
  return (
    <CardFace
      className={className}
      label={label}
      name="Sample Developer"
      number="TID-DEV-0001"
      facts={[
        { label: "Role", value: "Frontend" },
        { label: "Country", value: "Nigeria" },
        { label: "Member since", value: "Dec 2026" },
      ]}
      corner={
        <QRCodeSVG value="https://www.techfamz.com/identity" role="img" aria-label="Example QR code" size={84} marginSize={2} className="shrink-0" />
      }
    >
      {note && <p className="max-w-[34ch] text-[0.96875rem] leading-normal">{note}</p>}
    </CardFace>
  );
}
