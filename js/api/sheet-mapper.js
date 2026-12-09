// A planilha fornece imagem e status de captura; o restante vem de js/data.
const SheetMapper = (() => {
  const toNumber = (value) => parseInt(String(value).replace(/\D/g, ''), 10);
  const toBoolean = (value) => value === true || String(value).toUpperCase() === 'TRUE';

  function normalize(row) {
    return {
      numero: toNumber(row.numero),
      imagem: row.imagem || '',
      capturado: toBoolean(row.capturado),
    };
  }

  return { normalize };
})();
