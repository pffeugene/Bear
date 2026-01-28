window.onload = () => {
  const el = document.getElementById('note');
  const thought = document.getElementById('thought');
  let timeout;

  const saved = localStorage.getItem('mossNote');
  if (saved) el.value = saved;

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