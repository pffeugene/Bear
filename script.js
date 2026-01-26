window.onload = () => {
  const el = document.getElementById('note');
  const thought = document.getElementById('thought');
  const saved = localStorage.getItem('mossNote');

  if (saved) el.value = saved;

  let timer;

  el.addEventListener('input', () => {
    localStorage.setItem('mossNote', el.value);

    // Feedback
    thought.textContent = 'Сохранено';
    thought.classList.add('visible');

    clearTimeout(timer);
    timer = setTimeout(() => {
      thought.classList.remove('visible');
    }, 2000);
  });
};
