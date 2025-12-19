window.onload = () => {
  const el = document.getElementById('note');
  const statusEl = document.getElementById('save-status');
  const saved = localStorage.getItem('mossNote');
  let timeoutId;
  let fadeTimeoutId;

  if (saved) el.value = saved;

  const showStatus = (text) => {
    statusEl.textContent = text;
    statusEl.style.opacity = '1';
  };

  el.addEventListener('input', () => {
    localStorage.setItem('mossNote', el.value);

    clearTimeout(timeoutId);
    clearTimeout(fadeTimeoutId);

    showStatus('Сохранение...');

    timeoutId = setTimeout(() => {
      showStatus('Сохранено');
      fadeTimeoutId = setTimeout(() => {
        statusEl.style.opacity = '0';
      }, 2000);
    }, 1000);
  });
};