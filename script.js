window.onload = () => {
  const el = document.getElementById('note');
  const saved = localStorage.getItem('mossNote');
  if (saved) el.value = saved;
  let timeout;
  const status = document.getElementById('thought');

  el.addEventListener('input', () => {
    localStorage.setItem('mossNote', el.value);

    // UX: Immediate save feedback
    status.textContent = 'Сохранено';
    status.classList.add('visible');

    clearTimeout(timeout);
    timeout = setTimeout(() => {
      status.classList.remove('visible');
      setTimeout(() => {
        status.textContent = '';
      }, 300); // Wait for fade out
    }, 2000);
  });
};