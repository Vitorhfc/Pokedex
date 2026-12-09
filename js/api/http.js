const Http = (() => {
  async function request(url, options) {
    const response = await fetch(url, options);
    if (!response.ok) throw new Error(`Falha na requisição (${response.status}).`);

    const data = await response.json();
    if (data.error) throw new Error(data.error);

    return data;
  }

  return { request };
})();
