window.onload = () => {
  const el = document.getElementById('note');
  const status = document.getElementById('thought');
  const saved = localStorage.getItem('mossNote');

  if (saved) el.value = saved;

  let timeout;

  el.addEventListener('input', () => {
    // Save immediately
    localStorage.setItem('mossNote', el.value);

    // Feedback
    status.textContent = 'Сохранение...';

    clearTimeout(timeout);
    timeout = setTimeout(() => {
      status.textContent = 'Сохранено';
    }, 1000);
  });
};
