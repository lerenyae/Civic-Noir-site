import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { samples } from "@/lib/samples";
import SectionReveal from "@/components/SectionReveal";

export const metadata: Metadata = { title: "Read the first pages", description: "Free sample reads from Contempt, The Rooms We Keep, Good Neighbors, TITHE$ and Greener Grass by LeRenyae Watkins." };

export default function ReadIndex() {
  return (
    <section className="py-20 px-6">
      <div className="max-w-5xl mx-auto">
        <SectionReveal>
          <p className="text-[10px] font-sans font-light tracking-ultra uppercase text-gold/75 mb-4">Start reading</p>
          <h1 className="font-serif text-4xl md:text-5xl text-bone-200 font-light mb-4">The first pages, free.</h1>
          <p className="font-serif text-lg text-bone-300/75 italic max-w-2xl mb-14">Pick a book and read the opening. Every sample ends on the line that makes the next one the only thing you want.</p>
        </SectionReveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
          <Link href="/chapter-one" className="group block">
            <div className="relative aspect-[2/3] border border-bone-300/10 mb-5 overflow-hidden"><Image src="/covers/contempt-cover.png" alt="Contempt cover" fill sizes="320px" className="object-cover group-hover:scale-[1.02] transition-transform duration-500" /></div>
            <p className="text-[10px] tracking-ultra uppercase text-gold/75 mb-1">Civic noir &middot; Courtroom novel</p>
            <h2 className="font-serif text-2xl text-bone-100 mb-1">Contempt</h2>
            <p className="text-sm text-bone-300/70">Chapter One</p>
          </Link>
          {samples.map((s) => (
            <Link key={s.slug} href={`/read/${s.slug}`} className="group block">
              <div className="relative aspect-[2/3] border border-bone-300/10 mb-5 overflow-hidden"><Image src={s.cover} alt={`${s.title} cover`} fill sizes="320px" className="object-cover group-hover:scale-[1.02] transition-transform duration-500" /></div>
              <p className="text-[10px] tracking-ultra uppercase text-gold/75 mb-1">{s.genre}</p>
              <h2 className="font-serif text-2xl text-bone-100 mb-1">{s.title}</h2>
              <p className="text-sm text-bone-300/70">{s.label}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
