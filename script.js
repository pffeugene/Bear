window.onload = () => {
  const el = document.getElementById('note');
  const saved = localStorage.getItem('mossNote');
  if (saved) el.value = saved;

  let timeout;
  let fadeTimeout;
  const status = document.getElementById('status');

  el.addEventListener('input', () => {
    localStorage.setItem('mossNote', el.value);

    // Visual feedback
    status.textContent = 'Сохранение...';
    status.style.opacity = '1';

    clearTimeout(timeout);
    clearTimeout(fadeTimeout);

    timeout = setTimeout(() => {
      status.textContent = 'Сохранено';

      // Fade out after 2 seconds
      fadeTimeout = setTimeout(() => {
        status.style.opacity = '0';
      }, 2000);
    }, 500);
  });
};