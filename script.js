window.onload = () => {
  const el = document.getElementById('note');
  const thought = document.getElementById('thought');
  const saved = localStorage.getItem('mossNote');
  let timeout;

  if (saved) el.value = saved;

  // Clear text content after fade out to ensure screen readers re-announce next time
  thought.addEventListener('transitionend', () => {
    if (getComputedStyle(thought).opacity === '0') {
      thought.textContent = '';
    }
  });

  el.addEventListener('input', () => {
    localStorage.setItem('mossNote', el.value);

    thought.textContent = 'Сохранено';
    thought.classList.add('visible');

    clearTimeout(timeout);
    timeout = setTimeout(() => {
      thought.classList.remove('visible');
    }, 2000);
  });
};
