window.onload = () => {
  const el = document.getElementById('note');
  const statusEl = document.getElementById('status');
  const saved = localStorage.getItem('mossNote');
  let saveTimeout;
  let hideTimeout;

  if (saved) el.value = saved;

  el.addEventListener('input', () => {
    // Clear previous timeouts and hide status
    clearTimeout(saveTimeout);
    clearTimeout(hideTimeout);
    statusEl.classList.remove('visible');

    // Save immediately
    localStorage.setItem('mossNote', el.value);

    // Show saved status after delay
    saveTimeout = setTimeout(() => {
      statusEl.textContent = 'Сохранено';
      statusEl.classList.add('visible');

      // Hide after a few seconds
      hideTimeout = setTimeout(() => {
        statusEl.classList.remove('visible');
      }, 2000);
    }, 500);
  });
};
