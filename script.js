window.onload = () => {
  const el = document.getElementById('note');
  const saved = localStorage.getItem('mossNote');
  if (saved) el.value = saved;

  const thought = document.getElementById('thought');
  let timeout;

  // Clear text when transition ends and we are hidden
  thought.addEventListener('transitionend', () => {
    if (thought.style.opacity === '0') {
      thought.textContent = '';
    }
  });

  el.addEventListener('input', () => {
    localStorage.setItem('mossNote', el.value);

    thought.textContent = 'Сохранено';
    thought.style.opacity = '1';

    clearTimeout(timeout);
    timeout = setTimeout(() => {
      thought.style.opacity = '0';
    }, 2000);
  });
};