window.onload = () => {
  const el = document.getElementById('note');
  const status = document.getElementById('thought');
  const saved = localStorage.getItem('mossNote');
  let timeout;

  if (saved) el.value = saved;

  el.addEventListener('input', () => {
    localStorage.setItem('mossNote', el.value);

    // Update status
    status.innerText = 'Сохранено';
    status.classList.add('visible');

    // Clear previous timeout
    clearTimeout(timeout);

    // Hide after 2 seconds
    timeout = setTimeout(() => {
      status.classList.remove('visible');
    }, 2000);
  });
};