"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

interface ShareButtonsProps {
  url: string;
  tid: string;
}

export function ShareButtons({ url, tid }: ShareButtonsProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy URL:", err);
    }
  };

  const shareText = `I just claimed my Techfamz Identity! TID: ${tid} 🚀 Connect with me on Africa's fastest-growing developer ecosystem.`;
  const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
    shareText
  )}&url=${encodeURIComponent(url)}`;
  const linkedinUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
    url
  )}`;

  return (
    <div className="flex flex-wrap items-center gap-x-7 gap-y-2">
      <Button variant="outline" onClick={handleCopy}>
        {copied ? "Copied Link!" : "Copy Link"}
      </Button>
      <Button asChild variant="outline">
        <a href={twitterUrl} target="_blank" rel="noopener noreferrer">
          Share on X
        </a>
      </Button>
      <Button asChild variant="outline">
        <a href={linkedinUrl} target="_blank" rel="noopener noreferrer">
          Share on LinkedIn
        </a>
      </Button>
    </div>
  );
}
