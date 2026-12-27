"use client";

import { useState } from "react";
import { Download, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cardImage } from "@/lib/tid/card-image";

interface DownloadCardButtonProps {
  elementId: string;
  fileName?: string;
}

/** Sharp enough to share, also when it is made on a small phone. */
const MIN_WIDTH = 1200;

async function download(elementId: string, fileName: string) {
  const card = document.getElementById(elementId);
  if (!card) throw new Error("The card is not on this page");

  const canvas = await cardImage(card, Math.max(2, MIN_WIDTH / card.offsetWidth));
  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/png"));
  if (!blob) throw new Error("The browser gave no picture");

  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  link.remove();
  // Some phones start the download a moment later
  setTimeout(() => URL.revokeObjectURL(link.href), 60_000);
}

export function DownloadCardButton({ elementId, fileName = "techfamz-identity.png" }: DownloadCardButtonProps) {
  const [isDownloading, setIsDownloading] = useState(false);
  const [failed, setFailed] = useState(false);

  const handleDownload = async () => {
    setIsDownloading(true);
    setFailed(false);
    try {
      await download(elementId, fileName);
    } catch (err) {
      console.error("Error generating card image:", err);
      setFailed(true);
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div>
      <Button size="lg" variant="light" onClick={handleDownload} disabled={isDownloading}>
        {isDownloading ? "Generating..." : "Download Card"}
        {isDownloading ? <Loader2 className="animate-spin" /> : <Download />}
      </Button>
      {failed && (
        <p role="alert" className="mt-3 font-[650]">
          We couldn&apos;t make the picture. Please try again, or take a screenshot of the card.
        </p>
      )}
    </div>
  );
}
