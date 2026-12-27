import { NotFoundMessage } from "@/components/shared/NotFoundMessage";

export { metadata } from "@/app/not-found";

/** A TID, article or job that does not exist. The site's header and footer are already there. */
export default function SiteNotFound() {
  return (
    <main className="band-black flex min-h-[70dvh] flex-col">
      <NotFoundMessage />
    </main>
  );
}
