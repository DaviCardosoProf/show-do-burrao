<p align="center">
<a href="https://show-do-burrao.vercel.app/"><picture>
  <source media="(max-width: 600px)" srcset="docs/capa-mob.png">
  <img src="docs/capa.png" alt="Show do Burrão · Davi Cardoso · Abrir jogo" width="100%">
</picture></a>
</p>

<p align="center">
  <a href="https://show-do-burrao.vercel.app/"><strong>Jogar agora</strong></a> ·
  <a href="https://davicardosoprof.github.io/show-do-burrao/#como-jogar">Guia visual</a> ·
  <a href="https://davicardosoprof.github.io/show-do-burrao/">Apresentação</a>
</p>

## O que há no meio do ovo?

Leia a pergunta em voz alta antes de mostrar as alternativas. Depois, escreva **OVO** no quadro. Dê à turma dez segundos para decidir se mantém a primeira resposta.

<picture>
  <source media="(max-width: 600px)" srcset="docs/rodada-mob.png">
  <img src="docs/rodada.png" alt="Rodada da pegadinha do ovo com as opções Gema, Clara, V e Um pintinho." width="100%">
</picture>

<details>
<summary><strong>Revelar a resposta e uma segunda pegadinha</strong></summary>

A resposta do jogo é a letra **V**, no centro da palavra **O–V–O**. Quem escolheu a gema imaginou o alimento. Peça à equipe que mude o enunciado para que só uma dessas leituras faça sentido.

<picture>
  <source media="(max-width: 600px)" srcset="docs/explicacao-mob.png">
  <img src="docs/explicacao.png" alt="A resposta destaca a letra V no meio da palavra ovo." width="100%">
</picture>

Outra pergunta do jogo é **“Quantos meses do ano têm 28 dias?”** Todos têm pelo menos 28. O que muda se acrescentarmos a palavra *exatamente*?

</details>

O **Show do Burrão** reúne **81 questões** com quatro alternativas e explicações. São 32 pegadinhas, 39 perguntas de conhecimentos e 10 de humor. Um professor conduz a gincana em uma tela. A turma participa sem precisar de celular ou cadastro.

## Como organizar a gincana

1. Em **Preparar partida**, forme de duas a cinco equipes. Toque em cada uma para definir o nome, escolher uma das dez cores e dar uma profissão ao Burrão. São 20 personagens.
2. Escolha a categoria, as rodadas, o tempo e os pontos por acerto. Para começar pelo exemplo, deixe **Misturadas**, abra **Escolher pergunta de abertura** e busque **meio do ovo**.
3. Toque em **Iniciar partida**. Cada equipe responde uma vez por rodada, e as perguntas saem sem repetição. O acerto soma pontos. O erro mantém o placar.

<picture>
  <source media="(max-width: 600px)" srcset="docs/equipes-mob.png">
  <img src="docs/equipes.png" alt="Seis das vinte profissões do Burrão, de bombeiro a detetive." width="100%">
</picture>

**Para uma partida curta**, experimente três equipes e duas rodadas de 30 segundos por pergunta. Serão seis perguntas, duas por equipe. Para ouvir as justificativas sem pressa, escolha **Sem limite**.

## Quatro ajudas, uma vez por equipe

| Ajuda | Como usar |
| --- | --- |
| **Pular** | Troque a pergunta. A mesma equipe continua com a vez. |
| **Placas** | Peça à turma que mostre os votos e registre cada um na alternativa correspondente. |
| **Cartas** | A equipe vira uma carta e elimina de zero a três opções incorretas. |
| **Galera** | Abra a conversa para a turma e deixe a decisão final com a equipe da vez. |

No pódio, abra **Revisar erros** para dar outra chance às equipes sem mexer no placar. Em **Histórico**, consulte as escolhas da partida. **Exportar CSV** salva o resumo das equipes e o registro das respostas.

<details>
<summary><strong>Ver as cartas e o pódio</strong></summary>

| Escolha da equipe | Classificação final |
| --- | --- |
| ![Quatro cartas disponíveis para a equipe](public/guia/show-cards.webp) | ![Pódio com os pontos de cada equipe](public/guia/show-final.webp) |

</details>

## No computador do professor

**Projeção.** Use **Abrir telão** e leve a nova janela para a tela estendida. Os controles e o som ficam no computador do professor. Também é possível jogar em uma única janela.

**Música e efeitos.** No alto-falante, use **Ouvir trilha** para testar abertura, rodada, suspense e vitória. Ajuste música e efeitos separadamente. Se preferir, desative o suspense dos dez segundos finais.

**Sem internet.** Abra o jogo com conexão antes da aula. Aguarde o carregamento e teste a reabertura sem rede no mesmo navegador. Exporte o CSV antes de iniciar outra partida ou limpar os dados do site.

<details>
<summary><strong>Atalhos de teclado</strong></summary>

| Tecla | Ação |
| --- | --- |
| <kbd>1</kbd> a <kbd>4</kbd> | Escolher a resposta ou carta, ou registrar um voto em Placas. |
| <kbd>Espaço</kbd> | Pausar ou retomar a rodada. |
| <kbd>Enter</kbd> | Avançar após a explicação. |
| <kbd>M</kbd> | Desligar ou religar o som. |

Quando um botão está em foco, Espaço e Enter acionam esse botão.

</details>

<details>
<summary><strong>Como funciona o código e como testar localmente</strong></summary>

A interface usa **Svelte 5** e **TypeScript**, com compilação pelo **Vite**. O [banco de questões](perguntas.json) guarda as alternativas, o índice da resposta e a explicação. O [motor da partida](src/game.ts) cuida do sorteio, do relógio, das ajudas e da pontuação. A [tela de jogo](src/Stage.svelte) também apresenta a rodada no telão.

Use Node.js 24 e npm. Na raiz do projeto, execute

```sh
npm ci
npm run check
npm test
npm run dev
```

Para testar a versão de produção, encerre o servidor de desenvolvimento e execute

```sh
npm run build
npm run preview
```

O [script de uso offline](offline.mjs) prepara o cache na pasta `dist`. Abra o endereço da prévia, aguarde a primeira carga, desconecte a rede e recarregue a página.

[Testes da partida](tests/show.test.ts) · [Áudio](src/audio.ts) · [Armazenamento local](src/kit/io.ts)

Ícones [Lucide](https://lucide.dev/license) e fontes [Outfit](public/outfit-OFL.txt) e [Montserrat](public/montserrat-OFL.txt). As quatro trilhas e os cinco efeitos foram criados para o jogo com o Sound e são reproduzidos com Web Audio.

</details>

## Autoria e uso em aula

**[Davi Cardoso](https://github.com/DaviCardosoProf)** · Professor de Matemática em Campinas, SP<br>
[Portfólio](https://davicardosoprof.github.io/) · [Projetos](https://davicardosoprof.github.io/projetos/) · [Currículo](https://davicardosoprof.github.io/sobre/) · [Currículo em PDF](https://davicardosoprof.github.io/curriculo.pdf)

Você pode jogar, projetar a versão oficial em aula e compartilhar o link com outros professores. Para publicar uma adaptação ou reutilizar materiais protegidos, consulte os [termos de uso](public/direitos.txt). Os componentes de terceiros mantêm suas próprias licenças.

© 2026 Davi Cardoso. Todos os direitos reservados. [Licença](LICENSE) · [Como citar](CITATION.cff)

**Conheça também** &nbsp; [Show do Burrão · Edição Matemática](https://davicardosoprof.github.io/show-do-burrao/matematica/) &nbsp; · &nbsp; [Stop Algébrico](https://davicardosoprof.github.io/stop-algebrico/)
