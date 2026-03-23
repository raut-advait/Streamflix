const TOAST_ID = 'streamflix-playback-toast';

const removeToast = () => {
  const existingToast = document.getElementById(TOAST_ID);
  if (existingToast) {
    existingToast.remove();
  }
};

export const showPlaybackUnavailableMessage = () => {
  removeToast();

  const toast = document.createElement('div');
  toast.id = TOAST_ID;
  toast.className = 'streamflix-toast streamflix-toast-enter';
  toast.setAttribute('role', 'status');
  toast.setAttribute('aria-live', 'polite');
  toast.textContent = "Sorry can't play, we don't wanna get sued ;)";

  document.body.appendChild(toast);

  window.setTimeout(() => {
    toast.classList.remove('streamflix-toast-enter');
    toast.classList.add('streamflix-toast-exit');
    window.setTimeout(removeToast, 220);
  }, 2600);
};
