"use client";

import { Link as LinkIcon, Check } from "lucide-react";
import { Facebook, Linkedin } from "@/components/shared/BrandIcons";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

const iconClass = "grid size-11 cursor-pointer place-items-center text-text-primary transition-colors duration-150 hover:bg-bg-secondary hover:text-accent-blue-light";

interface SharePostProps {
  title: string;
  path: string;
  className?: string;
}

export function SharePost({ title, path, className }: SharePostProps) {
  const [copied, setCopied] = useState(false);
  const [url, setUrl] = useState("");

  useEffect(() => {
    setUrl(`${window.location.origin}${path}`);
  }, [path]);

  const shareLinks = {
    twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy URL:", err);
    }
  };

  return (
    <div className={cn("flex min-h-[77px] flex-wrap items-center gap-x-4 gap-y-1 border-y border-border-glass py-3.5", className)}>
      {/* The links need the address of the page, which is only known in the browser */}
      {url && (
        <>
          <span className="text-[0.9375rem] font-[650] text-text-primary">Share this post:</span>
          <div className="flex items-center">
            <a href={shareLinks.twitter} target="_blank" rel="noopener noreferrer" className={iconClass} title="Share on X" aria-label="Share on X">
              <svg viewBox="0 0 24 24" aria-hidden="true" className="size-[18px] fill-current">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 22.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"></path>
              </svg>
            </a>
            <a href={shareLinks.linkedin} target="_blank" rel="noopener noreferrer" className={iconClass} title="Share on LinkedIn" aria-label="Share on LinkedIn">
              <Linkedin size={19} />
            </a>
            <a href={shareLinks.facebook} target="_blank" rel="noopener noreferrer" className={iconClass} title="Share on Facebook" aria-label="Share on Facebook">
              <Facebook size={19} />
            </a>
            <button type="button" onClick={copyToClipboard} className={iconClass} title="Copy Link" aria-label="Copy link">
              {copied ? <Check size={19} className="text-accent-blue-light" /> : <LinkIcon size={19} />}
            </button>
          </div>
          <span role="status" className="text-sm text-text-muted">
            {copied && "Link copied"}
          </span>
        </>
      )}
    </div>
  );
}
