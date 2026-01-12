window.onload = () => {
  const el = document.getElementById('note');
  const saved = localStorage.getItem('mossNote');
  if (saved) el.value = saved;

  const status = document.getElementById('thought');
  let timeout;

  el.addEventListener('input', () => {
    localStorage.setItem('mossNote', el.value);

    // Feedback logic
    status.textContent = 'Сохранено';
    status.style.opacity = '1';

    clearTimeout(timeout);
    timeout = setTimeout(() => {
      status.style.opacity = '0';
    }, 2000);
  });

  status.addEventListener('transitionend', () => {
    if (status.style.opacity === '0') {
      status.textContent = '';
    }
  });
};