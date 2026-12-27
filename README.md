# Show do Burrão

Dispute um quiz de 81 perguntas em equipes, com quatro ajudas e uma tela para projeção.

[Abrir atividade](https://show-do-burrao.vercel.app/) · [Apresentação](https://davicardosoprof.github.io/show-do-burrao/)

## Em sala de aula

Escolha de duas a cinco equipes, a categoria, o tempo e o número de rodadas. A distribuição reserva uma pergunta extra por equipe para a ajuda Pular. Cada acerto soma 10 pontos. O botão Tela dos jogadores abre uma janela para o projetor no mesmo navegador.

Use 1 a 4 para responder, espaço para pausar e Enter para avançar. O placar final permite baixar um CSV. O arquivo perguntas.json contém as alternativas, o índice da correta (a partir de zero) e o comentário de cada questão.

## Execução local

Sirva a pasta com um servidor HTTP, por exemplo `python -m http.server 8000`, e acesse http://localhost:8000. A aplicação usa módulos JavaScript nativos e não requer compilação nem banco de dados. Os dados salvos ficam no próprio navegador.

## Créditos

Davi Cardoso • Professor de Matemática. Tipografia Outfit sob a licença SIL Open Font License, incluída na pasta assets.
