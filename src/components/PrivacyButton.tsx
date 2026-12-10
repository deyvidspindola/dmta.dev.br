"use client";

import { OPEN_PRIVACY_EVENT } from "./FloatingLayer";

export function PrivacyButton({ className = "" }: { className?: string }) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => window.dispatchEvent(new Event(OPEN_PRIVACY_EVENT))}
    >
      Política de privacidade
    </button>
  );
}
