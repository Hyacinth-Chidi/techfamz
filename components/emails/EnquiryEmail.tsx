import React from "react";
import type { EnquiryInput } from "@/lib/catalog/enquiry";
import { EmailButton, EmailFrame, emailSmall, emailText, emailTitle } from "./EmailFrame";

/** Tells the owner about a request from the form on /contact. */
export function EnquiryEmail({ enquiry, adminUrl }: { enquiry: EnquiryInput; adminUrl: string }) {
  const facts = [
    ["Service", enquiry.service],
    ["Contact", enquiry.contact],
    ["Budget", enquiry.budget],
  ].filter(([, value]) => value);

  return (
    <EmailFrame footer={<p style={emailSmall}>Sent with the form on www.techfamz.com. The enquiry is also saved in your admin.</p>}>
      <h1 style={emailTitle}>{enquiry.name} wants to work with you</h1>
      {facts.map(([label, value]) => (
        <p key={label} style={{ ...emailText, margin: "0 0 6px 0" }}>
          <strong style={{ color: "#000000" }}>{label}:</strong> {value}
        </p>
      ))}
      <p style={{ ...emailText, margin: "22px 0 28px 0", whiteSpace: "pre-wrap" }}>{enquiry.message}</p>
      <EmailButton href={adminUrl}>Open enquiries</EmailButton>
    </EmailFrame>
  );
}
