import Image from "next/image";
import type { CaseStudyPage } from "@/lib/marketing/case-studies";
import { cn } from "@/lib/utils";

export function StudyLogo({
  study,
  className,
}: {
  study: CaseStudyPage;
  className?: string;
}) {
  const initials = study.name
    .split(/\s+/)
    .map((word) => word[0])
    .join("")
    .slice(0, 2);

  return (
    <div
      className={cn(
        "flex items-center justify-center overflow-hidden rounded-xl border border-white/10",
        study.logo
          ? study.logo.onDark
            ? "bg-black"
            : "bg-white"
          : "bg-linear-to-br from-brand to-brand-soft",
        className,
      )}
    >
      {study.logo ? (
        <Image
          src={study.logo.src}
          alt={`${study.name} logo`}
          width={study.logo.width}
          height={study.logo.height}
          sizes="200px"
          className="h-3/5 w-auto max-w-[80%] object-contain"
        />
      ) : (
        <span className="font-display text-xl font-extrabold text-white">
          {initials}
        </span>
      )}
    </div>
  );
}
