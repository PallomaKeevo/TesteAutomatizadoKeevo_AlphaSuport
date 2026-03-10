function gerarCNPJViaAPI4devs() {
  return cy.request({
    method: 'POST',
    url: 'https://www.4devs.com.br/ferramentas_online.php',
    form: true,
    body: {
      acao: 'gerar_cnpj',
      pontuacao: 'true'
    }
  }).then(response => {
        let data;
    try {
      data = JSON.parse(response.body);
    } catch (e) {
      data = response.body;
    }
    return data.cnpj || data; 
  });
}

  export { gerarCNPJViaAPI4devs };