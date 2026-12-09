const DetailDialog = (() => {
  let current = null;

  function draw() {
    const pokemon = Store.byNumber(current);
    const root = Evolution.rootOf(pokemon, Store.byNumber);

    Elements.dialogBody.innerHTML = DetailView.render(pokemon, {
      steps: Evolution.steps(root, Store.byNumber),
      familyDone: pokemon.familia.every((numero) => Store.byNumber(numero).capturado),
    });
  }

  function open(numero) {
    current = numero;
    draw();
    if (!Elements.dialog.open) Elements.dialog.showModal();
  }

  function refresh() {
    if (current !== null && Elements.dialog.open) draw();
  }

  function onClose() {
    current = null;
  }

  return { open, refresh, onClose };
})();
