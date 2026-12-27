import React from "react";

/*
 * The look of every email: a black bar with the logo, then dark text on white.
 * Email programs ignore web fonts, classes and cut corners, so this is plain HTML with inline styles.
 */

const FONT = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";

export const emailText = { fontSize: "16px", lineHeight: "26px", color: "#3a4150", margin: "0 0 24px 0" };
export const emailSmall = { fontSize: "14px", lineHeight: "22px", color: "#5b6472", margin: "0" };
export const emailTitle = { fontSize: "26px", lineHeight: "32px", fontWeight: 800, color: "#000000", margin: "0 0 14px 0" };
export const emailLink = { color: "#0049d1", wordBreak: "break-all" as const };

export function EmailButton({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      style={{
        display: "inline-block",
        backgroundColor: "#015afe",
        color: "#ffffff",
        fontSize: "16px",
        fontWeight: 700,
        textDecoration: "none",
        padding: "15px 26px",
      }}
    >
      {children}
    </a>
  );
}

export function EmailFrame({ children, footer }: { children: React.ReactNode; footer: React.ReactNode }) {
  return (
    <div style={{ backgroundColor: "#eef1f6", padding: "32px 12px", fontFamily: FONT }}>
      <div style={{ maxWidth: "560px", margin: "0 auto", backgroundColor: "#ffffff" }}>
        <div style={{ backgroundColor: "#000000", padding: "24px 32px" }}>
          {/* Shown as white text when the email program blocks pictures */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://www.techfamz.com/email-logo.png"
            alt="Techfamz"
            width="180"
            style={{ display: "block", border: "0", color: "#ffffff", fontSize: "22px", fontWeight: 800 }}
          />
        </div>
        <div style={{ padding: "36px 32px" }}>{children}</div>
        <div style={{ borderTop: "1px solid #dfe3ea", padding: "22px 32px 28px" }}>{footer}</div>
      </div>
    </div>
  );
}
