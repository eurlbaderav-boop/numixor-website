"use client";

import { useEffect, useState } from "react";

const loaderStorageKey = "numixor-initial-loader-seen";
const loaderCompleteEvent = "numixor:intro-complete";

function markIntroComplete() {
  (window as Window & { __numixorIntroComplete?: boolean }).__numixorIntroComplete = true;
  sessionStorage.setItem(loaderStorageKey, "complete");
  window.dispatchEvent(new Event(loaderCompleteEvent));
}

export function InitialLoader() {
  const [visible, setVisible] = useState(false);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (sessionStorage.getItem(loaderStorageKey) || reducedMotion) {
      markIntroComplete();
      return;
    }

    sessionStorage.setItem(loaderStorageKey, "playing");

    const showTimer = window.setTimeout(() => setVisible(true), 0);
    const leaveTimer = window.setTimeout(() => setLeaving(true), 2700);
    const removeTimer = window.setTimeout(() => {
      setVisible(false);
      markIntroComplete();
    }, 3050);

    return () => {
      window.clearTimeout(showTimer);
      window.clearTimeout(leaveTimer);
      window.clearTimeout(removeTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`numixor-loader ${leaving ? "numixor-loader-leaving" : ""}`}
      aria-hidden="true"
    >
      <div className="numixor-loader-glow" />
      <div className="numixor-loader-content">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://i.imgur.com/crNET9f.png"
          alt=""
          className="numixor-loader-logo"
          draggable={false}
        />
        <div className="numixor-loader-line">
          <span />
        </div>
      </div>
    </div>
  );
}
