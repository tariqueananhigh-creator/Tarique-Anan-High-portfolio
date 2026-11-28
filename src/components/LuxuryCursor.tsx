import { useEffect, useRef, useState } from 'react';

export function LuxuryCursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [hoverMode, setHoverMode] = useState<'default' | 'interactive' | 'view'>('default');
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!finePointer || reducedMotion) {
      setEnabled(false);
      return;
    }

    setEnabled(true);
    document.body.classList.add('custom-cursor-enabled');

    let mouseX = -120;
    let mouseY = -120;
    let ringX = -120;
    let ringY = -120;
    let frameId = 0;

    const handleMouseMove = (event: MouseEvent) => {
      mouseX = event.clientX;
      mouseY = event.clientY;
      setVisible(true);

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }
    };

    const handleMouseLeave = () => {
      setVisible(false);
    };

    const handleMouseOver = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      if (!target) return;

      if (target.closest('[data-cursor="view"]')) {
        setHoverMode('view');
        return;
      }
      if (target.closest('a, button, input, select, textarea, [role="button"]')) {
        setHoverMode('interactive');
        return;
      }
      setHoverMode('default');
    };

    const animateRing = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }
      frameId = window.requestAnimationFrame(animateRing);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseover', handleMouseOver);
    frameId = window.requestAnimationFrame(animateRing);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseover', handleMouseOver);
      document.body.classList.remove('custom-cursor-enabled');
    };
  }, []);

  if (!enabled) {
    return null;
  }

  const ringSizeClass =
    hoverMode === 'view'
      ? 'h-16 w-16 -ml-8 -mt-8 border-[#D6B779] bg-[#7C3AED]/20'
      : hoverMode === 'interactive'
        ? 'h-11 w-11 -ml-[22px] -mt-[22px] border-[#7C3AED] bg-[#7C3AED]/15'
        : 'h-8 w-8 -ml-4 -mt-4 border-[#D6B779]/80 bg-transparent';

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-[90] flex items-center justify-center rounded-full border transition-[width,height,margin,border-color,background-color,opacity] duration-200 ease-out ${ringSizeClass} ${
          visible ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          boxShadow: '0 0 24px rgba(124, 58, 237, 0.28)',
        }}
      >
        {hoverMode === 'view' && (
          <span className="text-[10px] font-semibold tracking-wider text-[#D6B779]">View</span>
        )}
      </div>
      <div
        ref={dotRef}
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-[91] -ml-1 -mt-1 h-2 w-2 rounded-full bg-[#D6B779] transition-opacity duration-150 ${
          visible && hoverMode !== 'view' ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </>
  );
}
