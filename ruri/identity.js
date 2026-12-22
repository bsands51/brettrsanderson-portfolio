// The signature and portrait layers live in initial HTML. Pointer light follows
// the card surface only. CTA animation begins when the signature enters view.
const motion = matchMedia('(prefers-reduced-motion: reduce)');
document.querySelectorAll('#approach .approach-card, .consulting-service').forEach(card => {
  card.addEventListener('pointermove', event => {
    if (motion.matches || event.pointerType === 'touch') return;
    const rect = card.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    card.style.setProperty('--card-light-x', 100 * (event.clientX-rect.left)/rect.width + '%');
    card.style.setProperty('--card-light-y', 100 * (event.clientY-rect.top)/rect.height + '%');
  }, {passive:true});
  card.addEventListener('pointerleave', () => {
    card.style.removeProperty('--card-light-x');
    card.style.removeProperty('--card-light-y');
  });
});
const signature = document.querySelector('.cta-signature');
if (signature && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => entry.target.classList.toggle('ruri-in-view',entry.isIntersecting));
  }, {threshold:.15});
  document.documentElement.classList.add('ruri-cadence-ready');
  observer.observe(signature);
}
