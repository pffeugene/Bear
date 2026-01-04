window.onload = () => {
  const el = document.getElementById('note');
  const saved = localStorage.getItem('mossNote');
  if (saved) el.value = saved;
  const status = document.getElementById('thought');
  let timeout;

  el.addEventListener('input', () => {
    localStorage.setItem('mossNote', el.value);

    // Show saved status
    status.textContent = 'Сохранено';
    status.style.opacity = '1';

    clearTimeout(timeout);
    timeout = setTimeout(() => {
      status.style.opacity = '0';
      // Clear text after fade out to allow screen readers to re-announce it next time
      setTimeout(() => {
        status.textContent = '';
      }, 300); // Wait for transition
    }, 2000);
  });
};