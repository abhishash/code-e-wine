import Link from 'next/link';

export default function BrandLogo({ footer = false, onClick }: { footer?: boolean; onClick?: () => void }) {
  return (
    <Link className={`cr-brand${footer ? ' cr-brand-footer' : ''}`} href="/" aria-label="CodeRobo home" onClick={onClick}>

      <svg
        className="cr-brand-symbol"
        viewBox="0 0 512 512"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <g
          stroke="currentColor"
          strokeWidth="16"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Robot helmet top */}
          <path d="M60 193C83 101 160 40 256 40C357 40 433 104 433 193" />

          {/* Top antenna */}
          <path d="M240 40V129" />

          {/* Main face and head profile */}
          <path d="M52 224H176" />
          <path d="M304 224H436L458 282C465 300 451 308 434 312V376C434 399 417 414 395 414H322C275 414 240 379 240 331V320" />

          {/* Back of head */}
          <path d="M60 224C54 270 64 317 80 353" />

          {/* Mechanical ear */}
          <circle cx="240" cy="224" r="64" />
          <circle cx="240" cy="224" r="24" />

          {/* Lower neck and jaw */}
          <path d="M104 384H255" />
          <path d="M104 384C120 401 121 417 121 449L329 472V430C329 420 335 414 346 414" />

          {/* Neck connection */}
          <path d="M255 384C273 404 296 414 322 414" />
        </g>
      </svg>

      <span className="cr-brand-lockup"><span className="cr-brand-word">Code<span>Robo</span></span><span className="cr-brand-tagline">INNOVATION CONTINUES</span></span>
    </Link>
  );
}
