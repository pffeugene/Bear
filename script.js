window.onload = () => {
  const el = document.getElementById('note');
  const thought = document.getElementById('thought');
  const saved = localStorage.getItem('mossNote');
  let timeout;

  if (saved) el.value = saved;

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