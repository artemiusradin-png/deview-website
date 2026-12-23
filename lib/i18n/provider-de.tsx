"use client";

import type { ReactNode } from "react";
import { LocaleProvider } from "./locale-context";
import { de } from "./strings/de";

/** Its own module, so visitors only download the language they read. */
export function DeProvider({ children }: { children: ReactNode }) {
  return <LocaleProvider locale="de" strings={de}>{children}</LocaleProvider>;
}
