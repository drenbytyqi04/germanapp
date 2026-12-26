"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { sq } from "@/messages/sq";

/** Shares the level and the public test address, never the result page. */
export function ShareButton({ level }: { level: string }) {
  const [message, setMessage] = useState("");

  async function share() {
    const text = sq.result.shareText(level);
    const url = `${window.location.origin}/testi`;
    if (navigator.share) {
      // Closing the share sheet also rejects; that is not an error.
      await navigator.share({ text, url }).catch(() => undefined);
      return;
    }
    try {
      await navigator.clipboard.writeText(`${text} ${url}`);
      setMessage(sq.result.copied);
    } catch {
      setMessage(sq.result.copyFailed);
    }
  }

  return (
    <div className="flex flex-col items-start gap-2">
      <Button variant="secondary" onClick={share}>
        {sq.result.share}
      </Button>
      <p role="status" className="text-sm text-muted">
        {message || sq.result.shareNote}
      </p>
    </div>
  );
}
