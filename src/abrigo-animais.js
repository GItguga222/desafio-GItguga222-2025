class AbrigoAnimais {
  
  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    // Dados dos animais disponíveis no abrigo
    const dadosAnimais = [
      { nome: 'Rex', especie: 'cão', brinquedos: ['RATO', 'BOLA'] },
      { nome: 'Mimi', especie: 'gato', brinquedos: ['BOLA', 'LASER'] },
      { nome: 'Fofo', especie: 'gato', brinquedos: ['BOLA', 'RATO', 'LASER'] },
      { nome: 'Zero', especie: 'gato', brinquedos: ['RATO', 'BOLA'] },
      { nome: 'Bola', especie: 'cão', brinquedos: ['CAIXA', 'NOVELO'] },
      { nome: 'Bebe', especie: 'cão', brinquedos: ['LASER', 'RATO', 'BOLA'] },
      { nome: 'Loco', especie: 'jabuti', brinquedos: ['SKATE', 'RATO'] },
    ];

    // Função para processar strings de entrada em arrays
    const analisarEntrada = (stringEntrada) => {
      if (!stringEntrada) return [];
      return stringEntrada.split(',').map(item => item.trim().toUpperCase());
    };

    // Processamento das entradas
    const brinquedosDaPessoa1 = analisarEntrada(brinquedosPessoa1);
    const brinquedosDaPessoa2 = analisarEntrada(brinquedosPessoa2);
    const ordemDosAnimais = analisarEntrada(ordemAnimais);

    // Conjuntos para validação
    const todosOsBrinquedosValidos = new Set(dadosAnimais.flatMap(animal => animal.brinquedos));
    const todosOsNomesDeAnimaisValidos = new Set(dadosAnimais.map(animal => animal.nome.toUpperCase()));

    // Validação de brinquedos (duplicados e inválidos)
    const validarBrinquedos = (brinquedos) => {
      const itensVistos = new Set();
      for (const item of brinquedos) {
        if (itensVistos.has(item)) return { erro: 'Brinquedo duplicado' };
        itensVistos.add(item);
        if (!todosOsBrinquedosValidos.has(item)) return { erro: 'Brinquedo inválido' };
      }
      return null;
    };

    // Validação de animais (duplicados e inválidos)
    const validarAnimais = (animais) => {
      const itensVistos = new Set();
      for (const item of animais) {
        if (itensVistos.has(item)) return { erro: 'Animal duplicado' };
        itensVistos.add(item);
        if (!todosOsNomesDeAnimaisValidos.has(item)) return { erro: 'Animal inválido' };
      }
      return null;
    };

    // Execução das validações
    let erro = validarBrinquedos(brinquedosDaPessoa1) || validarBrinquedos(brinquedosDaPessoa2) || validarAnimais(ordemDosAnimais);
    if (erro) return erro;

    // Controle de adoções
    const resultadosAdocao = {};
    const animaisAdotadosPorPessoa = { 'pessoa 1': 0, 'pessoa 2': 0 };
    const animaisAdotadosNomesPorPessoa = { 'pessoa 1': [], 'pessoa 2': [] };

    // Função para verificar se uma pessoa pode adotar um animal baseado na espécie
    const podeAdotarPorEspecie = (animal, brinquedosDaPessoa) => {
      if (animal.especie === 'jabuti') {
        // Jabutis: não se importam com ordem, apenas precisam de todos os brinquedos
        return animal.brinquedos.every(b => brinquedosDaPessoa.includes(b));
      } else {
        // Outros animais: precisam dos brinquedos na ordem correta (podem ser intercalados)
        let indiceBrinquedoAnimal = 0;
        for (const brinquedo of brinquedosDaPessoa) {
          if (indiceBrinquedoAnimal < animal.brinquedos.length && brinquedo === animal.brinquedos[indiceBrinquedoAnimal]) {
            indiceBrinquedoAnimal++;
          }
        }
        return indiceBrinquedoAnimal === animal.brinquedos.length;
      }
    };

    // Processamento de cada animal na ordem especificada
    for (const nomeDoAnimal of ordemDosAnimais) {
      const animalAtual = dadosAnimais.find(a => a.nome.toUpperCase() === nomeDoAnimal);

      // Verificação inicial de capacidade de adoção
      let pessoa1Pode = podeAdotarPorEspecie(animalAtual, brinquedosDaPessoa1);
      let pessoa2Pode = podeAdotarPorEspecie(animalAtual, brinquedosDaPessoa2);

      // Regra específica para gatos: não dividem brinquedos
      if (animalAtual.especie === 'gato') {
        if (pessoa1Pode && animaisAdotadosPorPessoa['pessoa 1'] > 0) pessoa1Pode = false;
        if (pessoa2Pode && animaisAdotadosPorPessoa['pessoa 2'] > 0) pessoa2Pode = false;
      }

      let adotante = 'abrigo';

      // Lógica específica para jabutis (precisam de companhia da mesma pessoa)
      if (animalAtual.especie === 'jabuti') {
        // Verifica se cada pessoa tem companhia (outros animais já adotados por ela mesma)
        const companhiaPessoa1 = animaisAdotadosPorPessoa['pessoa 1'] > 0;
        const companhiaPessoa2 = animaisAdotadosPorPessoa['pessoa 2'] > 0;

        // Condições finais para adoção de jabuti
        const pessoa1PodeJabuti = pessoa1Pode && companhiaPessoa1 && animaisAdotadosPorPessoa['pessoa 1'] < 3;
        const pessoa2PodeJabuti = pessoa2Pode && companhiaPessoa2 && animaisAdotadosPorPessoa['pessoa 2'] < 3;

        // Decisão de adoção para jabuti
        if (pessoa1PodeJabuti && pessoa2PodeJabuti) {
          // Regra 4: Se ambos podem adotar, animal vai para o abrigo
          adotante = 'abrigo';
        } else if (pessoa1PodeJabuti) {
          adotante = 'pessoa 1';
        } else if (pessoa2PodeJabuti) {
          adotante = 'pessoa 2';
        }
        // Se nenhum pode adotar (sem companhia da mesma pessoa ou sem brinquedos), fica no abrigo
      } else {
        // Lógica para outros animais (cães e gatos)
        if (pessoa1Pode && !pessoa2Pode && animaisAdotadosPorPessoa['pessoa 1'] < 3) {
          adotante = 'pessoa 1';
        } else if (pessoa2Pode && !pessoa1Pode && animaisAdotadosPorPessoa['pessoa 2'] < 3) {
          adotante = 'pessoa 2';
        } else if (pessoa1Pode && pessoa2Pode) {
          // Regra 4: Se ambas as pessoas podem adotar, animal vai para o abrigo
          adotante = 'abrigo';
        }
      }

      // Registro da adoção e atualização dos contadores
      resultadosAdocao[animalAtual.nome] = adotante;
      if (adotante !== 'abrigo') {
        animaisAdotadosPorPessoa[adotante]++;
        animaisAdotadosNomesPorPessoa[adotante].push(animalAtual.nome);
      }
    }

    // Formatação da lista final em ordem alfabética
    const listaFinal = Object.keys(resultadosAdocao)
      .sort()
      .map(nomeAnimal => `${nomeAnimal} - ${resultadosAdocao[nomeAnimal]}`);

    return { lista: listaFinal };
  }
}

export { AbrigoAnimais as AbrigoAnimais };
