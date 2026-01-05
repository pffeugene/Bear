window.onload = () => {
  // Service Worker Registration
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('serviceWorker.js')
      .then(() => console.log('✅ Service Worker зарегистрирован'))
      .catch(err => console.error('SW ошибка:', err));
  }

  const el = document.getElementById('note');
  const thoughtEl = document.getElementById('thought');
  const saved = localStorage.getItem('mossNote');
  let timeout;

  if (saved) el.value = saved;

  el.addEventListener('input', () => {
    localStorage.setItem('mossNote', el.value);

    // Show "Saved" status
    thoughtEl.textContent = 'Сохранено';
    thoughtEl.style.opacity = '1';

    // Clear previous timeout if user keeps typing
    clearTimeout(timeout);

    // Fade out after 2 seconds
    timeout = setTimeout(() => {
      thoughtEl.style.opacity = '0';
      // Clear text after fade for screen readers
      setTimeout(() => {
        if (thoughtEl.style.opacity === '0') {
           thoughtEl.textContent = '';
        }
      }, 500); // Matches CSS transition duration
    }, 2000);
  });
};