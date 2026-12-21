"use client";

import { useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import { useReducedMotion } from "motion/react";

const CHARACTER_DELAY = 70;
const subscribeToNothing = () => () => {};

export function TypingName({ name, onComplete }: { name: string; onComplete: () => void }) {
  const lines = name.split(" ").map((part, index, parts) =>
    index === parts.length - 1 ? `${part}.` : part,
  );
  const characters = lines.map((line) => Array.from(line));
  const total = characters.reduce((sum, line) => sum + line.length, 0);
  const [visibleCount, setVisibleCount] = useState(0);
  // The server render shows the full name (no-JS, crawlers); the client types it.
  const hydrated = useSyncExternalStore(subscribeToNothing, () => true, () => false);
  const reduceMotion = useReducedMotion();
  const headingRef = useRef<HTMLHeadingElement>(null);

  useLayoutEffect(() => {
    if (reduceMotion) {
      queueMicrotask(onComplete);
      return;
    }

    let count = 0;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let inView = true;

    const step = () => {
      count += 1;
      setVisibleCount(count);
      if (count < total) {
        timer = setTimeout(step, CHARACTER_DELAY);
      } else {
        onComplete();
      }
    };

    const updateActivity = () => {
      clearTimeout(timer);
      if (count < total && inView && document.visibilityState === "visible") {
        timer = setTimeout(step, count === 0 ? 250 : CHARACTER_DELAY);
      }
    };

    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      updateActivity();
    });
    if (headingRef.current) observer.observe(headingRef.current);
    document.addEventListener("visibilitychange", updateActivity);
    updateActivity();

    return () => {
      clearTimeout(timer);
      observer.disconnect();
      document.removeEventListener("visibilitychange", updateActivity);
    };
  }, [name, onComplete, reduceMotion, total]);

  const shownCount = reduceMotion || !hydrated ? total : visibleCount;
  const lineStarts = characters.map((_, index) =>
    characters.slice(0, index).reduce((sum, part) => sum + part.length, 0),
  );
  const activeLine = characters.findIndex((line, index) => shownCount <= lineStarts[index] + line.length);

  return (
    <h1 ref={headingRef} aria-label={name}>
      {characters.map((line, index) => {
        const visible = line.slice(0, Math.max(0, shownCount - lineStarts[index])).join("");
        const hasPeriod = index === characters.length - 1 && visible.endsWith(".");

        return (
          <span className="header-name-line" key={`${line.join("")}-${index}`} aria-hidden="true">
            <span className="header-name-measure">{line.join("")}</span>
            <span className={`header-name-live${shownCount < total && activeLine === index ? " is-active" : ""}`}>
              {hasPeriod ? visible.slice(0, -1) : visible}
              {hasPeriod && <span className="header-period">.</span>}
            </span>
          </span>
        );
      })}
    </h1>
  );
}
