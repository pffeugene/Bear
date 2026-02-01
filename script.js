window.onload = () => {
  const el = document.getElementById('note');
  const thought = document.getElementById('thought');
  const saved = localStorage.getItem('mossNote');
  let timeoutId;

  if (saved) el.value = saved;

  el.addEventListener('input', () => {
    localStorage.setItem('mossNote', el.value);

    thought.textContent = 'Сохранено';
    thought.classList.add('visible');

    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => {
      thought.classList.remove('visible');
      setTimeout(() => {
        thought.textContent = '';
      }, 300);
    }, 2000);
  });
};
