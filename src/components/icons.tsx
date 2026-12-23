import { SOCIAL_PATHS } from "./social-paths";

type IconProps = { size?: number; color?: string; className?: string };

export function SocialIcon({
  name,
  size = 20,
  color = "currentColor",
  className,
}: IconProps & { name: keyof typeof SOCIAL_PATHS }) {
  const { viewBox, d } = SOCIAL_PATHS[name];
  return (
    <svg width={size} height={size} viewBox={viewBox} fill={color} aria-hidden="true" className={className}>
      <path d={d} />
    </svg>
  );
}

export function MailIcon({ size = 20, color = "currentColor" }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7l9 6 9-6" />
    </svg>
  );
}

/** Ikon cabang rintiskode. */
export function BrandMark({
  size = 36,
  stroke = "#FFFFFF",
  dot = "#3BE3FF",
}: {
  size?: number;
  stroke?: string;
  dot?: string;
}) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" aria-hidden="true">
      <path d="M40 94 L40 22" fill="none" stroke={stroke} strokeWidth={13} strokeLinecap="round" />
      <path d="M40 78 C40 52 84 64 84 40" fill="none" stroke={stroke} strokeWidth={13} strokeLinecap="round" />
      <circle cx="84" cy="32" r="18" fill={dot} />
    </svg>
  );
}

/** Logo resmi tools/bahasa dari public/logos. */
export function ToolLogo({ name, size = 22 }: { name: string; size?: number }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={`/logos/${name}.svg`} alt="" width={size} height={size} className="lg" decoding="async" />
  );
}
