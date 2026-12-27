"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { XIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/** The WhatsApp sign, drawn in the text colour. */
function WhatsAppSign({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
      <path d="M12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.168L2 22l4.832-1.438A9.955 9.955 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm0 18a7.96 7.96 0 01-4.106-1.138l-.294-.176-2.856.85.85-2.856-.176-.294A7.96 7.96 0 014 12c0-4.411 3.589-8 8-8s8 3.589 8 8-3.589 8-8 8z" />
    </svg>
  );
}

const WHATSAPP_LINK = "https://chat.whatsapp.com/KLihH50meiH8XxvjGsS1cf";

export default function WhatsAppPopup() {
  const [showPopup, setShowPopup] = useState(false);
  const [showFab, setShowFab] = useState(false);
  const [fabVisible, setFabVisible] = useState(true);
  const lastScrollY = useRef(0);
  const fab = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    // Check if user already dismissed recently (24h cooldown)
    const dismissedAt = localStorage.getItem("wa-popup-dismissed");
    if (dismissedAt && Date.now() - parseInt(dismissedAt) < 86400000) {
      const timer = setTimeout(() => setShowFab(true), 0);
      return () => clearTimeout(timer);
    }

    // Show FAB after 2s. The popup itself only opens when the visitor clicks the FAB:
    // an overlay that opens on its own is an intrusive interstitial for Google on mobile.
    const fabTimer = setTimeout(() => setShowFab(true), 2000);

    return () => {
      clearTimeout(fabTimer);
    };
  }, []);

  // Hide FAB on scroll down, show on scroll up
  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      if (currentY > lastScrollY.current + 10) {
        setFabVisible(false); // scrolling down
      } else if (currentY < lastScrollY.current - 10) {
        setFabVisible(true); // scrolling up
      }
      lastScrollY.current = currentY;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleDismiss = useCallback(() => {
    setShowPopup(false);
    localStorage.setItem("wa-popup-dismissed", Date.now().toString());
  }, []);

  // Escape closes the pop-up and puts the focus back on its button
  useEffect(() => {
    if (!showPopup) return;
    const closeOnEscape = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      handleDismiss();
      fab.current?.focus();
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [showPopup, handleDismiss]);

  const handleJoin = useCallback(() => {
    window.open(WHATSAPP_LINK, "_blank", "noopener,noreferrer");
    handleDismiss();
  }, [handleDismiss]);

  const handleFabClick = useCallback(() => {
    if (showPopup) {
      handleDismiss();
    } else {
      setShowPopup(true);
    }
  }, [showPopup, handleDismiss]);

  return (
    <>
      <div
        className={cn(
          "fixed inset-0 z-[199] bg-black/60 transition-[opacity,visibility] duration-200",
          showPopup ? "visible opacity-100" : "invisible opacity-0"
        )}
        onClick={handleDismiss}
      />

      {/* "invisible" also keeps the keyboard out of the pop-up while it is closed */}
      <div
        role="dialog"
        aria-labelledby="whatsapp-title"
        className={cn(
          "fixed right-5 bottom-24 z-[200] w-[calc(100%-2.5rem)] max-w-[420px] border border-border-glass bg-bg-card p-7 transition-[opacity,visibility] duration-200 md:right-8",
          showPopup ? "visible opacity-100" : "invisible opacity-0"
        )}
      >
        <Button variant="ghost" size="icon" className="absolute top-2 right-2" onClick={handleDismiss} aria-label="Close popup">
          <XIcon />
        </Button>

        <div className="mb-5 flex items-center gap-3.5 pr-10">
          <span className="grid size-12 shrink-0 place-items-center bg-black text-[#25d366]">
            <WhatsAppSign className="size-6.5" />
          </span>
          <div className="text-sm leading-snug">
            <p className="font-[650] text-text-primary">Community</p>
            <p className="text-text-muted">500+ builders already inside</p>
          </div>
        </div>

        <h3 id="whatsapp-title" className="display mb-3 text-[1.5rem] leading-[1.12]">
          Join the Techfamz <br />
          WhatsApp Community
        </h3>
        <p className="mb-6 text-base">
          Get early access to opportunities, connect with verified developers, and be part of conversations shaping African tech.
        </p>

        <div className="mb-6 flex flex-wrap items-center gap-x-3 gap-y-2">
          <div className="flex gap-0.5">
            {["AO", "FK", "ME", "DA", "JB"].map((initials) => (
              <div key={initials} className="grid size-8 place-items-center bg-bg-secondary text-xs font-bold text-text-primary">
                {initials}
              </div>
            ))}
          </div>
          <p className="text-sm text-text-muted">
            <span className="font-[650] text-text-primary">+500</span> members joined this week
          </p>
        </div>

        <Button size="lg" onClick={handleJoin}>
          Join Community
        </Button>
        <p className="mt-4 text-sm text-text-muted">Free to join · No spam · Leave anytime</p>
      </div>

      {/* The button: black with a grey line, so it stands out on white, black and blue */}
      <button
        ref={fab}
        type="button"
        onClick={handleFabClick}
        aria-label="Join WhatsApp Community"
        aria-expanded={showPopup}
        className={cn(
          "fixed right-5 bottom-6 z-[198] grid size-12 cursor-pointer place-items-center border border-[#6b7483] bg-black text-[#25d366] transition-[opacity,visibility,background-color] duration-200 hover:bg-[#14171d] md:right-8",
          showFab && fabVisible ? "visible opacity-100" : "invisible opacity-0"
        )}
      >
        {showPopup ? <XIcon className="size-5" /> : <WhatsAppSign className="size-6" />}
      </button>
    </>
  );
}
