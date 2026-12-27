"use client";

import { useState } from "react";
import { ExternalLink, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ApplyButtonsProps {
  applyUrl: string;
  isEmail: boolean;
  applyHref: string;
  size?: "large" | "normal";
}

export function ApplyButtons({ applyUrl, isEmail, applyHref, size = "large" }: ApplyButtonsProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = (e: React.MouseEvent) => {
    e.preventDefault();
    const emailToCopy = applyUrl.replace(/^mailto:/, "");
    navigator.clipboard.writeText(emailToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const buttonSize = size === "large" ? "lg" : "default";

  if (!isEmail) {
    return (
      <Button asChild size={buttonSize}>
        <a href={applyHref} target="_blank" rel="noopener noreferrer">
          Apply Now
          <ExternalLink />
        </a>
      </Button>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-x-7 gap-y-2">
      <Button asChild size={buttonSize}>
        <a href={applyHref} target="_self">
          Send Email
          <Mail />
        </a>
      </Button>
      <Button variant="outline" onClick={handleCopy} title="Copy email address">
        {copied ? "Email Copied!" : "Copy Email"}
      </Button>
    </div>
  );
}
