"use client";

import type { ReactNode } from "react";
import { LocaleProvider } from "./locale-context";
import { zhHk } from "./strings/zh-hk";

/** Its own module, so visitors only download the language they read. */
export function ZhHkProvider({ children }: { children: ReactNode }) {
  return <LocaleProvider locale="zh-hk" strings={zhHk}>{children}</LocaleProvider>;
}
