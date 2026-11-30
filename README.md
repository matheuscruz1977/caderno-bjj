# Caderno de Posições (Jiu-Jitsu)

Aplicativo mobile em React Native (Expo) para estudar e fixar posições de
jiu-jitsu com revisão espaçada.

Aluno: Matheus Cruz · Matrícula: 202508817187
Disciplina: Programação para Dispositivos Móveis em Android

## O que o app faz

- Posições: lista (FlatList) das posições do caderno pessoal, com cadastro,
  detalhe e exclusão. Os dados ficam no SQLite do aparelho.

- Revisar: cartões de estudo com revisão espaçada (sistema Leitner). Acertar
  sobe o nível e afasta a próxima revisão. Errar volta o nível a 0.

- Catálogo: posições compartilhadas, vindas de uma API REST, com CRUD
  completo (publicar, editar, excluir) e opção de salvar no caderno pessoal.

- Perfil: nome e faixa, peso e idade do usuário, guardados no AsyncStorage.

- Notas pessoais:*criptografadas com AES antes de ir para o banco.

## Tecnologias

- React Native + Expo, navegação com React Navigation (Stack e Bottom Tabs)
- SQLite (`expo-sqlite`) para dados estruturados
- AsyncStorage para preferências simples
- API REST no MockAPI (GET, POST, PUT, DELETE) usando `fetch`
- Criptografia: `crypto-js` (AES-CBC) + `expo-crypto` + `expo-secure-store`

## Arquitetura (inspirada em MVC)

```
src/
├── models/        formato dos dados (Posicao)
├── views/         telas (o que o usuário vê)
├── controllers/   regras e ligação entre tela e dados
├── database/      acesso ao SQLite (Repository)
├── services/      API REST, AsyncStorage e criptografia
├── components/    peças reutilizáveis (reservada)
└── navigation/    Stack e Tab Navigator
```

Regra principal: a tela nunca fala direto com o banco, a API ou a criptografia.
Ela pede ao Controller, que usa o Repository ou o Service.

## Como rodar

1. Instale o Node.js e o app **Expo Go** no celular.
2. Na pasta do projeto: `npm install`
3. Inicie: `npx expo start`
4. Escaneie o QR code com o Expo Go (celular e computador na mesma rede Wi-Fi).

O Catálogo precisa de internet. As demais abas funcionam offline.

## API REST

Base: `https://6b08bd566a4ecd58b006a3fd.mockapi.io` · recurso `/posicoes`
(campos: `nome`, `categoria`, `descricao`).

| Operação | Verbo HTTP | Uso no app |
|---|---|---|
| Create | POST | Botão "+" no Catálogo |
| Read | GET | Abrir a aba Catálogo |
| Update | PUT | Botão Editar |
| Delete | DELETE | Botão Excluir |

O arquivo `seed.js` foi usado uma única vez para cadastrar as posições iniciais.

## Segurança

As notas pessoais são criptografadas com AES (chave de 256 bits e IV aleatório
por nota). A chave é gerada na primeira execução e guardada no Keychain do
aparelho (`expo-secure-store`), nunca no código. As notas não são enviadas à API.

## Boas práticas aplicadas

- **Performance:** `FlatList` (renderiza só os itens visíveis) com `keyExtractor`;
  `useCallback` e `useFocusEffect` para recarregar dados só quando a tela aparece.
- **Usabilidade:** estados de carregando, erro (com "Tentar de novo") e lista
  vazia; confirmação antes de excluir; validação de campos.
- **Depuração:** logs do Metro no terminal, menu de desenvolvedor do Expo Go e
  mensagens de erro tratadas com `try/catch`.

## Limitações conhecidas

- O servidor do catálogo é um serviço de testes (MockAPI) e é público.
- Se o app for desinstalado, a chave de criptografia se perde e as notas
  antigas deixam de abrir.
- Descrições das posições são gerais e devem ser conferidas com um instrutor.