// seed.js
// Script de uso único: envia posições base para o servidor (POST).
const BASE = 'https://6b08bd566a4ecd58b006a3fd.mockapi.io';

const POSICOES = [
  {
    nome: 'Guarda fechada',
    categoria: 'Guarda',
    descricao:
      'Você fica de costas com as pernas cruzadas ao redor do tronco do adversário. O objetivo é controlar a postura dele, puxando-o para perto, e preparar raspagens e finalizações.',
  },
  {
    nome: 'Montada',
    categoria: 'Montada',
    descricao:
      'Você fica sentado sobre o tronco do adversário, com os joelhos perto das costelas dele. Mantenha o quadril baixo e a base aberta para não ser virado, e controle os braços dele.',
  },
  {
    nome: 'Passagem de guarda por pressão',
    categoria: 'Passagem',
    descricao:
      'Use o peso do corpo sobre os quadris do adversário, mantendo o peito pesado, e avance contornando as pernas dele até chegar ao lado.',
  },
  {
    nome: 'Raspagem de tesoura',
    categoria: 'Raspagem',
    descricao:
      'Da guarda fechada, abra um ângulo com o quadril. Uma perna fica na altura do abdômen dele e a outra atrás da perna dele; empurre com uma e puxe com a outra para virá-lo e ficar por cima.',
  },
  {
    nome: 'Armlock da guarda fechada',
    categoria: 'Finalização',
    descricao:
      'Controle o braço do adversário, gire o quadril para o lado, passe uma perna por cima dele e estenda o quadril mantendo os joelhos juntos.',
  },
  {
    nome: 'Triângulo',
    categoria: 'Finalização',
    descricao:
      'Prenda o pescoço e um braço do adversário entre as suas pernas, fechando um triângulo com os pés travados, e aperte puxando a cabeça dele para baixo.',
  },
  {
    nome: 'Americana',
    categoria: 'Finalização',
    descricao:
      'Do controle por cima, prenda o pulso do adversário no chão e passe o outro braço por baixo do cotovelo dele, segurando o seu próprio pulso. Leve o pulso dele em arco em direção ao quadril dele.',
  },
  {
    nome: 'Kimura',
    categoria: 'Finalização',
    descricao:
      'Prenda o pulso do adversário e passe o outro braço por cima do braço dele, segurando o seu próprio pulso. Gire o braço dele para trás das costas dele.',
  },
  {
    nome: 'Mata-leão',
    categoria: 'Finalização',
    descricao:
      'Pelas costas do adversário, passe um braço ao redor do pescoço dele e feche com o outro braço atrás da cabeça, apertando as laterais do pescoço.',
  },
  {
    nome: 'Queda de perna dupla',
    categoria: 'Queda',
    descricao:
      'Abaixe o nível do corpo, dê um passo à frente entre os pés do adversário, abrace as duas pernas e empurre com o ombro enquanto avança.',
  },
];

async function main() {
  for (const p of POSICOES) {
    const resposta = await fetch(`${BASE}/posicoes`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(p),
    });
    console.log(resposta.ok ? 'OK  ' : `ERRO ${resposta.status}`, p.nome);
  }
}

main();