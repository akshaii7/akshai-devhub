import { useEffect, useState } from "react";

export function useReducedMotionAndLowEnd() {
  const [state, setState] = useState({
    prefersReducedMotion: false,
    isLowEndOrMobile: false
  });

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const check = () => {
      const mobile = window.innerWidth < 768;
      const lowCores =
        typeof navigator.hardwareConcurrency === "number" &&
        navigator.hardwareConcurrency <= 2;
      setState({
        prefersReducedMotion: mediaQuery.matches,
        isLowEndOrMobile: mobile || lowCores
      });
    };

    check();
    mediaQuery.addEventListener("change", check);
    window.addEventListener("resize", check);

    return () => {
      mediaQuery.removeEventListener("change", check);
      window.removeEventListener("resize", check);
    };
  }, []);

  return state;
}

