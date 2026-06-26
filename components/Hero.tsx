"use client";

import { useEffect, useRef } from "react";
import { cafeInfo, navItems } from "@/data/site";

function getDockedLogoStyle(scrollY: number, viewportWidth: number, viewportHeight: number) {
  const startWidth =
    viewportWidth < 768
      ? Math.min(viewportWidth * 0.78, 420)
      : Math.min(viewportWidth * 0.74, 920);
  const endWidth = viewportWidth < 768 ? 96 : 170;
  const centerStart = viewportHeight * 0.5;
  const centerEnd = viewportWidth < 768 ? 56 : 62;
  const distance = Math.max(viewportHeight * 0.72, 420);
  const progress = Math.min(scrollY / distance, 1);
  const width = startWidth - (startWidth - endWidth) * progress;
  const top = centerStart - (centerStart - centerEnd) * progress;
  const translateY = -50 + 50 * progress;

  return {
    top,
    width,
    transform: `translate(-50%, ${translateY}%)`,
    opacity: progress > 0.94 ? "0.96" : "1"
  };
}

export function Hero() {
  const logoRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    let frame = 0;

    const applyLogoStyle = () => {
      const logo = logoRef.current;

      if (!logo) {
        return;
      }

      const style = getDockedLogoStyle(
        window.scrollY,
        window.innerWidth,
        window.innerHeight
      );

      logo.style.top = `${style.top}px`;
      logo.style.width = `${style.width}px`;
      logo.style.transform = style.transform;
      logo.style.opacity = style.opacity;
    };

    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(applyLogoStyle);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <section
      id="domov"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-text"
      aria-label="ROH Bratislava"
    >
      <img
        src="/assets/roh-photo-interior.png"
        alt=""
        aria-hidden="true"
        className="hero-bg-image"
      />
      <div className="hero-bg-shade" aria-hidden="true" />

      <h1 className="sr-only">ROH</h1>
      <nav
        className="fixed left-1/2 top-5 z-50 flex w-[min(100%-32px,520px)] -translate-x-1/2 items-center justify-center gap-4 text-center text-[12px] font-bold uppercase tracking-[0.05em] text-bg mix-blend-difference sm:gap-6 sm:text-[13px]"
        aria-label="Hlavná navigácia"
      >
        {navItems.map((item, index) => (
          <a
            key={item.href}
            href={item.href}
            className="focus-ring hover:text-primary"
          >
            {item.label}
            {index < navItems.length - 1 ? (
              <span className="ml-4 text-primary sm:ml-6">|</span>
            ) : null}
          </a>
        ))}
      </nav>

      <a
        href="#domov"
        ref={logoRef}
        className="hero-logo-anchor"
        aria-label="ROH domov"
      >
        <img
          src="/brand/rohlogo_upscaled.png"
          alt="ROH"
          className="h-auto w-full"
          draggable={false}
        />
      </a>

      <div className="absolute left-1/2 top-[66vh] z-10 w-[min(100%-32px,740px)] -translate-x-1/2 text-center sm:top-[68vh]">
        <p className="text-[20px] font-bold leading-tight tracking-[0.02em] text-bg sm:text-[28px]">
          Kaviareň s barom, vitrínou a kávou {cafeInfo.addressShort}
        </p>
        <p className="mt-3 text-[13px] font-bold uppercase tracking-[0.05em] text-primary sm:text-[14px]">
          espresso · koláče · víno · pivo
        </p>
      </div>
    </section>
  );
}
