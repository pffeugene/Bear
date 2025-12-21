window.onload = () => {
  const el = document.getElementById('note');
  const status = document.getElementById('thought');
  const saved = localStorage.getItem('mossNote');
  let timeout;

  if (saved) el.value = saved;

  el.addEventListener('input', () => {
    localStorage.setItem('mossNote', el.value);

    status.textContent = 'Сохранение...';
    status.style.opacity = '0.7';

    clearTimeout(timeout);
    timeout = setTimeout(() => {
      status.textContent = 'Сохранено';
      status.style.opacity = '1';
      setTimeout(() => {
        status.textContent = '';
      }, 2000);
    }, 500);
  });
};
