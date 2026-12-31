import Image from "next/image";
import { cn } from "@/lib/utils";

/** A picture of a product, in the phone or the window it belongs to. */
export function PhoneScreen({ src, alt, sizes = "300px", priority, className }: { src: string; alt: string; sizes?: string; priority?: boolean; className?: string }) {
  return (
    <span className={cn("phone", className)}>
      <Image src={src} alt={alt} width={460} height={1010} sizes={sizes} priority={priority} />
    </span>
  );
}

export function WindowScreen({ src, alt, sizes = "(min-width: 1264px) 1184px, 100vw", priority, className }: { src: string; alt: string; sizes?: string; priority?: boolean; className?: string }) {
  return (
    <span className={cn("window", className)}>
      <Image src={src} alt={alt} width={1600} height={1000} sizes={sizes} priority={priority} />
    </span>
  );
}
