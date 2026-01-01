window.onload = () => {
  // Service Worker Registration
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('serviceWorker.js')
      .then(() => console.log('✅ Service Worker зарегистрирован'))
      .catch(err => console.error('SW ошибка:', err));
  }

  const el = document.getElementById('note');
  const thought = document.getElementById('thought');
  const saved = localStorage.getItem('mossNote');
  let timeout;

  if (saved) el.value = saved;

  el.addEventListener('input', () => {
    localStorage.setItem('mossNote', el.value);

    // UX Feedback: Show "Saved"
    thought.textContent = 'Сохранено';
    thought.style.opacity = '1';

    clearTimeout(timeout);
    timeout = setTimeout(() => {
      thought.style.opacity = '0';
    }, 2000);
  });
};
