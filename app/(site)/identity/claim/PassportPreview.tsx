import { CardFace } from "@/components/tid/CardFace";
import { MAX_SKILLS } from "./claim-data";

/** The card while the form is filled in. */
export function PassportPreview({
  fullName,
  role,
  country,
  skills,
}: {
  fullName: string;
  role: string;
  country: string;
  skills: string[];
}) {
  return (
    <CardFace
      className="dark:bg-[#171c26]!"
      label="Live preview"
      name={fullName.trim() || "Your Name Here"}
      number="Your TID comes next"
      facts={[
        { label: "Role", value: role || "Not chosen yet" },
        ...(country.trim() ? [{ label: "Country", value: country.trim() }] : []),
      ]}
      corner={
        <span className="grid size-24 shrink-0 place-items-center border-[1.5px] border-dashed border-border-glass-hover text-center text-[0.8125rem] leading-[1.3] text-text-muted">
          QR code
          <br />
          comes here
        </span>
      }
    >
      <div className="pr-12 sm:pr-20">
        <p className="text-sm leading-snug text-text-muted">
          Skills ({skills.length}/{MAX_SKILLS})
        </p>
        {skills.length > 0 ? (
          <p className="leading-snug font-[650] break-words text-white">{skills.join(", ")}</p>
        ) : (
          <p className="leading-snug">Your skills appear here</p>
        )}
      </div>
    </CardFace>
  );
}
