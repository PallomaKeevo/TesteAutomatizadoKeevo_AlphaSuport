function GerarNomePessoa({
  comAcento = true,
  sobrenomeDuplo = true,
  prefixo = '',
} = {}) {
  const nomes = [
    'Ana', 'Bruno', 'Carla', 'Diego', 'Eduarda', 'Felipe', 'Gabriela', 'Henrique',
    'Isabela', 'João', 'Larissa', 'Marcos', 'Natália', 'Otávio', 'Patrícia',
    'Rafael', 'Sofia', 'Thiago', 'Vanessa', 'Yasmin',
    // com acento
    'Érica', 'Márcio', 'Júlia', 'André', 'Luísa', 'Cecília'
  ];

  const sobrenomes = [
    'Silva', 'Souza', 'Oliveira', 'Santos', 'Lima', 'Pereira', 'Costa', 'Ferreira',
    'Rodrigues', 'Almeida', 'Gomes', 'Ribeiro', 'Carvalho', 'Araújo', 'Martins',
    'Rocha', 'Barbosa', 'Dias', 'Teixeira', 'Mendes'
  ];

  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

  let nome = pick(nomes);
  let sobrenome1 = pick(sobrenomes);
  let sobrenome2 = pick(sobrenomes);

  // evita repetir sobrenome
  while (sobrenomeDuplo && sobrenome2 === sobrenome1) {
    sobrenome2 = pick(sobrenomes);
  }

  let completo = sobrenomeDuplo
    ? `${nome} ${sobrenome1} ${sobrenome2}`
    : `${nome} ${sobrenome1}`;

  if (!comAcento) {
    completo = completo.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }

  if (prefixo) completo = `${prefixo} ${completo}`.trim();

  return completo;
}

module.exports = { GerarNomePessoa };