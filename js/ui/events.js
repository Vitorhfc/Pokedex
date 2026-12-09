const Events = (() => {
  const ACTIONS = '[data-n], [data-i], [data-tog], [data-fam], [data-all], [data-g], [data-v], [data-close], [data-retry], [data-open-settings]';

  function onClick(event) {
    const element = event.target.closest(ACTIONS);
    if (!element) return;

    const data = element.dataset;
    if ('close' in data) Elements.dialog.close();
    else if (data.n) Capture.toggle(Number(data.n));
    else if (data.i) DetailDialog.open(Number(data.i));
    else if (data.tog) Capture.toggle(Number(data.tog));
    else if (data.fam) Capture.toggleFamily(Number(data.fam));
    else if (data.all !== undefined) Capture.set(data.all.split(',').map(Number), data.mode === 'on');
    else if (data.g) Filters.set('group', data.g);
    else if (data.v) Filters.set('status', data.v);
    else if ('retry' in data) App.load();
    else if ('openSettings' in data) SettingsDialog.open();
    else if ('settings' in data) SettingsDialog.open();
  }

  function onSpriteError(event) {
    const image = event.target;
    if (image.tagName !== 'IMG' || !image.closest('.sprite')) return;

    const sprite = image.parentElement;
    image.remove();
    sprite.classList.add('sprite--empty');
  }

  function bind() {
    document.addEventListener('click', onClick);
    document.addEventListener('error', onSpriteError, true);

    Elements.search.addEventListener('input', (event) => Filters.set('search', event.target.value));
    Elements.modeToggle.addEventListener('click', () => {
      Filters.set('grouping', Filters.get().grouping === 'number' ? 'method' : 'number');
    });
    Elements.dialog.addEventListener('click', (event) => {
      if (event.target === Elements.dialog) Elements.dialog.close();
    });
    Elements.dialog.addEventListener('close', DetailDialog.onClose);
  }

  return { bind };
})();
