import React from "react";
import { EmailButton, EmailFrame, emailLink, emailSmall, emailText, emailTitle } from "./EmailFrame";

interface PasswordResetEmailProps {
  resetUrl: string;
  expiresInMinutes: number;
}

/** Admin password-reset email. */
export function PasswordResetEmail({ resetUrl, expiresInMinutes }: PasswordResetEmailProps) {
  return (
    <EmailFrame
      footer={
        <p style={emailSmall}>
          If you didn&apos;t ask for this, you can ignore this email. Your password stays the same until someone uses
          the link.
        </p>
      }
    >
      <h1 style={emailTitle}>Reset your admin password</h1>
      <p style={emailText}>
        Someone asked to reset the password for the Techfamz admin account linked to this email. Use the button
        below to choose a new password. The link works once and expires in {expiresInMinutes} minutes.
      </p>

      <EmailButton href={resetUrl}>Choose a new password</EmailButton>

      <p style={{ ...emailSmall, marginTop: "26px" }}>
        If the button doesn&apos;t work, copy this link into your browser:
        <br />
        <a href={resetUrl} style={emailLink}>
          {resetUrl}
        </a>
      </p>
    </EmailFrame>
  );
}
