window.onload = () => {
  const el = document.getElementById('note');
  const saved = localStorage.getItem('mossNote');
  if (saved) el.value = saved;
  el.addEventListener('input', () => {
    localStorage.setItem('mossNote', el.value);
  });
};

// Register Service Worker
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('serviceWorker.js')
    .then(() => console.log('✅ Service Worker зарегистрирован'))
    .catch(err => console.error('SW ошибка:', err));
}
