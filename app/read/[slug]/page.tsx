import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { samples } from "@/lib/samples";
import Newsletter from "@/components/Newsletter";

export function generateStaticParams() { return samples.map((s) => ({ slug: s.slug })); }

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const s = samples.find((x) => x.slug === params.slug);
  if (!s) return {};
  if (s.kind === "synopsis") return { title: `${s.title}: About the book`, description: `${s.genre}. ${s.paras[1]}` };
  return { title: `Read ${s.title}: ${s.label}`, description: `${s.genre}. A sample read from ${s.title} by LeRenyae Watkins.` };
}

export default function ReadSample({ params }: { params: { slug: string } }) {
  const s = samples.find((x) => x.slug === params.slug);
  if (!s) notFound();
  return (
    <>
      <article className="py-16 px-6">
        <div className="max-w-2xl mx-auto">
          <Link href="/read" className="text-[10px] font-sans font-light tracking-ultra uppercase text-bone-300/60 hover:text-gold transition-colors">&larr; All books</Link>
          <header className="mt-10 mb-12 flex gap-6 items-center">
            <div className="relative w-24 shrink-0 aspect-[2/3] border border-bone-300/10"><Image src={s.cover} alt={`${s.title} cover`} fill sizes="96px" className="object-cover" /></div>
            <div>
              <p className="text-[10px] font-sans font-light tracking-ultra uppercase text-gold/75 mb-2">{s.genre}</p>
              <h1 className="font-serif text-4xl text-bone-100 font-light">{s.title}</h1>
              <p className="text-sm text-bone-300/70 mt-1">{s.label}</p>
            </div>
          </header>
          {s.warning && <p className="text-xs tracking-widest uppercase text-burgundy-light mb-8">{s.warning}</p>}
          {s.kind === "synopsis" ? (
            <div className="font-serif text-[1.2rem] leading-[1.75] text-bone-200/95">
              <p className="text-[10px] font-sans font-light tracking-ultra uppercase text-gold/75 mb-6">{s.paras[0]}</p>
              {s.paras.slice(1).map((p, i) => <p key={i} className="mb-6">{p}</p>)}
            </div>
          ) : s.kind === "prose" ? (
            <div className="font-serif text-[1.2rem] leading-[1.75] text-bone-200/95 [&>p]:mb-0 [&>p+p]:indent-[1.5em]">
              {s.paras.map((p, i) => <p key={i}>{p}</p>)}
            </div>
          ) : (
            <div className="font-serif text-[1.2rem] leading-[1.75] text-bone-200/95">
              {s.paras.map((raw, i) => { const [n, t, b] = raw.split("|"); return (
                <section key={i} className="mb-14">
                  <p className="text-[10px] font-sans tracking-ultra uppercase text-gold/75 mb-2">{n}</p>
                  <h2 className="text-2xl text-bone-100 mb-4">{t}</h2>
                  <p>{b}</p>
                </section>); })}
            </div>
          )}
          <div className="gold-rule my-14" />
          {s.kind !== "synopsis" && <p className="text-center text-[10px] font-sans font-light tracking-ultra uppercase text-gold/75 mb-6">End of sample</p>}
          <p className="text-center font-serif text-lg text-bone-300/80 italic">{s.buy ? <a href={s.buy} target="_blank" rel="noopener noreferrer" className="btn-primary not-italic">{s.buyLabel}</a> : s.buyLabel}</p>
        </div>
      </article>
      <Newsletter variant="compact" campaign={`sample-${s.slug}`} />
    </>
  );
}
