import { ArrowUpRight } from "lucide-react";
import type { Profile } from "@/lib/data";

interface ProfileCardProps {
  profile: Profile;
}

export default function ProfileCard({ profile }: ProfileCardProps) {
  return (
    <article className="grid gap-8 border border-line bg-surface p-6 md:grid-cols-[200px_1fr] md:p-8">
      <div className="grid aspect-square place-items-center bg-navy text-paper" role="img" aria-label={`Monogram portrait placeholder for ${profile.name}`}>
        <span className="font-serif text-6xl">RR</span>
      </div>
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.15em] text-teal">{profile.role}</p>
        <h3 className="mt-3 font-serif text-3xl text-ink">{profile.name}</h3>
        <p className="mt-4 max-w-3xl leading-7 text-secondary">{profile.biography}</p>
        <ul className="mt-6 flex flex-wrap gap-2">
          {profile.focus.map((item) => <li key={item} className="border border-line px-3 py-2 text-xs font-medium text-secondary">{item}</li>)}
        </ul>
        <a className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-indigo hover:underline" href="https://www.kshetra.org/" target="_blank" rel="noreferrer">
          Kshetra institutional profile <ArrowUpRight aria-hidden="true" className="size-4" />
        </a>
      </div>
    </article>
  );
}
