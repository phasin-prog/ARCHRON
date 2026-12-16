"use client";

import { memo } from "react";

// Zero-API: no external view-count telemetry
export const ViewBadge = memo(function ViewBadge(_props: { slug: string; className?: string }) {
  void _props;
  return null;
});
