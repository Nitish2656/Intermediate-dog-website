import { useEffect, useRef } from "react";

export function PawTrail() {
  const containerRef = useRef<HTMLDivElement>(null);
  const lastY = useRef(0);
  const idRef = useRef(0);

  const createPaw = (x: number, y: number, isFixed = true, rotation = 0) => {
    if (!containerRef.current) return;
    const paw = document.createElement("div");
    paw.className = "paw-mark";
    paw.style.cssText = `
      position: ${isFixed ? "fixed" : "absolute"};
      left: ${x}px;
      top: ${y}px;
      font-size: 24px;
      opacity: 0;
      transform: translate(-50%, -50%) rotate(${rotation}deg);
      pointer-events: none;
      z-index: 9999;
      animation: paw-trail 1s cubic-bezier(0.4, 0, 0.2, 1) forwards;
      filter: drop-shadow(0 4px 6px rgba(0,0,0,0.1));
    `;
    paw.textContent = "🐾";
    containerRef.current.appendChild(paw);
    setTimeout(() => paw.remove(), 1000);
  };

  useEffect(() => {
    // Scroll trail logic
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        if (Math.abs(y - lastY.current) > 150) {
          lastY.current = y;
          const x = 20 + (idRef.current % 2) * 40;
          const py = (y % window.innerHeight) * 0.8 + 100;
          createPaw(x, py, true, -15 + (idRef.current % 2) * 30);
          idRef.current++;
        }
        ticking = false;
      });
    };

    // Click animation logic
    const onClick = (e: MouseEvent) => {
      const rotation = Math.random() * 360;
      createPaw(e.clientX, e.clientY, true, rotation);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("mousedown", onClick);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("mousedown", onClick);
    };
  }, []);

  return <div ref={containerRef} className="fixed inset-0 pointer-events-none z-[9999]" aria-hidden="true" />;
}
