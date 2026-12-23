"use client";

import NextLink from "next/link";
import type { ComponentProps } from "react";
import { useOptionalLocaleContext } from "@/lib/i18n/locale-context";

/** next/link that keeps visitors in their language: links written as /en/... open in the current one. */
export default function SiteLink({ href, ...rest }: ComponentProps<typeof NextLink>) {
  const ctx = useOptionalLocaleContext();
  const target = ctx && typeof href === "string" && /^\/en(?=[/?#]|$)/.test(href) ? `/${ctx.locale}${href.slice(3)}` : href;
  return <NextLink {...rest} href={target} />;
}
