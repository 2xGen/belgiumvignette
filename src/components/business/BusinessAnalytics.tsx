"use client";

import { useEffect } from "react";
import { track } from "@vercel/analytics";

export function trackBusinessEvent(
  event:
    | "business_page_view"
    | "business_cta_click"
    | "business_form_start"
    | "business_form_submit_success"
    | "business_form_submit_error",
  properties?: Record<string, string>,
) {
  track(event, properties);
}

export default function BusinessPageView() {
  useEffect(() => {
    trackBusinessEvent("business_page_view");
  }, []);

  return null;
}
