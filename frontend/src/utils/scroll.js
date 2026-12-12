export const scrollToSection = (e, targetId) => {
  e.preventDefault();
  const element = document.querySelector(targetId);
  if (!element) return;

  // The first section scrolls to the very top; the rest stop 20px above
  const top =
    targetId === "#cypher"
      ? 0
      : element.getBoundingClientRect().top + window.scrollY - 20;
  window.scrollTo({ top });
};
