window.onload = () => {
  const el = document.getElementById('note');
  const saved = localStorage.getItem('mossNote');
  if (saved) el.value = saved;
  let timeout;
  el.addEventListener('input', () => {
    localStorage.setItem('mossNote', el.value);
    const thought = document.getElementById('thought');
    thought.textContent = 'Сохранено';
    thought.style.opacity = '1';

    clearTimeout(timeout);
    timeout = setTimeout(() => {
      thought.style.opacity = '0';
    }, 2000);
  });
};