import { QRCodeSVG } from "qrcode.react";
import { CardFace } from "@/components/tid/CardFace";

interface TIDCardProps {
  developer: {
    tid: string;
    fullName: string;
    role: string;
    skills: string[];
    country: string | null;
    createdAt: Date | string;
  };
  baseUrl: string;
}

/** The real card of a TID holder. The download button finds it by its id. */
export function TIDCard({ developer, baseUrl }: TIDCardProps) {
  const memberSince = new Date(developer.createdAt).toLocaleDateString("en-US", { month: "short", year: "numeric" });

  return (
    <CardFace
      id="tid-card"
      label="Techfamz Verified Passport"
      name={developer.fullName}
      nameAs="h1"
      number={developer.tid}
      facts={[
        { label: "Role", value: developer.role },
        ...(developer.country ? [{ label: "Country", value: developer.country }] : []),
        { label: "Member since", value: memberSince },
        { label: "Status", value: "Verified" },
      ]}
      corner={
        <QRCodeSVG
          value={`${baseUrl}/tid/${developer.tid}`}
          role="img"
          aria-label="QR code that opens this page"
          size={96}
          marginSize={2}
          level="M"
          className="shrink-0"
        />
      }
    >
      <div className="grid gap-4 pr-12 sm:pr-20">
        {developer.skills.length > 0 && (
          <div>
            <p className="text-sm leading-snug text-text-muted">Skills</p>
            <p className="leading-snug font-[650] break-words text-white">{developer.skills.join(", ")}</p>
          </div>
        )}
        <p className="text-sm leading-snug text-text-muted">Scan the QR code to verify</p>
      </div>
    </CardFace>
  );
}
