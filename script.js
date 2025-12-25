window.onload = () => {
  const el = document.getElementById('note');
  const status = document.getElementById('thought');
  const saved = localStorage.getItem('mossNote');

  if (saved) el.value = saved;

  let timeout;
  el.addEventListener('input', () => {
    localStorage.setItem('mossNote', el.value);

    // UX: Show saving status
    status.textContent = 'Сохранено ✨';
    status.style.opacity = '1';

    clearTimeout(timeout);
    timeout = setTimeout(() => {
      status.style.opacity = '0';
    }, 2000);
  });
};
