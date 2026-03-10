function gerarCPFViaAPI4devs() {
  return cy
    .request({
      method: 'POST',
      url: 'https://www.4devs.com.br/ferramentas_online.php',
      form: true,
      body: {
        acao: 'gerar_cpf',
        pontuacao: 'false',
      },
    })
    .then((response) => {
      const body = response.body;

      // 4devs pode retornar objeto, string JSON ou string simples.
      if (body && typeof body === 'object' && body.cpf) {
        return String(body.cpf).replace(/\D/g, '');
      }

      if (typeof body === 'string') {
        // tenta JSON
        try {
          const parsed = JSON.parse(body);
          if (parsed && parsed.cpf) return String(parsed.cpf).replace(/\D/g, '');
        } catch (e) {
          // ignore
        }

        // tenta extrair 11 dígitos
        const match = body.match(/\d{11}/);
        if (match) return match[0];
      }

      throw new Error('Não foi possível extrair o CPF do retorno do 4devs.');
    });
}

module.exports = { gerarCPFViaAPI4devs };