"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { startAnalytics, startPixel } from "@/lib/analytics";

const key = "follicare-measurement";

function subscribe(refresh: () => void) {
  window.addEventListener("storage", refresh);
  return () => window.removeEventListener("storage", refresh);
}

function readChoice() {
  try {
    return localStorage.getItem(key);
  } catch {
    return "decline";
  }
}

export default function TrackingPreferences() {
  const saved = useSyncExternalStore(subscribe, readChoice, () => "pending");
  const [open, setOpen] = useState<boolean | null>(null);

  useEffect(() => {
    if (saved === "allow") {
      startAnalytics();
      startPixel();
    }
  }, [saved]);

  function choose(allow: boolean) {
    const previous = readChoice();
    try {
      localStorage.setItem(key, allow ? "allow" : "decline");
    } catch {
      setOpen(false);
      return;
    }
    setOpen(false);
    if (allow) {
      startAnalytics();
      startPixel();
    } else if (previous === "allow") {
      window.location.reload();
    }
  }

  return (
    <>
      <button className="privacy-settings" onClick={() => setOpen(true)}>Cookie settings</button>
      {(open ?? saved === null) && (
        <aside className="tracking-choice" aria-label="Optional cookies">
          <p>Allow Google Analytics to measure site use and Meta to count visits? You can book either way. <a href="/privacy">Privacy Policy</a></p>
          <div>
            <button onClick={() => choose(false)}>Decline</button>
            <button onClick={() => choose(true)}>Allow</button>
          </div>
        </aside>
      )}
    </>
  );
}
