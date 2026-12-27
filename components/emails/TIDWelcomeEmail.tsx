import React from "react";
import { EmailButton, EmailFrame, emailLink, emailSmall, emailText, emailTitle } from "./EmailFrame";

interface TIDWelcomeEmailProps {
  fullName: string;
  tid: string;
  role: string;
  skills: string[];
  memberSince: string;
  verificationUrl: string;
}

export function TIDWelcomeEmail({ fullName, tid, role, skills, memberSince, verificationUrl }: TIDWelcomeEmailProps) {
  return (
    <EmailFrame
      footer={
        <>
          <p style={{ ...emailSmall, marginBottom: "4px" }}>
            © {new Date().getFullYear()} Techfamz Limited. All rights reserved.
          </p>
          <p style={emailSmall}>Engineering the Future of African Technology</p>
        </>
      }
    >
      <h1 style={emailTitle}>Welcome, {fullName}!</h1>
      <p style={emailText}>
        Your Techfamz Identity has been successfully created. You are now part of Africa&apos;s most structured
        developer network.
      </p>

      {/* The card, as far as an email can show it */}
      <div style={{ backgroundColor: "#000000", padding: "28px 26px", marginBottom: "28px" }}>
        <p style={{ ...emailSmall, color: "#c3c9d4", marginBottom: "14px" }}>Your Techfamz Identity</p>
        <p style={{ fontSize: "24px", lineHeight: "30px", fontWeight: 800, color: "#ffffff", margin: "0 0 4px 0" }}>{fullName}</p>
        <p style={{ fontSize: "20px", lineHeight: "28px", fontWeight: 700, color: "#7ba9ff", margin: "0 0 18px 0" }}>{tid}</p>
        <p style={{ fontSize: "16px", lineHeight: "24px", fontWeight: 700, color: "#ffffff", margin: "0" }}>{role}</p>
        {skills.length > 0 && <p style={{ ...emailSmall, color: "#c3c9d4" }}>{skills.join(", ")}</p>}
        <p style={{ ...emailSmall, color: "#98a1b0", marginTop: "14px" }}>Member since {memberSince}</p>
      </div>

      <EmailButton href={verificationUrl}>View Your TID Card</EmailButton>

      <p style={{ ...emailSmall, marginTop: "26px" }}>
        Share this link to verify your identity:
        <br />
        <a href={verificationUrl} style={emailLink}>
          {verificationUrl}
        </a>
      </p>
    </EmailFrame>
  );
}
