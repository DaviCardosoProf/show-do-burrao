[![Show do Burrão · 81 perguntas para duas a cinco equipes](docs/capa.png)](https://show-do-burrao.vercel.app/)

[**Jogar agora**](https://show-do-burrao.vercel.app/) &nbsp; · &nbsp; [Experimentar uma pergunta](https://davicardosoprof.github.io/show-do-burrao/) &nbsp; · &nbsp; [Guia visual](https://davicardosoprof.github.io/show-do-burrao/#como-jogar) &nbsp; · &nbsp; [Portfólio](https://davicardosoprof.github.io/)

© 2026 Davi Cardoso. Todos os direitos reservados. [Termos de uso](public/direitos.txt) · [Como citar](CITATION.cff)

**O que há no meio do ovo?** Dê alguns segundos para que cada equipe combine uma resposta. Se a turma se dividir, peça que explique as duas interpretações da pergunta.

Este quiz traz **81 perguntas com explicações** para jogar com a turma. O professor conduz a partida em um único dispositivo. Os estudantes podem participar sem celular ou cadastro.

<picture>
  <source media="(max-width: 600px)" srcset="docs/rodada-mob.png">
  <img src="docs/rodada.png" alt="Rodada com a pegadinha do ovo, tempo restante e ajudas da equipe azul." width="100%">
</picture>

## Uma partida em sala

1. Em **Preparar partida**, monte de duas a cinco equipes. Toque na equipe para mudar o nome e escolher entre 10 cores e 20 profissões para o Burrão.
2. Escolha a categoria, as rodadas, o tempo e os pontos por acerto. Para reproduzir o exemplo, abra **Escolher pergunta de abertura** e procure por **meio do ovo**.
3. Para projetar, selecione **Abrir telão** e mova a segunda janela para a tela estendida do mesmo computador. Na janela do professor, marque a resposta da equipe. Também é possível jogar em uma única janela.
4. Cada equipe responde uma vez por rodada. O jogo sorteia perguntas sem repetição e reserva uma troca por equipe quando as ajudas estão ativas.
5. Depois da última rodada, use **Revisar erros** para refazer as questões sem alterar o placar. O **Histórico** guarda as escolhas da partida. **Exportar CSV** baixa o resumo por equipe e o registro das respostas.

## Quatro ajudas por equipe

| Ajuda | O que acontece |
| --- | --- |
| Pular | A equipe recebe outra pergunta e continua com a vez. |
| Placas | A turma levanta as placas. O professor registra os votos tocando nas alternativas. |
| Cartas | A equipe escolhe uma carta que elimina de zero a três alternativas incorretas. |
| Galera | A turma pode discutir pistas antes de a equipe responder. |

Cada ajuda pode ser usada uma vez por equipe. O relógio para durante a consulta à turma ou a escolha das cartas. Para discutir todas as questões sem pressa, selecione **Sem limite**.

<picture>
  <source media="(max-width: 600px)" srcset="docs/explicacao-mob.png">
  <img src="docs/explicacao.png" alt="Explicação da pegadinha com o V no centro da palavra ovo." width="100%">
</picture>

## Música e efeitos

A abertura combina metais e percussão. Nas perguntas, a trilha ganha um ritmo de investigação. As cartas e os dez segundos finais têm uma faixa de suspense. A explicação fica em silêncio depois do efeito de resposta e o pódio ganha uma fanfarra.

Abra **Música e efeitos** pelo alto-falante. Use **Ouvir trilha** para experimentar a abertura, a rodada, a reta final e a vitória. Ajuste os dois volumes separadamente ou desative o suspense final. O relógio pausa durante o ajuste. As preferências ficam neste navegador. Use **M** durante a partida para silenciar ou reativar o áudio.

As trilhas originais e os efeitos foram criados para o jogo com o Sound, editados e mixados com Web Audio. O áudio começa após a primeira interação e só toca na janela do professor. Se usar um projetor, selecione a saída de som no computador.

## Controles e funcionamento offline

- **1 a 4** selecionam uma resposta ou uma carta e registram votos na consulta por placas.
- **Espaço** pausa ou retoma a rodada. **Enter** avança após a explicação. Quando um botão tem foco, essas teclas acionam o próprio botão.
- Antes da aula, abra o jogo com internet e aguarde o carregamento completo. A versão de produção guarda os recursos no navegador para reabrir sem conexão. A partida fica no mesmo perfil do navegador. Exporte o CSV antes de limpar os dados do site ou iniciar outra partida.

## Desenvolvimento

O projeto usa Svelte 5, TypeScript e Vite. O [banco de questões](perguntas.json) mantém o enunciado, as quatro alternativas, o índice da resposta correta e a explicação. As [regras da partida](src/game.ts) são testadas independentemente da interface.

Com Node.js 24 e npm, execute na raiz do projeto

```sh
npm ci
npm run dev
```

Para validar e gerar a versão de produção, execute

```sh
npm run check
npm test
npm run build
```

A Vercel publica a pasta `dist`. As fontes e suas licenças ficam em `public`.

[Conheça a edição Matemática](https://davicardosoprof.github.io/show-do-burrao/matematica/) · [Davi Cardoso](https://github.com/DaviCardosoProf)
