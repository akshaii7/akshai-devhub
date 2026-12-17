import { lazy, Suspense, useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotionAndLowEnd } from "./hooks/useReducedMotionAndLowEnd";
import PageLoader from "./components/PageLoader";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import CaseStudies from "./components/CaseStudies";
import TrustedBy from "./components/TrustedBy";
import Statement from "./components/Statement";
import About from "./components/About";
import Highlights from "./components/Highlights";
import Team from "./components/Team";
import Principles from "./components/Principles";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

gsap.registerPlugin(ScrollTrigger);

const SceneCanvas = lazy(() => import("./components/three/SceneCanvas"));

const easeOutExpo = (t) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));

export default function App() {
  const [loaderDone, setLoaderDone] = useState(false);
  const { prefersReducedMotion, isLowEndOrMobile } = useReducedMotionAndLowEnd();
  const disableHeavy3D = prefersReducedMotion || isLowEndOrMobile;

  const lenisRef = useRef(null);
  const pointerRef = useRef({ x: 0, y: 0, active: false });
  const scrollStateRef = useRef({
    heroVisibility: 1,
    servicesVisibility: 0,
    servicesMorph: 0
  });

  // Sync Lenis smooth inertial scroll with GSAP ScrollTrigger & anchor links
  useEffect(() => {
    if (prefersReducedMotion) return undefined;

    const lenis = new Lenis({
      duration: 1.2,
      easing: easeOutExpo,
      smoothWheel: true,
      touchMultiplier: 1.2
    });
    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const handleAnchorClick = (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const hash = link.getAttribute("href");
      if (!hash || hash === "#") return;
      const target = document.querySelector(hash);
      if (!target) return;

      e.preventDefault();
      lenis.scrollTo(target, {
        duration: 1.2,
        easing: easeOutExpo
      });
    };

    document.addEventListener("click", handleAnchorClick);

    const heroTrigger = ScrollTrigger.create({
      trigger: "#hero",
      start: "top top",
      end: "bottom top",
      onUpdate: (self) => {
        scrollStateRef.current.heroVisibility = Math.max(0, 1 - self.progress * 1.45);
      }
    });

    return () => {
      document.removeEventListener("click", handleAnchorClick);
      heroTrigger.kill();
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (loaderDone) {
      ScrollTrigger.refresh();
    }
  }, [loaderDone]);

  useEffect(() => {
    const onMove = (e) => {
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
      pointerRef.current.active = true;
    };
    const onLeave = () => {
      pointerRef.current.active = false;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerleave", onLeave);

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  const handleScrollTop = () => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { duration: 1.2, easing: easeOutExpo });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <div className="relative min-h-screen bg-[#09090d] text-white">
      <PageLoader onComplete={() => setLoaderDone(true)} />

      {!disableHeavy3D && (
        <Suspense fallback={null}>
          <SceneCanvas scrollStateRef={scrollStateRef} pointerRef={pointerRef} />
        </Suspense>
      )}

      <Navbar />

      <main className="relative z-10">
        <Hero ready={loaderDone} lowEndMode={disableHeavy3D} />
        <Services scrollStateRef={scrollStateRef} lowEndMode={disableHeavy3D} />
        <CaseStudies />
        <TrustedBy />
        <Statement />
        <About />
        <Highlights />
        <Team />
        <Principles />
        <Contact />
      </main>

      <Footer onScrollTop={handleScrollTop} />
    </div>
  );
}
