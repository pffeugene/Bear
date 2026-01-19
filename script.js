window.onload = () => {
  const el = document.getElementById('note');
  const saved = localStorage.getItem('mossNote');
  const thought = document.getElementById('thought');
  let timeout;

  if (saved) el.value = saved;

  el.addEventListener('input', () => {
    localStorage.setItem('mossNote', el.value);

    // Feedback
    if (thought.textContent !== 'Сохранено') {
      thought.textContent = 'Сохранено';
    }
    thought.classList.add('visible');

    clearTimeout(timeout);
    timeout = setTimeout(() => {
      thought.classList.remove('visible');
    }, 2000);
  });
};