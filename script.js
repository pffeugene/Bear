window.onload = () => {
  const el = document.getElementById('note');
  const thought = document.getElementById('thought');
  const saved = localStorage.getItem('mossNote');
  let timeout;

  if (saved) el.value = saved;

  const showSaved = () => {
    thought.textContent = 'Сохранено';
    thought.classList.add('visible');
    clearTimeout(timeout);
    timeout = setTimeout(() => {
      thought.classList.remove('visible');
    }, 2000);
  };

  el.addEventListener('input', () => {
    localStorage.setItem('mossNote', el.value);
    showSaved();
  });
};
