import GlowButton from './GlowButton.original.js';

const red = ['#ff344f', '#ff796b'];

export default function SiteGlowButton({ onClick, ...props }) {
  function handleClick(event) {
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const button = event.currentTarget;
      button
        .getAnimations()
        .filter((animation) => animation.id === 'button-press')
        .forEach((animation) => animation.cancel());
      const press = button.animate(
        [{ scale: '0.94' }, { scale: '1.035', offset: 0.58 }, { scale: '1' }],
        { duration: 260, easing: 'ease-out' },
      );
      press.id = 'button-press';
    }
    onClick?.(event);
  }

  return <GlowButton colors={red} trigger="hover" {...props} onClick={handleClick} />;
}
