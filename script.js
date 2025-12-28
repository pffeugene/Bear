window.onload = () => {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('serviceWorker.js')
      .then(() => console.log('✅ Service Worker зарегистрирован'))
      .catch(err => console.error('SW ошибка:', err));
  }

  const el = document.getElementById('note');
  const status = document.getElementById('thought');
  const saved = localStorage.getItem('mossNote');

  if (saved) el.value = saved;

  el.addEventListener('input', () => {
    localStorage.setItem('mossNote', el.value);
    status.textContent = 'Сохранено';
  });
};