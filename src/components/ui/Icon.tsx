import { icons, type LucideProps } from "lucide-react";
import { cn } from "@/lib/utils";

export type IconName = keyof typeof icons;

interface IconProps extends Omit<LucideProps, "ref"> {
  name: IconName;
  decorative?: boolean;
}

export function Icon({
  name,
  className,
  decorative = true,
  ...props
}: IconProps) {
  const LucideIcon = icons[name];
  if (!LucideIcon) return null;

  return (
    <LucideIcon
      aria-hidden={decorative ? "true" : undefined}
      className={cn("shrink-0", className)}
      {...props}
    />
  );
}
