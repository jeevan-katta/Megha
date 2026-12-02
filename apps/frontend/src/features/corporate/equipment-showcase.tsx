'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Layers } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import s from './equipment.module.css';

interface EquipmentRange {
  name: string;
  slug: string;
  image: string;
  photo: string;
  description: string;
}

export function EquipmentShowcase({ ranges }: { ranges: EquipmentRange[] }) {
  const [active, setActive] = useState(0);
  const stage = useRef<HTMLDivElement>(null);
  const index = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; left: number; range: number } | null>(null);

  function goTo(position: number) {
    const el = stage.current;
    const card = el?.children[position] as HTMLElement | undefined;
    const first = el?.firstElementChild as HTMLElement | null;
    if (el && card && first) {
      el.scrollTo({
        left: card.offsetLeft - first.offsetLeft,
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
          ? 'instant'
          : 'smooth',
      });
    }
  }

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    let idle: number;
    function settle() {
      window.clearTimeout(idle);
      if (!el || drag.current) return;
      const first = el.children[0] as HTMLElement;
      const second = el.children[1] as HTMLElement | undefined;
      if (!second) return;
      const step = second.offsetLeft - first.offsetLeft;
      if (step <= 0) return;
      const nearest = Math.round(el.scrollLeft / step);
      setActive(Math.max(0, Math.min(el.children.length - 1, nearest)));
      delete el.dataset.dragging;
    }
    function scheduleSettle() {
      window.clearTimeout(idle);
      idle = window.setTimeout(settle, 120);
    }
    // Let native touch scrolling finish before moving the thumbnail strip.
    const eventName = 'onscrollend' in el ? 'scrollend' : 'scroll';
    const listener = eventName === 'scrollend' ? settle : scheduleSettle;
    el.addEventListener(eventName, listener, { passive: true });
    return () => {
      window.clearTimeout(idle);
      el.removeEventListener(eventName, listener);
    };
  }, []);

  useEffect(() => {
    const strip = index.current;
    const button = strip?.children[active] as HTMLButtonElement | undefined;
    if (!strip || !button || strip.scrollWidth <= strip.clientWidth) return;
    if (
      button.offsetLeft < strip.scrollLeft ||
      button.offsetLeft + button.offsetWidth > strip.scrollLeft + strip.clientWidth
    ) {
      strip.scrollTo({ left: button.offsetLeft - (strip.clientWidth - button.offsetWidth) / 2 });
    }
  }, [active]);

  return (
    <section id="solutions" className={s.showcase} aria-labelledby="equipment-title">
      <div className={s.heading}>
        <h2 id="equipment-title">
          Explore the <em>equipment</em>
        </h2>
        <Link href="/machines">
          All machines <ArrowUpRight size={17} aria-hidden="true" />
        </Link>
      </div>

      <div
        ref={stage}
        className={s.track}
        id="equipment-slides"
        aria-label="Equipment ranges"
        role="group"
        onPointerDown={(event) => {
          if (
            event.pointerType !== 'mouse' ||
            event.button !== 0 ||
            (event.target as Element).closest('a')
          )
            return;
          const el = event.currentTarget;
          const first = el.children[0] as HTMLElement;
          const second = el.children[1] as HTMLElement | undefined;
          const range = second
            ? Math.round(el.scrollLeft / (second.offsetLeft - first.offsetLeft))
            : 0;
          drag.current = { x: event.clientX, left: el.scrollLeft, range };
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerMove={(event) => {
          const start = drag.current;
          if (!start) return;
          const distance = start.x - event.clientX;
          if (Math.abs(distance) < 5 && !event.currentTarget.dataset.dragging) return;
          event.currentTarget.dataset.dragging = 'true';
          event.currentTarget.scrollLeft = start.left + distance;
        }}
        onPointerUp={(event) => {
          const start = drag.current;
          if (!start) return;
          drag.current = null;
          const el = event.currentTarget;
          if (!el.dataset.dragging) return;
          const distance = start.x - event.clientX;
          const shift =
            Math.abs(distance) >= Math.min(65, el.clientWidth * 0.14) ? Math.sign(distance) : 0;
          const target = Math.max(0, Math.min(ranges.length - 1, start.range + shift));
          const first = el.children[0] as HTMLElement;
          const card = el.children[target] as HTMLElement;
          if (Math.abs(el.scrollLeft - (card.offsetLeft - first.offsetLeft)) < 1) {
            delete el.dataset.dragging;
            setActive(target);
          } else {
            goTo(target);
          }
        }}
        onLostPointerCapture={(event) => {
          if (!drag.current) return;
          drag.current = null;
          delete event.currentTarget.dataset.dragging;
        }}
      >
        {ranges.map((range, i) => (
          <div className={s.slot} key={range.slug}>
            <article className={s.scene} data-product={range.photo === range.image}>
              <div className={s.photo}>
                <Image
                  src={range.photo}
                  alt=""
                  fill
                  sizes="(max-width: 650px) 100vw, (min-width: 1600px) 1160px, 76vw"
                />
              </div>
              <div className={s.copy}>
                <h3>{range.name}</h3>
                <p>{range.description}</p>
                <Link
                  href={'/machines/' + range.slug}
                  tabIndex={active === i ? 0 : -1}
                  aria-label={'Explore ' + range.name}
                >
                  Explore range <ArrowRight size={17} aria-hidden="true" />
                </Link>
              </div>
            </article>
          </div>
        ))}
      </div>

      <div className={s.index} ref={index} role="group" aria-label="Choose an equipment range">
        {ranges.map((range, i) => (
          <button
            type="button"
            key={range.slug}
            aria-controls="equipment-slides"
            aria-pressed={i === active}
            onClick={() => goTo(i)}
          >
            <span className={s.thumbnail}>
              {range.image === range.photo ? (
                <Layers size={26} aria-hidden="true" />
              ) : (
                <Image src={range.image} alt="" width={52} height={44} />
              )}
            </span>
            {range.name}
          </button>
        ))}
      </div>
      <span className={s.sr} role="status" aria-atomic="true">
        {ranges[active].name}, range {active + 1} of {ranges.length}
      </span>
    </section>
  );
}
