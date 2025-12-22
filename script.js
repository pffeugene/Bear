window.onload = () => {
  const el = document.getElementById('note');
  const thought = document.getElementById('thought');
  const saved = localStorage.getItem('mossNote');
  let timeout;

  if (saved) el.value = saved;

  el.addEventListener('input', () => {
    thought.textContent = 'Сохранение...';
    clearTimeout(timeout);
    localStorage.setItem('mossNote', el.value);

    timeout = setTimeout(() => {
      thought.textContent = 'Сохранено';
    }, 1000);
  });
};
