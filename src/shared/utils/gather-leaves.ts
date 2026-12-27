/** Spustí sjetí listů k sobě, jakmile je skupina s fotkou poprvé vidět. */
const observer = new IntersectionObserver(
  (entries) => {
    for (const { isIntersecting, target } of entries) {
      if (!isIntersecting) continue;
      target.classList.add('is-gathered');
      observer.unobserve(target);
    }
  },
  { threshold: 0.3 },
);

for (const group of document.querySelectorAll('.leaf-group')) observer.observe(group);
