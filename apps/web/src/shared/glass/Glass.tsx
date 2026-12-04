import { useId, type ReactNode, type PointerEvent, type CSSProperties } from 'react';

let frame = 0;
export function trackGlass(event: PointerEvent<HTMLElement>) {
  const panel = (event.target as HTMLElement).closest<HTMLElement>(
    '.glass, .polished-glass, .button, .icon-button',
  );
  if (!panel || event.pointerType === 'touch' ||
      panel.closest('[data-motion="false"]') ||
      matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const { clientX, clientY } = event;
  cancelAnimationFrame(frame);
  frame = requestAnimationFrame(() => {
    const bounds = panel.getBoundingClientRect();
    if (!panel.isConnected || !bounds.width || !bounds.height) return;
    const x = (clientX - bounds.left) / bounds.width;
    const y = (clientY - bounds.top) / bounds.height;
    panel.style.setProperty('--light-x', (100 * x) + '%');
    panel.style.setProperty('--light-y', (100 * y) + '%');
    panel.style.setProperty('--tilt-x', ((.5 - y) * 5) + 'deg');
    panel.style.setProperty('--tilt-y', ((x - .5) * 5) + 'deg');
  });
}

export function Glass({ children, className = '', edgeShift = 5, optical = false }: {
  children: ReactNode; className?: string; edgeShift?: number; optical?: boolean;
}) {
  return (
    <section className={`glass ${className}`}>
      {optical && <span className="glass-edge-reflection" aria-hidden="true"
        style={{ '--edge-shift': Math.min(12, Math.max(0, edgeShift)) + 'px' } as CSSProperties} />}
      {children}
    </section>
  );
}

export function OpticalScene() {
  const id = useId();
  return (
    <svg className="optical-scene" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice"
      aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={id + '-face'} x1="14%" y1="3%" x2="86%" y2="98%">
          <stop stopColor="#fcfdfb" stopOpacity=".9" />
          <stop offset=".29" stopColor="#f7f6f0" stopOpacity=".04" />
          <stop offset=".55" stopColor="#9fc8da" stopOpacity=".06" />
          <stop offset=".8" stopColor="#789eaf" stopOpacity=".24" />
          <stop offset="1" stopColor="#e9d4ac" stopOpacity=".54" />
        </linearGradient>
        <linearGradient id={id + '-rim'} x1="5%" y1="2%" x2="90%" y2="94%">
          <stop stopColor="#fff" />
          <stop offset=".27" stopColor="#4c7488" stopOpacity=".62" />
          <stop offset=".43" stopColor="#fff" stopOpacity=".88" />
          <stop offset=".78" stopColor="#456f84" stopOpacity=".65" />
          <stop offset="1" stopColor="#f7fcff" stopOpacity=".4" />
        </linearGradient>
      </defs>
      <path d="M-152 313C110 94 247 98 434 221S769 381 967 168 1288-35 1541 62"
        fill="none" stroke="#779aa9" strokeOpacity=".16" strokeWidth="72" transform="translate(8 24)" />
      <path d="M-157 238C125 34 281 111 443 219S754 361 945 147 1284-68 1549 44L1550 115C1271-2 1170 36 985 218S639 422 411 276 96 172-157 381Z"
        fill={'url(#' + id + '-face)'} stroke={'url(#' + id + '-rim)'} strokeWidth="4" />
      <path d="M-110 257C134 81 259 122 431 235S747 387 962 171 1290-40 1518 59M-110 356C143 167 269 184 419 278"
        fill="none" stroke={'url(#' + id + '-rim)'} strokeWidth="2" />
      <path d="M-168 862C109 644 250 737 478 803S815 943 1020 716 1294 531 1520 631L1520 777C1268 673 1198 684 1074 821S750 1051 445 901 75 811-168 1041Z"
        fill={'url(#' + id + '-face)'} stroke={'url(#' + id + '-rim)'} strokeWidth="5" />
      <path d="M-78 842C144 698 272 777 453 835S796 984 1041 735 1311 580 1511 651"
        fill="none" stroke="#fff" strokeOpacity=".59" strokeWidth="3" />
    </svg>
  );
}

export function CrystalGift() {
  const id = useId();
  const paint = (name: string) => 'url(#' + id + '-' + name + ')';
  const profile = 'M67 43C98 24 143 21 166 35C187 49 199 102 184 134C171 160 120 170 85 151C54 134 43 68 67 43Z';
  return (
    <svg className="studio-sculpture" viewBox="0 0 300 205" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={id + '-body'} x1="18%" x2="87%" y2="100%">
          <stop stopColor="#fff" stopOpacity=".95" />
          <stop offset=".27" stopColor="#e8faff" stopOpacity=".19" />
          <stop offset=".46" stopColor="#c4e9f2" stopOpacity=".09" />
          <stop offset=".49" stopColor="#365e75" stopOpacity=".36" />
          <stop offset=".53" stopColor="#ecfdff" stopOpacity=".56" />
          <stop offset=".73" stopColor="#8fcbdc" stopOpacity=".26" />
          <stop offset="1" stopColor="#f0ffff" stopOpacity=".76" />
        </linearGradient>
        <linearGradient id={id + '-rim'} x1="9%" y1="10%" x2="88%" y2="94%">
          <stop stopColor="#fff" />
          <stop offset=".24" stopColor="#adccd9" />
          <stop offset=".39" stopColor="#f9ffff" />
          <stop offset=".66" stopColor="#31566e" />
          <stop offset=".83" stopColor="#cff5fa" />
          <stop offset="1" stopColor="#f8ffff" />
        </linearGradient>
        <radialGradient id={id + '-shadow'}>
          <stop stopColor="#19465b" stopOpacity=".33" />
          <stop offset="1" stopColor="#19465b" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="144" cy="176" rx="111" ry="19" fill={paint('shadow')} />
      <ellipse cx="223" cy="177" rx="60" ry="14" fill={paint('shadow')} />
      <g transform="rotate(-12 124 96)" strokeLinejoin="round">
        <path d={profile} transform="translate(13 5)" fill={paint('body')} stroke={paint('rim')} strokeWidth="6" />
        <path d={profile} transform="translate(6 3)" fill={paint('body')} stroke={paint('rim')} strokeWidth="5" />
        <path d={profile} fill={paint('body')} stroke={paint('rim')} strokeWidth="4" />
        <path d="M62 83C90 58 152 50 185 70M65 92C99 67 153 58 187 77" fill="none" stroke="#fff" strokeOpacity=".62" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M69 60C77 40 135 28 162 39M73 132C90 153 145 156 171 132"
          fill="none" stroke="#fff" strokeOpacity=".88" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M92 62h18v18H92zM135 62h18v18h-18zM92 105h18v18H92zM122 63v21h-7m9 11h15v-7m14 12h-10v22m-20-9v10h7m21 2h3M111 91H98"
          fill="none" stroke="#28667d" strokeWidth="4" strokeLinecap="round" />
      </g>
      <path d="M207 105C224 94 250 103 259 121C270 143 254 167 235 170C218 174 194 163 191 145C186 129 192 114 207 105Z"
        fill={paint('body')} stroke={paint('rim')} strokeWidth="5" />
      <path d="M194 135C208 118 241 116 258 130" fill="none" stroke="#fff" strokeOpacity=".64" strokeWidth="1.5" />
      <path d="M198 125C204 107 230 102 245 113" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
      <path d="M209 133h31v9h-31zM212 142v13h25v-13m-12-9v22m0-22c-13 0-12-14-5-9 3 1 5 9 5 9s4-9 8-10c8-2 5 10-8 10Z"
        fill="none" stroke="#28667d" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}