import { useEffect, useState } from 'react';
import { LiquidNavbar as OriginalNavbar, liquidIcons } from './LiquidNavbar.original.js';
import './LiquidNavbar.css';

const items = [
  { label: 'Pattern Practice', href: '/#overview', icon: liquidIcons.home, fx: 'glow' },
  { label: 'Practice', href: '/#practice-overview', icon: liquidIcons.globe, fx: 'spin' },
  { label: 'Problems', href: '/problems', icon: liquidIcons.plane, fx: 'plane' },
];

export default function LiquidNavbar({ problemsPage }) {
  const [active, setActive] = useState(problemsPage ? 2 : 0);

  useEffect(() => {
    if (problemsPage) return;
    const overview = document.getElementById('practice-overview');
    let frame = 0;

    function syncActive() {
      frame = 0;
      const marker = window.innerHeight * 0.4;
      setActive(overview.getBoundingClientRect().top <= marker ? 1 : 0);
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(syncActive);
    }

    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    syncActive();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [problemsPage]);

  return (
    <header className="liquid-header">
      <OriginalNavbar className="liquid-nav" tone="dark" items={items} active={active} sound={false} />
    </header>
  );
}


