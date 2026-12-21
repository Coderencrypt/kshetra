import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { PolicyBrief } from "@/lib/data";

interface PolicyBriefCardProps {
  brief: PolicyBrief;
}

export default function PolicyBriefCard({ brief }: PolicyBriefCardProps) {
  return (
    <article className="flex h-full flex-col border border-line bg-surface p-6 transition-colors hover:border-indigo">
      <div className="flex items-center justify-between gap-4">
        <span className="text-xs font-semibold uppercase tracking-[0.14em] text-teal">{brief.tag}</span>
        <time className="text-xs text-muted" dateTime={brief.date}>{new Date(`${brief.date}T12:00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</time>
      </div>
      <h2 className="mt-6 font-serif text-2xl leading-tight text-ink">{brief.title}</h2>
      <p className="mt-4 text-sm leading-6 text-secondary">{brief.summary}</p>
      <div className="mt-auto flex items-center justify-between gap-3 pt-8 text-xs text-muted">
        <span>{brief.readingTime} · {brief.sector}</span>
        <Link href={`/insights#${brief.slug}`} className="inline-flex items-center gap-1 font-semibold text-indigo hover:underline">
          Read brief <ArrowUpRight aria-hidden="true" className="size-4" />
        </Link>
      </div>
    </article>
  );
}
