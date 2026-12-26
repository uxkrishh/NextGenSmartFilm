"use client";

import { useEffect, useState } from "react";

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setVisible(localStorage.getItem("nextgen-cookie-choice") === null);
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);
  function choose(value: "accepted" | "declined") {
    localStorage.setItem("nextgen-cookie-choice", value);
    setVisible(false);
  }
  if (!visible) return null;
  return (
    <div className="fixed bottom-24 left-4 right-4 z-40 rounded-xl border border-slate-200 bg-white p-4 shadow-2xl sm:left-auto sm:right-24 sm:w-[390px]">
      <p className="font-black">Cookie preferences</p>
      <p className="mt-2 text-sm leading-6 text-slate-600">We use essential website storage and may use analytics only with your consent.</p>
      <div className="mt-4 flex gap-2">
        <button onClick={() => choose("accepted")} className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-bold text-white">Accept</button>
        <button onClick={() => choose("declined")} className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-bold">Decline</button>
      </div>
    </div>
  );
}
