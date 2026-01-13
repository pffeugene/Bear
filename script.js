window.onload = () => {
  const el = document.getElementById('note');
  const status = document.getElementById('thought');
  const saved = localStorage.getItem('mossNote');
  let timeout;

  if (saved) el.value = saved;

  el.addEventListener('input', () => {
    localStorage.setItem('mossNote', el.value);

    // Feedback logic
    status.innerText = 'Сохранено';
    status.classList.add('visible');

    clearTimeout(timeout);
    timeout = setTimeout(() => {
      status.classList.remove('visible');
      // Optional: Clear text after fade to keep DOM clean,
      // but waiting for transition is safer.
      // For now, just fading out is enough visual feedback.
    }, 2000);
  });
};