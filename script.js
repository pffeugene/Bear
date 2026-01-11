window.onload = () => {
  const el = document.getElementById('note');
  const status = document.getElementById('thought');
  let timeout;

  const saved = localStorage.getItem('mossNote');
  if (saved) el.value = saved;

  // Clear text after fade out to keep DOM clean for screen readers
  status.addEventListener('transitionend', () => {
    if (status.classList.contains('fade-out')) {
      status.textContent = '';
    }
  });

  el.addEventListener('input', () => {
    localStorage.setItem('mossNote', el.value);

    // Immediate feedback
    status.textContent = 'Сохранено';
    status.classList.remove('fade-out');

    // Reset fade out timer
    clearTimeout(timeout);
    timeout = setTimeout(() => {
      status.classList.add('fade-out');
    }, 2000);
  });
};
