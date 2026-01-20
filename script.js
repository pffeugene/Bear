window.onload = () => {
  const el = document.getElementById('note');
  const status = document.getElementById('thought');
  const saved = localStorage.getItem('mossNote');
  let timeout;

  if (saved) el.value = saved;

  const showSaved = () => {
    status.textContent = 'Сохранено';
    status.classList.add('visible');
    clearTimeout(timeout);
    timeout = setTimeout(() => {
      status.classList.remove('visible');
    }, 2000);
  };

  el.addEventListener('input', () => {
    localStorage.setItem('mossNote', el.value);
    showSaved();
  });
};
