import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import WordmarkFooter from './WordmarkFooter.original.jsx';
import footerStyles from './WordmarkFooter.original.css?inline';

const brand = {
  name: 'AlgoPeak',
  mark: (
    <span aria-hidden="true" style={{ fontSize: '1.4rem', fontWeight: 800 }}>
      ⌁
    </span>
  ),
  blurb:
    'Practice data structures and algorithms and get better at recognizing when to use each pattern.',
};

const columns = [
  {
    title: 'Site',
    links: [
      { label: 'Overview', href: '/#overview' },
      { label: 'About AlgoPeak', href: '/#about' },
    ],
  },
  {
    title: 'Learn',
    links: [
      { label: 'Practice', href: '/#practice-overview' },
      { label: 'Practice method', href: '/#about' },
    ],
  },
  {
    title: 'Problems',
    links: [{ label: 'Problems', href: '/problems' }],
  },
];

const offices = [
  { city: 'Mumbai', timeZone: 'Asia/Kolkata' },
  { city: 'London', timeZone: 'Europe/London' },
  { city: 'New York', timeZone: 'America/New_York' },
];

export default function SiteFooter() {
  const host = useRef(null);
  const [root, setRoot] = useState(null);

  useEffect(() => {
    const element = host.current;
    setRoot(element.shadowRoot ?? element.attachShadow({ mode: 'open' }));
  }, []);

  return (
    <div ref={host}>
      {root &&
        createPortal(
          <>
            <style>{footerStyles}</style>
            <style>{`
            :host { display: block; background: #000; }
            .footer-theme {
              --background: #000;
              --foreground: #e9f1fb;
              --muted-foreground: #aab9cd;
              --border: #233148;
              --ring: #67e8f9;
              --color-background: var(--background);
              --color-foreground: var(--foreground);
              --color-muted-foreground: var(--muted-foreground);
              --color-border: var(--border);
              --color-ring: var(--ring);
              --chart-2: #21d49a;
              --color-chart-2: var(--chart-2);
            }
            [data-slot="wordmark-reveal-footer"] {
              background: var(--background);
              color: var(--foreground);
            }
            [data-wordmark] { --wm: #e5e5e5; --glint: #fff; padding-top: clamp(48px, 8vw, 110px); }
            [data-legal] { padding-bottom: 24px; }
          `}</style>
            <div className="footer-theme">
              <WordmarkFooter
                wordmark="ALGOPEAK"
                brand={brand}
                columns={columns}
                offices={offices}
                status={{ label: 'Practice demo', tone: 'ok' }}
                reveal="inView"
              />
            </div>
          </>,
          root,
        )}
    </div>
  );
}
