window.onload = () => {
  const el = document.getElementById('note');
  const thought = document.getElementById('thought');
  const saved = localStorage.getItem('mossNote');
  let timeout;

  if (saved) el.value = saved;

  el.addEventListener('input', () => {
    localStorage.setItem('mossNote', el.value);

    thought.textContent = 'Сохранено';
    thought.classList.add('visible');

    clearTimeout(timeout);
    timeout = setTimeout(() => {
      thought.classList.remove('visible');
      setTimeout(() => {
        if (!thought.classList.contains('visible')) {
          thought.textContent = '';
        }
      }, 300);
    }, 2000);
  });
};