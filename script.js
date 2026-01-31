window.onload = () => {
  const el = document.getElementById('note');
  const thought = document.getElementById('thought');
  const saved = localStorage.getItem('mossNote');
  if (saved) el.value = saved;

  let timeout;
  el.addEventListener('input', () => {
    localStorage.setItem('mossNote', el.value);

    // UX: Save feedback
    thought.textContent = 'Сохранено';
    thought.classList.add('visible');

    clearTimeout(timeout);
    timeout = setTimeout(() => {
      thought.classList.remove('visible');
      setTimeout(() => thought.textContent = '', 300);
    }, 2000);
  });
};