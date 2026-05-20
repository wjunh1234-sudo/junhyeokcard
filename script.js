/**
 * Digital Business Card – Interaction Script
 * Adds subtle entrance stagger + touch ripple feedback
 */

document.addEventListener('DOMContentLoaded', () => {
  // Ripple effect on contact cards for tactile feedback
  const contactCards = document.querySelectorAll('.contact-card');

  contactCards.forEach((card) => {
    card.addEventListener('pointerdown', (e) => {
      const ripple = document.createElement('span');
      const rect = card.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height) * 1.4;
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;

      Object.assign(ripple.style, {
        position: 'absolute',
        width: `${size}px`,
        height: `${size}px`,
        left: `${x}px`,
        top: `${y}px`,
        borderRadius: '50%',
        background: 'rgba(255, 255, 255, 0.06)',
        transform: 'scale(0)',
        animation: 'rippleExpand 0.5s ease-out forwards',
        pointerEvents: 'none',
      });

      card.style.position = 'relative';
      card.style.overflow = 'hidden';
      card.appendChild(ripple);

      ripple.addEventListener('animationend', () => ripple.remove());
    });
  });

  // Inject ripple keyframe if not present
  if (!document.querySelector('#ripple-style')) {
    const style = document.createElement('style');
    style.id = 'ripple-style';
    style.textContent = `
      @keyframes rippleExpand {
        to {
          transform: scale(1);
          opacity: 0;
        }
      }
    `;
    document.head.appendChild(style);
  }
});
