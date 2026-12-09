const Feedback = (() => {
  function show(html, kind = 'error') {
    Elements.feedback.className = kind === 'info' ? 'feedback feedback--info' : 'feedback';
    Elements.feedback.innerHTML = html;
    Elements.feedback.hidden = false;
  }

  function hide() {
    Elements.feedback.hidden = true;
    Elements.feedback.innerHTML = '';
  }

  return { show, hide };
})();
