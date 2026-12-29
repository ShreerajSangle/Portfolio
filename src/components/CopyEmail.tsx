import { useEffect, useState } from "react";
import { profile } from "../data/profile";

type Status = "idle" | "copying" | "copied" | "failed";

const message: Record<Status, string> = {
  idle: "",
  copying: "",
  copied: "Email address copied.",
  failed: `Your browser blocked copying. Select this address instead: ${profile.email}`,
};

/** For visitors whose browser has no mail app behind mailto: links. */
export function CopyEmail() {
  const [status, setStatus] = useState<Status>("idle");

  useEffect(() => {
    if (status !== "copied") return;
    const timer = setTimeout(() => setStatus("idle"), 4000);
    return () => clearTimeout(timer);
  }, [status]);

  async function copy() {
    if (status === "copying") return;
    setStatus("copying");
    try {
      await navigator.clipboard.writeText(profile.email);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <>
      <button type="button" onClick={copy} className="button button-secondary">
        {status === "copied" ? "Copied" : "Copy address"}
      </button>
      <p role="status" className="order-last min-h-6 basis-full text-gray-light select-text">
        {message[status]}
      </p>
    </>
  );
}
