interface DepLogoProps {
  className?: string;
}

export function DepLogo({ className = "h-8 w-8" }: DepLogoProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Outer architectural frame with open top-right corner */}
      <path
        d="M34 4H6V44H42V14"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="square"
      />
      {/* Corner registration dot */}
      <rect x="38" y="4" width="4" height="4" fill="currentColor" />

      {/* Geometric 'D' */}
      <path
        d="M12 15H17.5C21.09 15 23.5 17.41 23.5 24C23.5 30.59 21.09 33 17.5 33H12V15Z"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinejoin="miter"
      />

      {/* Geometric 'E' + 'P' interlocking stems */}
      <path
        d="M27.5 15H35.5M27.5 24H33.5M27.5 33H35.5M27.5 15V33"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="square"
      />
    </svg>
  );
}
