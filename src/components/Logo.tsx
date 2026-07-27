interface LogoProps {
  size?: number;
  className?: string;
}

export default function Logo({ size = 20, className }: LogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path d="M2 11V2H11" stroke="currentColor" strokeWidth="2.5" strokeLinecap="square" />
      <path d="M29 2H38V11" stroke="currentColor" strokeWidth="2.5" strokeLinecap="square" />
      <path d="M38 29V38H29" stroke="currentColor" strokeWidth="2.5" strokeLinecap="square" />
      <path d="M11 38H2V29" stroke="currentColor" strokeWidth="2.5" strokeLinecap="square" />
      <rect x="15" y="15" width="10" height="10" fill="currentColor" />
    </svg>
  );
}
