import type { PropsWithChildren } from "react";

export function Card({ children }: PropsWithChildren) {
  return <section style={{ border: "1px solid #e5e7eb", padding: 12 }}>{children}</section>;
}
