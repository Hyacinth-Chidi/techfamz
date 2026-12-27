"use client";

import { useState } from "react";
import Link from "next/link";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { adminInputClass, adminLabelClass } from "@/components/admin/AdminUI";
import { AuthAlert, AuthCard } from "@/components/admin/AuthCard";
import { requestPasswordReset } from "../password-reset-actions";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [sentMessage, setSentMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const result = await requestPasswordReset(email);
      if (result.ok) {
        setSentMessage(result.data.message);
      } else {
        setError(result.error);
      }
    } catch {
      setError("Couldn't reach the server. Check your connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthCard
      title="Reset your password"
      description="We'll email a link to choose a new password."
      footer={
        <Link href="/admin/login" className="under">
          Back to sign in
        </Link>
      }
    >
      {sentMessage ? (
        <div role="status">
          <p className="text-xl font-[750] text-text-primary">Check your email</p>
          <p className="mt-1.5">{sentMessage}</p>
          <Button
            type="button"
            variant="outline"
            className="mt-4"
            onClick={() => {
              setSentMessage("");
              setEmail("");
            }}
          >
            Use a different email
          </Button>
        </div>
      ) : (
        <>
          {error && <AuthAlert tone="error">{error}</AuthAlert>}
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div>
              <label htmlFor="email" className={adminLabelClass}>Admin email</label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className={`${adminInputClass} h-[52px]`}
              />
            </div>
            <Button type="submit" disabled={loading} className="mt-2 self-start">
              {loading ? "Sending..." : "Send reset link"}
              {loading && <Loader2 className="animate-spin" />}
            </Button>
          </form>
        </>
      )}
    </AuthCard>
  );
}
