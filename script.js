window.onload = () => {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('serviceWorker.js')
      .then(() => console.log('✅ Service Worker зарегистрирован'))
      .catch(err => console.error('SW ошибка:', err));
  }

  const el = document.getElementById('note');
  const saved = localStorage.getItem('mossNote');
  const thought = document.getElementById('thought');

  if (saved) el.value = saved;

  el.addEventListener('input', () => {
    localStorage.setItem('mossNote', el.value);
    thought.textContent = 'Сохранено';
  });
};
