"use client";

import { useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import { useReducedMotion } from "motion/react";

const subscribeToNothing = () => () => {};
const TYPE_DELAY = 70;
const DELETE_DELAY = 40;
const HOLD_DELAY = 1400;
const NEXT_ROLE_DELAY = 300;
const START_DELAY = 400;

/**
 * Types each alternative role once, then settles on the main role (roles[0]).
 * The sequence plays a single time; once it has settled it never restarts.
 */
export function TypingRole({ roles, active }: { roles: string[]; active: boolean }) {
  const rolesKey = roles.join("\n");
  // Start empty on the first role to type; the line stays hidden until `active`.
  const [current, setCurrent] = useState({ index: roles.length > 1 ? 1 : 0, count: 0, done: false });
  const reduceMotion = useReducedMotion();
  // useReducedMotion is null on the server, so only use it once hydrated to keep the markup matching.
  const hydrated = useSyncExternalStore(subscribeToNothing, () => true, () => false);
  const shown = reduceMotion && hydrated ?{ index: 0, count: Array.from(roles[0]).length, done: true } : current;
  const roleRef = useRef<HTMLParagraphElement>(null);
  const longestRole = roles.reduce((longest, role) => role.length > longest.length ? role : longest, "");

  useLayoutEffect(() => {
    const characters = rolesKey.split("\n").map((role) => Array.from(role));
    const settled = { index: 0, count: characters[0].length, done: true };

    if (!active || reduceMotion) return;

    // Alternatives first, main role last, so the sequence ends on it.
    const order = [...characters.keys()].slice(1).concat(0);
    let position = 0;
    let count = 0;
    let typing = true;
    let done = false;
    let inView = true;
    let timer: ReturnType<typeof setTimeout> | undefined;

    const step = () => {
      const index = order[position];
      if (typing) {
        count += 1;
        if (count < characters[index].length) {
          setCurrent({ index, count, done: false });
          timer = setTimeout(step, TYPE_DELAY);
        } else if (position === order.length - 1) {
          done = true;
          setCurrent(settled);
        } else {
          setCurrent({ index, count, done: false });
          typing = false;
          timer = setTimeout(step, HOLD_DELAY);
        }
      } else {
        count -= 1;
        if (count > 0) {
          setCurrent({ index, count, done: false });
          timer = setTimeout(step, DELETE_DELAY);
        } else {
          position += 1;
          typing = true;
          setCurrent({ index: order[position], count: 0, done: false });
          timer = setTimeout(step, NEXT_ROLE_DELAY);
        }
      }
    };

    const updateActivity = () => {
      clearTimeout(timer);
      if (done) return;
      if (inView && document.visibilityState === "visible") {
        timer = setTimeout(step, count === 0 && position === 0 ? START_DELAY : TYPE_DELAY);
      }
    };

    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      updateActivity();
    });
    if (roleRef.current) observer.observe(roleRef.current);
    document.addEventListener("visibilitychange", updateActivity);
    updateActivity();

    return () => {
      clearTimeout(timer);
      observer.disconnect();
      document.removeEventListener("visibilitychange", updateActivity);
    };
  }, [active, rolesKey, reduceMotion]);

  return (
    <p className="header-role" data-visible={active} ref={roleRef}>
      <span className="sr-only">{roles.join(". ")}</span>
      <span className="header-role-rule" aria-hidden="true" />
      <span className="header-role-copy" aria-hidden="true">
        <span className="header-role-measure">{longestRole}</span>
        <span className={`header-role-live${shown.done ? "" : " is-active"}`}>
          {Array.from(roles[shown.index]).slice(0, shown.count).join("")}
        </span>
      </span>
    </p>
  );
}
