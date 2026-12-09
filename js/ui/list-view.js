const ListView = (() => {
  // Guarda o botão em foco para devolvê-lo depois de redesenhar a lista (acessibilidade)
  function focusedSelector() {
    const element = document.activeElement;
    if (!element || !Elements.list.contains(element)) return null;

    const attribute = ['data-n', 'data-i', 'data-all'].find((name) => element.hasAttribute(name));
    return attribute ? `[${attribute}="${CSS.escape(element.getAttribute(attribute))}"]` : null;
  }

  function render() {
    const selector = focusedSelector();
    const list = Store.all();
    const sections = Filters.get().grouping === 'number' ? Sections.byNumber(list) : Sections.byMethod(list);

    const html = sections.map((section) => SectionView.render(section, Filters.apply(section.items))).join('');
    Elements.list.innerHTML = html || Messages.empty();

    if (selector) {
      const element = Elements.list.querySelector(selector);
      if (element) element.focus({ preventScroll: true });
    }
  }

  return { render };
})();
