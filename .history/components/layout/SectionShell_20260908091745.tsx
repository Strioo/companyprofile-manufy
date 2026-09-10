import type { ReactNode } from "react";

type SectionShellProps = {
  children: ReactNode;
  className?: string;
  id?: string;
  labelledBy?: string;
};

export function SectionShell({ children, className = "", id, labelledBy }: SectionShellProps) {
  return (
    <section className={`section-shell ${className}`} id={id} aria-labelledby={labelledBy}>
      {children}
    </section>
  );
}
