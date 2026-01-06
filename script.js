window.onload = () => {
  // Service Worker Registration
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('serviceWorker.js')
      .then(() => console.log('✅ Service Worker зарегистрирован'))
      .catch(err => console.error('SW ошибка:', err));
  }

  const el = document.getElementById('note');
  const status = document.getElementById('thought');
  const saved = localStorage.getItem('mossNote');

  if (saved) el.value = saved;

  let timeout;
  el.addEventListener('input', () => {
    localStorage.setItem('mossNote', el.value);

    // Show "Saved" status
    status.textContent = 'Сохранено';
    status.style.opacity = '1';

    clearTimeout(timeout);
    timeout = setTimeout(() => {
      status.style.opacity = '0';
      // Clear text after fade for screen reader re-announcement
      setTimeout(() => { status.textContent = ''; }, 500);
    }, 2000);
  });
};