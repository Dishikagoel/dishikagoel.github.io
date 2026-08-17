// DSM hover captions + diagonal-cell navigation
const capLive = document.querySelector('.cap-live');
const defaultCap = capLive.textContent;

document.querySelectorAll('button.cell').forEach((cell) => {
  cell.addEventListener('mouseenter', () => { capLive.textContent = cell.dataset.note; });
  cell.addEventListener('focus', () => { capLive.textContent = cell.dataset.note; });
  cell.addEventListener('mouseleave', () => { capLive.textContent = defaultCap; });
  cell.addEventListener('blur', () => { capLive.textContent = defaultCap; });
  cell.setAttribute('aria-label', cell.dataset.note.replace(/\s+/g, ' '));
  if (cell.dataset.goto) {
    cell.addEventListener('click', () => {
      document.getElementById(cell.dataset.goto).scrollIntoView({ behavior: 'smooth' });
    });
  }
});

// Scroll reveal, skipped for reduced motion
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const entries = document.querySelectorAll('.entry');
  entries.forEach((e) => e.classList.add('reveal'));
  const observer = new IntersectionObserver(
    (hits) => {
      hits.forEach((hit) => {
        if (hit.isIntersecting) {
          hit.target.classList.add('shown');
          observer.unobserve(hit.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  entries.forEach((e) => observer.observe(e));
}
