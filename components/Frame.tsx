import type { ReactNode } from "react";

export function Frame({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`frame ${className}`.trim()}>
      <span className="b tl" aria-hidden="true" />
      <span className="b tr" aria-hidden="true" />
      <span className="b bl" aria-hidden="true" />
      <span className="b br" aria-hidden="true" />
      {children}
    </div>
  );
}
