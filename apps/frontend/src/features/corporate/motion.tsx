'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { isCorporatePath } from './content';
import s from './corporate.module.css';
import e from './editorial.module.css';

const targets = [
  s.sectionHead,
  s.serviceRow,
  s.familyCard,
  s.machineCard,
  s.industryCard,
  s.detailImage,
  e.planningPhoto,
  e.planningStep,
  e.partsPhoto,
]
  .map((name) => '.' + name)
  .concat([
    '.' + s.twoColumn + ' h2',
    '.' + s.infoGrid + ' > article',
    '.' + s.contactGrid + ' > article',
    '.' + s.journey + ' > div',
  ])
  .join(', ');

export function CorporateMotion() {
  const path = usePathname();
  useEffect(() => {
    const main = document.getElementById('main');
    if (!main || !isCorporatePath(path)) return;
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    const animations = new Set<Animation>();
    const revealed = new WeakSet<Element>();
    const cards = [s.familyCard, s.machineCard, s.industryCard, e.planningStep];
    const photos = [s.detailImage, e.planningPhoto, e.partsPhoto];

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target;
          observer.unobserve(el);
          revealed.add(el);
          if (preference.matches || el.contains(document.activeElement)) continue;
          const photo = photos.some((name) => el.classList.contains(name));
          const card = cards.some((name) => el.classList.contains(name));
          const siblingIndex =
            card && el.parentElement ? Array.from(el.parentElement.children).indexOf(el) : 0;
          const animation = el.animate(
            photo
              ? [{ clipPath: 'inset(0 3% 2% 0 round 12px)' }, { clipPath: 'inset(0 round 0px)' }]
              : [
                  { opacity: 0.65, transform: 'translateY(12px)' },
                  { opacity: 1, transform: 'none' },
                ],
            {
              duration: photo ? 640 : 440,
              delay: (siblingIndex % 3) * 45,
              easing: 'cubic-bezier(.19,.78,.25,1)',
              fill: 'backwards',
            },
          );
          animations.add(animation);
          animation.onfinish = () => animations.delete(animation);
        }
      },
      { rootMargin: '0px 0px -12px' },
    );

    function observe(el: Element) {
      if (revealed.has(el)) return;

      observer.observe(el);
    }
    // Route content can arrive after the shell when Next.js streams a page.
    const inserted = new MutationObserver((records) => {
      for (const record of records)
        for (const node of record.addedNodes) {
          if (!(node instanceof Element)) continue;
          if (node.matches(targets)) observe(node);
          node.querySelectorAll(targets).forEach(observe);
        }
    });
    function update() {
      observer.disconnect();
      inserted.disconnect();
      animations.forEach((animation) => animation.cancel());
      animations.clear();
      if (preference.matches || !main) return;
      main.querySelectorAll(targets).forEach(observe);
      inserted.observe(main, { childList: true, subtree: true });
    }
    update();
    preference.addEventListener('change', update);
    return () => {
      observer.disconnect();
      inserted.disconnect();
      animations.forEach((animation) => animation.cancel());
      preference.removeEventListener('change', update);
    };
  }, [path]);
  return null;
}
