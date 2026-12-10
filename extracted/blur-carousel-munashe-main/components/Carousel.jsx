"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { PROJECTS, CATEGORIES } from "../gl/config";

export default function Carousel() {
  const canvasRef = useRef(null);
  const navigationTimer = useRef(null);
  const [active, setActive] = useState(0);
  const router = useRouter();

  useEffect(() => {
    let dispose;
    let cancelled = false;
    import("../gl/scene.js").then(({ createCarousel }) => {
      if (cancelled || !canvasRef.current) return;
      try {
        dispose = createCarousel(canvasRef.current, {
          onActiveChange: (index) => setActive(((index % PROJECTS.length) + PROJECTS.length) % PROJECTS.length),
          onCardClick: (index) => {
            const work = PROJECTS[index];
            if (!work) return;
            window.clearTimeout(navigationTimer.current);
            navigationTimer.current = window.setTimeout(() => router.push(`/work/${work.slug}`), 300);
          },
        });
      } catch (error) {
        console.warn("WebGL carousel unavailable:", error);
      }
    }).catch((error) => console.error("Unable to load carousel:", error));

    return () => {
      cancelled = true;
      window.clearTimeout(navigationTimer.current);
      dispose?.();
    };
  }, [router]);

  const activeWork = PROJECTS[active];
  const activeCategory = activeWork ? CATEGORIES.find((item) => item.slug === activeWork.category) : null;

  return (
    <div className="thekiso-carousel">
      <canvas ref={canvasRef} aria-label="Selected portfolio work. Scroll, drag, or use arrow keys to browse. Click a card to open its project." role="img" className="fixed inset-0 h-full w-full" />
      <div className="fixed top-6 left-6 z-20 sm:top-8 sm:left-10 lg:left-14">
        <Link href="/" className="block text-white" aria-label="Thekiso Mokhele home">
          <h1 className="main-font text-2xl font-bold tracking-tight leading-none sm:text-3xl">THEKISO</h1>
          <p className="main-font text-white/55 text-[10px] mt-1 tracking-[0.18em] uppercase sm:text-xs">Mokhele — Visual Artist</p>
        </Link>
      </div>
      <nav aria-label="Main navigation" className="fixed top-7 right-6 z-20 flex gap-5 sm:top-9 sm:right-10 sm:gap-8 lg:right-14">
        <Link href="/work" className="main-font text-white/70 hover:text-white text-xs tracking-widest uppercase transition-colors">Work</Link>
        <Link href="/about" className="main-font text-white/70 hover:text-white text-xs tracking-widest uppercase transition-colors">About</Link>
        <Link href="/contact" className="main-font text-white/70 hover:text-white text-xs tracking-widest uppercase transition-colors">Contact</Link>
      </nav>
      {activeWork && <div className="fixed bottom-8 left-6 z-20 max-w-[60vw] sm:bottom-10 sm:left-10 lg:left-14">
        <p className="main-font text-white/45 text-[10px] tracking-widest uppercase mb-1">{activeCategory?.title}</p>
        <Link href={`/work/${activeWork.slug}`} className="main-font text-white text-lg font-bold hover:underline sm:text-2xl">{activeWork.title}</Link>
        <p className="main-font text-white/40 text-[10px] mt-1">Click a card to explore the project ↗</p>
      </div>}
      <div aria-label="Portfolio project index" className="fixed bottom-2 right-0 z-20 hidden w-72 main-font font-medium sm:block">
        {PROJECTS.map((work, index) => <Link key={work.slug} href={`/work/${work.slug}`} className={`block px-2 py-0.5 text-xs leading-tight transition-colors ${index === active ? "bg-white text-black" : "text-white/50 hover:text-white"}`}>{work.title}</Link>)}
      </div>
      <div className="fixed bottom-6 right-6 z-20 sm:hidden">
        <Link href="/work" className="main-font text-white/70 text-[10px] uppercase tracking-widest underline underline-offset-4">Explore all work ↗</Link>
      </div>
    </div>
  );
}
