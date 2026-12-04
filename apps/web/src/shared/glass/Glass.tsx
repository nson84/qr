import { useId, type ReactNode, type PointerEvent, type CSSProperties } from 'react';

let frame = 0;
export function trackGlass(event: PointerEvent<HTMLElement>) {
  const panel = (event.target as HTMLElement).closest<HTMLElement>(
    '.glass, .button, .icon-button',
  );
  if (!panel || event.pointerType === 'touch' ||
      panel.closest('[data-motion="false"]') ||
      matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const { clientX, clientY } = event;
  cancelAnimationFrame(frame);
  frame = requestAnimationFrame(() => {
    const bounds = panel.getBoundingClientRect();
    const x = (clientX - bounds.left) / bounds.width;
    const y = (clientY - bounds.top) / bounds.height;
    panel.style.setProperty('--light-x', (100 * x) + '%');
    panel.style.setProperty('--light-y', (100 * y) + '%');
    panel.style.setProperty('--tilt-x', ((.5 - y) * 5) + 'deg');
    panel.style.setProperty('--tilt-y', ((x - .5) * 5) + 'deg');
  });
}

export function Glass({ children, className = '', refraction = 5, optical = false }: {
  children: ReactNode; className?: string; refraction?: number; optical?: boolean;
}) {
  const id = useId();
  return (
    <section className={`glass ${className}`}>
      {optical && (
        <>
          <svg className="optical-defs" aria-hidden="true" focusable="false">
            <filter id={id}>
              <feTurbulence type="fractalNoise" baseFrequency=".009 .014" numOctaves="1" result="noise" />
              <feDisplacementMap in="SourceGraphic" in2="noise" scale={Math.min(12, Math.max(0, refraction))} xChannelSelector="R" yChannelSelector="G" />
            </filter>
          </svg>
          <span className="glass-refraction" aria-hidden="true" style={{ '--glass-filter': `url("#${id}")` } as CSSProperties} />
        </>
      )}
      {children}
    </section>
  );
}
