window.onload = () => {
  const el = document.getElementById('note');
  const thought = document.getElementById('thought');
  const saved = localStorage.getItem('mossNote');
  let timeout;

  if (saved) el.value = saved;

  el.addEventListener('input', () => {
    localStorage.setItem('mossNote', el.value);

    // Show saved feedback
    thought.textContent = 'Сохранено';
    thought.classList.add('visible');

    // Hide after 2 seconds
    clearTimeout(timeout);
    timeout = setTimeout(() => {
      thought.classList.remove('visible');
    }, 2000);
  });
};
