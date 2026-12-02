'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { LeadButton, useLeadDialogOpen } from './lead-form';
import { heroStories as stories } from './hero-stories';
import e from './editorial.module.css';
import s from './corporate.module.css';

const dwellMs = 4000;
const holdMs = 300;
const wrap = (index: number) => (index + stories.length) % stories.length;

export function CorporateHero({ title, description }: { title?: string; description?: string }) {
  const [current, setCurrent] = useState(0);
  const [wanted, setWanted] = useState(0);
  const [previous, setPrevious] = useState<number | null>(null);
  const [firstPhotoReady, setFirstPhotoReady] = useState(false);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [tabVisible, setTabVisible] = useState(true);
  const [readingLinks, setReadingLinks] = useState(false);
  const [holding, setHolding] = useState(false);
  const dialogOpen = useLeadDialogOpen();
  const hero = useRef<HTMLElement>(null);
  const press = useRef<{ id: number; x: number; y: number; time: number } | null>(null);
  const remaining = useRef(dwellMs);
  const photos = useRef<(HTMLImageElement | null)[]>([]);
  const story = stories[current];
  const available = visible && tabVisible && !dialogOpen;
  const playing = available && !paused && !readingLinks && !holding;

  function release() {
    press.current = null;
    setHolding(false);
  }

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    function syncMotion() {
      setPaused(motion.matches);
    }
    function syncTab() {
      setTabVisible(!document.hidden);
      if (document.hidden) release();
    }
    syncMotion();
    syncTab();
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    if (hero.current) observer.observe(hero.current);
    motion.addEventListener('change', syncMotion);
    document.addEventListener('visibilitychange', syncTab);
    return () => {
      observer.disconnect();
      motion.removeEventListener('change', syncMotion);
      document.removeEventListener('visibilitychange', syncTab);
    };
  }, []);

  useEffect(() => {
    if (!available) {
      remaining.current = dwellMs;
      return;
    }
    if (!playing || current !== wanted) return;
    const deadline = performance.now() + remaining.current;
    const timer = window.setTimeout(() => {
      if (!press.current) setWanted(wrap(current + 1));
    }, remaining.current);
    return () => {
      window.clearTimeout(timer);
      remaining.current = Math.max(0, deadline - performance.now());
    };
  }, [available, playing, current, wanted]);

  useEffect(() => {
    if (current === wanted || !available || holding || previous !== null) return;
    const photo = photos.current[wanted];
    if (!photo) return;
    let cancelled = false;
    photo
      .decode()
      .then(() => {
        if (cancelled || press.current) return;
        remaining.current = dwellMs;
        if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPrevious(current);
        setCurrent(wanted);
      })
      .catch(() => {
        if (cancelled) return;
        remaining.current = dwellMs;
        setWanted(current);
        setPaused(true);
      });
    return () => {
      cancelled = true;
    };
  }, [available, current, wanted, holding, previous]);

  useEffect(() => {
    if (previous === null) return;
    // Also release the outgoing layer if animations are disabled during a fade.
    const timer = window.setTimeout(() => setPrevious(null), 500);
    return () => window.clearTimeout(timer);
  }, [previous]);

  function browse(direction: number) {
    setWanted((index) => wrap(index + direction));
  }

  return (
    <section
      className={e.cover}
      ref={hero}
      aria-label="Megha laundry solutions"
      aria-roledescription="carousel"
      tabIndex={0}
      aria-describedby="hero-instructions"
      aria-keyshortcuts="ArrowLeft ArrowRight Space"
      data-holding={holding}
      onKeyDown={(event) => {
        if (event.target !== event.currentTarget) return;
        if (!['ArrowLeft', 'ArrowRight', ' '].includes(event.key)) return;
        event.preventDefault();
        if (event.repeat) return;
        if (event.key === ' ') setPaused((value) => !value);
        else browse(event.key === 'ArrowRight' ? 1 : -1);
      }}
      onPointerDown={(event) => {
        if (event.button !== 0 || !event.isPrimary || (event.target as Element).closest('a,button'))
          return;
        press.current = {
          id: event.pointerId,
          x: event.clientX,
          y: event.clientY,
          time: event.timeStamp,
        };
        event.currentTarget.setPointerCapture(event.pointerId);
        setHolding(true);
      }}
      onLostPointerCapture={(event) => {
        if (press.current?.id === event.pointerId) release();
      }}
      onPointerCancel={(event) => {
        if (press.current?.id === event.pointerId) release();
      }}
      onContextMenu={(event) => {
        if (press.current) event.preventDefault();
      }}
      onPointerUp={(event) => {
        const start = press.current;
        if (!start || start.id !== event.pointerId) return;
        release();
        if (event.timeStamp - start.time >= holdMs) return;
        const dx = event.clientX - start.x;
        const dy = event.clientY - start.y;
        if (Math.abs(dx) >= 52 && Math.abs(dx) > 1.5 * Math.abs(dy)) {
          browse(dx < 0 ? 1 : -1);
        } else if (Math.hypot(dx, dy) <= 12) {
          const bounds = event.currentTarget.getBoundingClientRect();
          browse(event.clientX < bounds.left + bounds.width / 2 ? -1 : 1);
        }
      }}
    >
      <div className={e.coverCopy}>
        <p className={e.kicker}>Hyderabad, India &nbsp; / &nbsp; Since 2004</p>
        <h1 className={e.storyStack}>
          {stories.map((item, i) => (
            <span key={item.image} aria-hidden={current !== i} data-active={current === i}>
              {i === 0 && title ? (
                title
              ) : (
                <>
                  {item.title}
                  <br />
                  <em>{item.accent}</em>
                </>
              )}
            </span>
          ))}
        </h1>
        <p className={e.storyStack}>
          {stories.map((item, i) => (
            <span key={item.image} aria-hidden={current !== i} data-active={current === i}>
              {i === 0 && description ? description : item.body}
            </span>
          ))}
        </p>
        <div
          className={`${s.actions} ${e.heroActions}`}
          onFocus={() => setReadingLinks(true)}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setReadingLinks(false);
          }}
        >
          <Link href={story.href} className={s.button}>
            {story.action}
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
          <LeadButton
            secondary
            context={{
              type: 'CONSULTATION',
              interest: 'New laundry project',
              sourceCta: 'Plan my laundry',
            }}
          >
            Plan my laundry
          </LeadButton>
        </div>
        <span id="hero-instructions" className={e.announcement}>
          Use the arrow keys to change slides. Press Space to pause or resume.
        </span>
        <span className={e.announcement} aria-live={paused ? 'polite' : 'off'}>
          {story.title} {story.accent} Slide {current + 1} of {stories.length}.
        </span>
      </div>
      <figure className={e.coverPhoto} data-started={previous !== null}>
        {stories.map((item, i) => {
          if (
            i !== current &&
            i !== wanted &&
            i !== previous &&
            !(visible && firstPhotoReady && (i === wrap(current + 1) || i === wrap(current - 1)))
          )
            return null;
          return (
            <Image
              key={item.image}
              ref={(node) => {
                photos.current[i] = node;
              }}
              src={item.image}
              style={{ '--phone-focus': item.phoneFocus } as CSSProperties}
              alt={i === current ? item.alt : ''}
              fill
              priority={i === 0 && current === 0}
              onLoad={i === 0 ? () => setFirstPhotoReady(true) : undefined}
              loading={i === 0 && current === 0 ? undefined : 'eager'}
              sizes="(max-width:600px) 100vw, 50vw"
              data-active={i === current}
              data-previous={i === previous}
            />
          );
        })}
      </figure>
    </section>
  );
}
