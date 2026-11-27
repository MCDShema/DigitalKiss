"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("dk_cookie_consent");
    if (!consent) {
      setVisible(true);
    }
  }, []);

  const handleChoice = (choice: "accepted" | "declined") => {
    localStorage.setItem("dk_cookie_consent", choice);
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Згода на використання файлів cookie"
      className="fixed bottom-4 left-4 right-4 md:left-auto md:right-6 md:max-w-md z-50 p-5 rounded-2xl bg-zinc-900/95 border border-zinc-700/80 shadow-2xl backdrop-blur-xl"
    >
      <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed mb-4">
        Ми використовуємо файли cookie (включно з Google AdSense) для покращення роботи сайту, аналітики та показу релевантної реклами. Детальніше читайте у{" "}
        <Link href="/privacy-policy" className="text-cyan-400 hover:underline">
          Політиці конфіденційності
        </Link>
        .
      </p>
      <div className="flex items-center justify-end gap-3">
        <button
          onClick={() => handleChoice("declined")}
          className="px-4 py-2 rounded-xl text-xs font-semibold text-zinc-300 bg-zinc-800 hover:bg-zinc-700 transition-colors"
        >
          Відхилити
        </button>
        <button
          onClick={() => handleChoice("accepted")}
          className="px-4 py-2 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-cyan-500 to-blue-600 hover:opacity-90 transition-opacity"
        >
          Прийняти
        </button>
      </div>
    </div>
  );
}
