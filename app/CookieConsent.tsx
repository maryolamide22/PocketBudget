"use client";

import { useSyncExternalStore } from "react";

const consentKey = "pocketbudget-cookie-consent";
const consentEvent = "pocketbudget-cookie-consent-change";

function subscribe(callback: () => void) {
  window.addEventListener(consentEvent, callback);

  return () => window.removeEventListener(consentEvent, callback);
}

function getSnapshot() {
  return localStorage.getItem(consentKey) ?? "no";
}

function getServerSnapshot() {
  return "yes";
}

export default function CookieConsent() {
  const consent = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  function acceptCookies() {
    localStorage.setItem(consentKey, "yes");
    window.dispatchEvent(new Event(consentEvent));
  }

  if (consent === "yes") {
    return null;
  }

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 px-4 pb-4 sm:px-6 sm:pb-6">
      <div className="mx-auto flex max-w-4xl flex-col gap-4 rounded-lg border border-[#dce8dc] bg-white p-5 text-[#16221c] shadow-2xl shadow-black/20 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-bold">Cookie consent</p>
          <p className="mt-1 max-w-2xl text-sm leading-6 text-[#5f7067]">
            PocketBudget uses essential cookies to keep the app secure and
            improve the product experience.
          </p>
        </div>
        <button
          type="button"
          onClick={acceptCookies}
          className="rounded-md bg-[#0d2f24] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#164936]"
        >
          Accept cookies
        </button>
      </div>
    </div>
  );
}
