import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "outline";
  className?: string;
};

export function Button({ href, children, variant = "primary", className = "" }: ButtonProps) {
  return (
    <Link className={`button button-${variant} ${className}`} href={href}>
      <span>{children}</span>
      <span className="button-icon" aria-hidden="true">
        <ArrowRight size={17} strokeWidth={1.8} />
      </span>
    </Link>
  );
}
