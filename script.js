window.onload = () => {
  const el = document.getElementById('note');
  const statusEl = document.getElementById('status');
  let timeoutId;

  const saved = localStorage.getItem('mossNote');
  if (saved) el.value = saved;

  el.addEventListener('input', () => {
    localStorage.setItem('mossNote', el.value);

    // Show "Saving..." state (or just active state)
    statusEl.textContent = 'Сохранение...';
    statusEl.classList.add('visible');

    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => {
      statusEl.textContent = 'Сохранено';

      // Hide after a delay
      setTimeout(() => {
        // Only hide if text is still "Saved" (avoids race condition with new typing)
        if (statusEl.textContent === 'Сохранено') {
          statusEl.classList.remove('visible');
        }
      }, 2000);
    }, 500);
  });
};
