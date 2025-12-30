window.onload = () => {
  const el = document.getElementById('note');
  const thought = document.getElementById('thought');
  const saved = localStorage.getItem('mossNote');

  // SW Registration
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('serviceWorker.js')
      .then(() => console.log('✅ Service Worker зарегистрирован'))
      .catch(err => console.error('SW ошибка:', err));
  }

  if (saved) {
    el.value = saved;
  }

  el.addEventListener('input', () => {
    localStorage.setItem('mossNote', el.value);
    thought.textContent = 'Сохранено';
  });
};