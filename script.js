document.addEventListener('DOMContentLoaded', () => {
  // Accordion buttons (for steps or duas)
  const buttons = document.querySelectorAll('.accordion-btn');
  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      const content = btn.nextElementSibling;

      if (content.style.maxHeight) {
        content.style.maxHeight = null;
      } else {
        document.querySelectorAll('.accordion-content').forEach(c => c.style.maxHeight = null);
        content.style.maxHeight = content.scrollHeight + "px";
      }
    });
  });

  // Q&A cards (for qa.html)
  const qaCards = document.querySelectorAll('.qa-card');
  qaCards.forEach(card => {
    card.addEventListener('click', () => {
      card.classList.toggle('active');
    });
  });
});
