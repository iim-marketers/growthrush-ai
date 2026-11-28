import type { LucideIcon } from "lucide-react";

export type Point = { title: string; body: string };

export type Highlight = { value: string; label: string };

export type ContentSection =
  | { kind: "points"; title: string; items: Point[] }
  | { kind: "steps"; title: string; items: Point[] };

export type DetailPage = {
  slug: string;
  name: string;
  summary: string;
  metaTitle: string;
  keywords: string[];
  description: string;
  title: string;
  intro: string;
  icon: LucideIcon;
  highlights?: Highlight[];
  sections: ContentSection[];
};
