"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

export function CopyEmail({ email }: { email: string }) {
  const [status, setStatus] = useState("");

  async function copyEmail() {
    setStatus("");
    try {
      await navigator.clipboard.writeText(email);
      setStatus("Copied!");
    } catch {
      setStatus("Couldn’t copy. Select the email address to copy it manually.");
    }
  }

  return <div className="email-copy">
    <Button type="button" variant="outline" onClick={copyEmail}>Copy email</Button>
    <span role="status" aria-live="polite">{status}</span>
  </div>;
}
