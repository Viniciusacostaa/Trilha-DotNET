# SharpCode

## Uma trilha de C# e .NET feita para ser explorada

O SharpCode transforma uma jornada de aprendizado em uma experiência visual, contínua e orientada por contexto. Em vez de uma lista tradicional de capítulos, o conteúdo é apresentado como um mapa interativo no qual os fundamentos da linguagem avançam naturalmente até arquiteturas, aplicações web e práticas de produção.

O projeto foi criado para tornar o estudo de C# e .NET mais claro, progressivo e menos fragmentado. Cada etapa apresenta um conceito, explica como ele se relaciona com os próximos e oferece uma referência direta para aprofundar o conhecimento.

## Como a jornada funciona

A trilha está organizada em cinco partes:

1. Fundamentos estruturais e orientação a objetos
2. Genéricos, coleções avançadas e programação funcional
3. Assincronismo, concorrência e performance
4. Web APIs com ASP.NET Core e Entity Framework Core
5. Arquitetura, escalabilidade e produção

Ao longo desse caminho, o projeto acrescenta ramificações em pontos estratégicos. Esses temas paralelos são apresentados exatamente quando se tornam necessários: Git e fluxo de trabalho, SQL e modelagem de dados, APIs e HTTP, autenticação e JWT, testes, Docker, arquitetura de software, caching, mensageria, observabilidade e CI/CD.

Essa estrutura preserva uma espinha dorsal principal sem esconder o contexto real em que cada conhecimento é aplicado.

## Uma experiência pensada para estudar

O mapa pode ser navegável por movimento horizontal e pelo rolar da página. Os cartões representam tópicos da trilha e podem ser ampliados para leitura completa, com explicações, exemplos em C#, exercícios e projetos de fechamento.

Cada conteúdo pode ser marcado como concluído, criando um acompanhamento visual do progresso. As conclusões ficam armazenadas no navegador, permitindo que a jornada continue no mesmo dispositivo sem exigir conta ou servidor.

## Conhecimento organizado como uma base viva

O conteúdo é mantido em Markdown e convertido em dados utilizados pela interface. Essa separação permite que o material evolua como documentação e, ao mesmo tempo, seja apresentado como uma experiência interativa.

O resultado é uma plataforma adequada tanto para estudar do zero quanto para revisitar tópicos específicos antes de avançar para as próximas etapas.

## Tecnologia

O SharpCode é construído com Next.js, React, TypeScript, Framer Motion e um sistema visual próprio baseado em componentes Liquid Glass.

As tecnologias também fazem parte da proposta do projeto:

- navegação fluida entre uma visão ampla e conteúdos detalhados
- interface responsiva e preparada para interação por mouse e teclado
- preservação local do progresso
- arquitetura modular para novos tópicos e ramificações
- base escrita em componentes reutilizáveis

## Executar localmente

Use Node.js 20.9 ou superior.

```bash
npm install
npm run dev
```

A aplicação estará disponível em `http://localhost:3000`.
