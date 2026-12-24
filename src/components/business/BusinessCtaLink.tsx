"use client";

import { trackBusinessEvent } from "@/components/business/BusinessAnalytics";

export default function BusinessCtaLink({
  href,
  children,
  className,
  cta,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
  cta: string;
}) {
  return (
    <a
      href={href}
      className={className}
      onClick={() => trackBusinessEvent("business_cta_click", { cta })}
    >
      {children}
    </a>
  );
}
