"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { seriesBooks, groupLabels } from "@/lib/catalog";

const START = seriesBooks.findIndex((b) => b.slug === "contempt");

export default function SeriesCarousel() {
  const [active, setActive] = useState(START);
  const [paused, setPaused] = useState(false);
  const reduced = useRef(false);
  const listRef = useRef<HTMLUListElement | null>(null);

  useEffect(() => {
    reduced.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => {
      if (reduced.current) return;
      setActive((i) => (i + 1) % seriesBooks.length);
    }, 5500);
    return () => clearInterval(t);
  }, [paused]);

  useEffect(() => {
    const ul = listRef.current;
    const el = ul?.children[active] as HTMLElement | undefined;
    if (!ul || !el || ul.scrollWidth <= ul.clientWidth) return;
    ul.scrollTo({ left: el.offsetLeft - (ul.clientWidth - el.offsetWidth) / 2, behavior: reduced.current ? "auto" : "smooth" });
  }, [active]);

  const book = seriesBooks[active];

  return (
    <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      <ul ref={listRef} className="flex items-end justify-start md:justify-center gap-3 md:gap-5 overflow-x-auto md:overflow-visible snap-x snap-mandatory pb-4 px-2" aria-label="The Civic Noir series in story order">
        {seriesBooks.map((b, i) => {
          const on = i === active;
          return (
            <li key={b.slug} className="shrink-0 snap-center">
              <button
                type="button"
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                aria-pressed={on}
                aria-label={`${b.title}, book ${b.number}. ${b.status}`}
                className={`block relative transition-all duration-500 ease-out ${on ? "opacity-100 -translate-y-2" : "opacity-50 hover:opacity-90"}`}
                style={{ width: on ? "clamp(150px, 20vw, 230px)" : "clamp(84px, 10vw, 118px)" }}
              >
                <div className={`relative aspect-[2/3] overflow-hidden border ${on ? "border-gold/50 shadow-2xl shadow-black/60" : "border-bone-300/10"}`}>
                  <Image src={b.cover} alt={`${b.title} cover`} fill sizes="230px" className="object-cover" />
                </div>
              </button>
            </li>
          );
        })}
      </ul>

      <div className="max-w-xl mx-auto text-center mt-8 min-h-[15rem]" aria-live="polite">
        <p className="text-[10px] font-sans font-light tracking-ultra uppercase text-burgundy-light mb-3">Book {book.number} &middot; {groupLabels[book.group]}</p>
        <h3 className="font-serif text-4xl text-bone-100 font-light mb-2">{book.title}</h3>
        <p className="text-[11px] font-sans font-light tracking-widest uppercase text-gold/80 mb-5">{book.status}</p>
        {book.synopsis ? (
          <>
            <p className="font-serif text-lg text-bone-200/90 italic leading-relaxed mb-4">{book.synopsis}</p>
            <p className="text-sm text-bone-300/70 font-light leading-relaxed">{book.experience}</p>
          </>
        ) : (
          <p className="font-serif text-lg text-bone-300/70 italic leading-relaxed">Comes after Complicit. Details appear when the book is ready to talk about.</p>
        )}
        {book.href && <Link href={book.href} className="btn-secondary mt-6">About {book.title}</Link>}
      </div>
    </div>
  );
}
