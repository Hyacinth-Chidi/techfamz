import Image from "next/image";
import { LogoMark } from "@/components/brand/Logo";
import { cn } from "@/lib/utils";

/**
 * A picture with the cut corner and a thin line around it. Without a picture it shows the mark.
 * `cut` is the width of the missing corner in pixels (smaller on a phone). Inside a link with the class "group" the
 * picture grows a little when the pointer is on the link.
 */
export function Cover({
  src,
  alt,
  sizes,
  cut,
  priority,
  unoptimized,
  className,
}: {
  src: string | null | undefined;
  alt: string;
  sizes: string;
  cut: number;
  priority?: boolean;
  unoptimized?: boolean;
  className?: string;
}) {
  return (
    <span className={cn("cut cut-media aspect-video", className)} style={{ "--c": `min(${cut}px, 14vw)` } as React.CSSProperties}>
      <span>
        {src ? (
          <Image
            src={src}
            alt={alt}
            fill
            sizes={sizes}
            priority={priority}
            unoptimized={unoptimized}
            className="object-cover transition-transform duration-300 group-hover:scale-[1.025]"
          />
        ) : (
          <span className="absolute inset-0 grid place-items-center">
            <LogoMark plain className="w-1/4 max-w-14 opacity-20" />
          </span>
        )}
      </span>
    </span>
  );
}
