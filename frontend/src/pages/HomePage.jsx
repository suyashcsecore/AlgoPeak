import SparklesIntro from '../sections/intro/SparklesIntro.jsx';
import ParallaxHero from '../sections/parallax/ParallaxHero.jsx';
import LampAbout from '../sections/lamp/LampAbout.jsx';
import PracticeMarquee from '../sections/practice/PracticeMarquee.jsx';
import KoiPond from '../sections/pond/KoiPond.original.js';

export default function HomePage() {
  return (
    <main>
      <SparklesIntro />
      <ParallaxHero />
      <LampAbout />
      <PracticeMarquee />
      <div className="pond-wrap">
        <div className="pond-panel wrap">
          <KoiPond
            className="practice-pond"
            label="Koi pond. Tap or press Enter to make ripples."
            tint="#080b10"
            light="#d8f4df"
            pad="#569377"
            speed={0.7}
            maxDpr={1.25}
            radius={22}
          />
        </div>
      </div>
    </main>
  );
}
