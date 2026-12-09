const Toast = (() => {
  let handle;

  function show(message) {
    Elements.toast.textContent = message;
    Elements.toast.hidden = false;
    clearTimeout(handle);
    handle = setTimeout(() => { Elements.toast.hidden = true; }, CONFIG.TOAST_MS);
  }

  return { show };
})();
