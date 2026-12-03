import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "blue" | "secondary" | "ghost-dark";
type Size = "sm" | "md" | "lg" | "xl";

const variantClass: Record<Variant, string> = {
  primary: "btn-primary",
  blue: "btn-blue",
  secondary: "btn-secondary",
  "ghost-dark": "btn-ghost-dark",
};

export function buttonClasses(variant: Variant = "primary", size: Size = "md", className?: string) {
  return cn("btn", variantClass[variant], `btn-${size}`, className);
}

interface CommonProps {
  variant?: Variant;
  size?: Size;
  icon?: ReactNode;
  trailingIcon?: ReactNode;
  className?: string;
  children: ReactNode;
}

export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  icon,
  trailingIcon,
  className,
  children,
  ...rest
}: CommonProps & Omit<ComponentProps<typeof Link>, "className" | "children">) {
  return (
    <Link href={href} className={buttonClasses(variant, size, className)} {...rest}>
      {icon}
      <span>{children}</span>
      {trailingIcon ? <span className="btn-icon-trailing inline-flex">{trailingIcon}</span> : null}
    </Link>
  );
}

export function Button({
  variant = "primary",
  size = "md",
  icon,
  trailingIcon,
  className,
  children,
  type = "button",
  ...rest
}: CommonProps & Omit<ComponentProps<"button">, "className" | "children">) {
  return (
    <button type={type} className={buttonClasses(variant, size, className)} {...rest}>
      {icon}
      <span>{children}</span>
      {trailingIcon ? <span className="btn-icon-trailing inline-flex">{trailingIcon}</span> : null}
    </button>
  );
}
