import { useEffect, useState } from 'react';
import { LiquidNavbar as OriginalNavbar, liquidIcons } from './LiquidNavbar.original.js';
import './LiquidNavbar.css';

const items = [
  { label: 'AlgoPeak', href: '/#overview', icon: liquidIcons.home, fx: 'glow' },
  { label: 'Practice', href: '/#practice-overview', icon: liquidIcons.globe, fx: 'spin' },
  { label: 'Problems', href: '/problems', icon: liquidIcons.plane, fx: 'plane' },
];

export default function LiquidNavbar({ problemsPage, route }) {
  const [scrollSelection, setScrollSelection] = useState(null);
  const homeActive =
    scrollSelection?.route === route
      ? scrollSelection.index
      : Number(route.hash === '#practice-overview');

  useEffect(() => {
    if (problemsPage) return;
    const overview = document.getElementById('practice-overview');
    let frame = 0;

    function syncActive() {
      frame = 0;
      const marker = window.innerHeight * 0.4;
      const index = Number(overview.getBoundingClientRect().top <= marker);
      setScrollSelection((previous) =>
        previous?.route === route && previous.index === index ? previous : { route, index },
      );
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(syncActive);
    }

    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [problemsPage, route]);

  return (
    <header className="liquid-header">
      <OriginalNavbar
        className="liquid-nav"
        tone="dark"
        items={items}
        active={problemsPage ? 2 : homeActive}
        sound={false}
      />
    </header>
  );
}
