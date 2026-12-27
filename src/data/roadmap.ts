// Gerado por scripts/generate-roadmap.mjs. Edite a fonte Markdown e regenere.

export type RoadmapNode = {
  id: string; part: number; kind: "topic" | "branch"; title: string;
  description: string; trigger: string | null; markdown: string;
  branchGroup?: string; branchStep?: number;
};

export const introduction = "# Roadmap Exponencial: C# & .NET (Guia Didático Completo + Ramificações)\n\n> **Como usar este documento:**\\\n> Este arquivo foi projetado para ser tanto uma **base de conhecimento viva no Obsidian/Markdown** quanto a **fonte de dados principal de um site em formato de linha do tempo**.\n>\n> * Não há prazo fixo: o aprendizado é contínuo e em curva exponencial.\n> * Cada **Parte** da espinha dorsal aprofunda a linguagem C# e o ecossistema .NET.\n> * Cada **Ramificação (`↳`)** nasce no exato momento em que o C#/.NET pede aquele conhecimento paralelo — explicando aquela matéria **desde o absoluto zero** (o que é, para que serve, conceitos passo a passo e vídeos de apoio).\n> * Ao final de cada Parte estão os **enunciados** dos exercícios (fáceis e médios) e o **projeto de fechamento**.\n\n---\n\n## Sumário da Jornada\n\n* **Parte 1 — Reforço Estrutural & Orientação a Objetos em C#**\n  * `↳` **Ramificação 1A:** Git & Fluxo de Trabalho\n* **Parte 2 — Genéricos, Coleções Avançadas & Programação Funcional no C#**\n  * `↳` **Ramificação 2A:** SQL & Modelagem de Dados\n* **Parte 3 — Assincronismo, Concorrência & Performance de Base**\n* **Parte 4 — Web APIs com ASP.NET Core & Entity Framework Core**\n  * `↳` **Ramificação 4A:** O que é uma API & Protocolo HTTP\n  * `↳` **Ramificação 4B:** Autenticação, Autorização & JWT\n  * `↳` **Ramificação 4C:** Testes Automatizados (xUnit & Moq)\n  * `↳` **Ramificação 4D:** Docker & Containerização\n* **Parte 5 — Arquitetura, Escalabilidade & Produção**\n  * `↳` **Ramificação 5A:** Arquitetura de Software (Layered, Clean & DDD)\n  * `↳` **Ramificação 5B:** Caching (Redis) & Mensageria (RabbitMQ)\n  * `↳` **Ramificação 5C:** Observabilidade (Logs, Métricas & Health Checks)\n  * `↳` **Ramificação 5D:** CI/CD & Deploy\n\n---";

export const parts = [
  {
    "id": 1,
    "title": "Reforço Estrutural & Orientação a Objetos em C#",
    "markdown": "> **Objetivo da Parte 1:** Consolidar o alicerce real da linguagem C# para parar de apenas \"fazer o código funcionar\" e passar a modelar software sustentável, seguro contra nulos e fiel ao jeito moderno do .NET.\n\n---"
  },
  {
    "id": 2,
    "title": "Genéricos, Coleções Avançadas & Programação Funcional no C#",
    "markdown": "> **Objetivo da Parte 2:** Dominar as estruturas que diferenciam quem só escreve código repetitivo de quem escreve código reutilizável, expressivo e performático em C#.\n\n---"
  },
  {
    "id": 3,
    "title": "Assincronismo, Concorrência & Performance de Base",
    "markdown": "> **Objetivo da Parte 3:** Entender o que acontece por baixo dos panos quando o código espera banco de dados, disco ou requisições HTTP — e evitar os erros que derrubam APIs sob carga.\n\n---"
  },
  {
    "id": 4,
    "title": "Web APIs com ASP.NET Core & Entity Framework Core",
    "markdown": "> **Objetivo da Parte 4:** Juntar toda a base da linguagem para construir serviços HTTP reais, desacoplados, validados e persistidos em banco de dados relacional.\n\n*(Antes de codar o primeiro endpoint, faça a **Ramificação 4A: API & HTTP** abaixo.)*\n\n---"
  },
  {
    "id": 5,
    "title": "Arquitetura, Escalabilidade & Produção",
    "markdown": "> **Objetivo da Parte 5:** Organizar projetos maiores sem virar código espaguete, resolver gargalos de performance e saber operar/implantar sua aplicação com qualidade de produção.\n\n---"
  }
];

export const roadmap: RoadmapNode[] = [
  {
    "id": "1.1",
    "part": 1,
    "kind": "topic",
    "title": "Tipos de Valor vs. Tipos de Referência (Stack vs. Heap)",
    "description": "Entenda como valores e referências se comportam na memória.",
    "trigger": null,
    "markdown": "> **Objetivo da Parte 1:** Consolidar o alicerce real da linguagem C# para parar de apenas \"fazer o código funcionar\" e passar a modelar software sustentável, seguro contra nulos e fiel ao jeito moderno do .NET.\n\n---\n\nEm C#, todo tipo pertence a uma de duas famílias fundamentais: **Value Types** (tipos de valor) ou **Reference Types** (tipos de referência). Entender isso evita bugs sutis onde você altera um objeto em um lugar e ele muda magicamente em outro.\n\n* **Stack (Pilha):** É uma região pequena e extremamente rápida da memória onde ficam variáveis locais, parâmetros de métodos e **tipos de valor** (`int`, `double`, `bool`, `DateTime`, `struct`, `enum`). Quando você copia um `int` de `a` para `b`, o valor inteiro é **clonado**.\n* **Heap (Monte):** É uma região maior e dinâmica da memória gerenciada pelo *Garbage Collector* (GC). **Tipos de referência** (`class`, `string`, `array`, `delegate`, `record class`) armazenam o **objeto real** no Heap, enquanto a variável na Stack guarda apenas o **endereço de memória (ponteiro)** para lá. Se você faz `var p2 = p1;`, ambos apontam para o mesmo objeto no Heap.\n* **`class` vs. `struct` vs. `record`:**\n  * **`class`:** Tipo de referência. Identidade por referência (duas instâncias com os mesmos dados são consideradas diferentes por padrão). Ideal para entidades com comportamento e ciclo de vida (ex.: `Pedido`, `Usuario`).\n  * **`struct`:** Tipo de valor. Cópia por valor. Ideal para estruturas pequenas e imutáveis que representam apenas dados matemáticos ou de medida (ex.: `Point`, `CorRGB`).\n  * **`record`:** Introduzido no C# 9, é feito para **dados imutáveis** e **igualdade por valor** (`p1 == p2` compara as propriedades, não o endereço de memória). Além disso, já vem com `ToString()` legível e suporte à expressão `with` para clonar alterando só um campo.\n\n```csharp\n// Exemplo: class vs record\npublic class PessoaClass\n{\n    public string Nome { get; set; } = string.Empty;\n}\n\npublic record PessoaRecord(string Nome, int Idade);\n\nvar c1 = new PessoaClass { Nome = \"Ana\" };\nvar c2 = new PessoaClass { Nome = \"Ana\" };\nConsole.WriteLine(c1 == c2); // False (endereços diferentes no Heap)\n\nvar r1 = new PessoaRecord(\"Ana\", 25);\nvar r2 = new PessoaRecord(\"Ana\", 25);\nConsole.WriteLine(r1 == r2); // True (igualdade por valor)\n\nvar r3 = r1 with { Idade = 26 }; // Cria uma NOVA cópia alterando só Idade\n```\n\n**Vídeos de apoio:**\n\n* [Entenda Gerenciamento de Memória em C# (heap vs stack) — Giaretta](http://www.youtube.com/watch?v=h_IzKc9-Z2k)\n* [Records no C# | Desvendando o Poder que um Record tem — Giaretta](http://www.youtube.com/watch?v=AuEbExQsC9g)\n* [Class, Struct or Record - Which Should You Choose? (EN) — Bald. Bearded. Builder.](http://www.youtube.com/watch?v=HAybBV-A1Gg)\n\n---"
  },
  {
    "id": "1.2",
    "part": 1,
    "kind": "topic",
    "title": "Encapsulamento e Modelagem Moderna",
    "description": "Proteja o estado dos objetos com propriedades e construtores.",
    "trigger": null,
    "markdown": "Encapsulamento não é apenas criar `get; set;` em tudo. É **proteger as regras de negócio (invariantes)** de um objeto para que ele nunca entre em um estado inválido.\n\n* **Propriedades com `init`:** Permite definir o valor apenas na inicialização do objeto (`new Produto { Nome = \"Teclado\" }`), tornando-o imutável depois.\n* **Modificador `required`:** Obriga o compilador a exigir que a propriedade seja preenchida na criação do objeto, evitando esquecimentos em DTOs e entidades.\n* **Construtores Primários (C# 12+):** Reduzem código repetitivo permitindo declarar parâmetros direto na assinatura da classe.\n* **`private set`:** Impede que código externo altere diretamente uma propriedade crítica (como `Saldo`). A mudança só acontece através de métodos com validação (como `Sacar(decimal valor)`).\n* **File-scoped namespaces:** Usar `namespace MeuProjeto.Dominio;` sem chaves economiza um nível inteiro de indentação em todos os arquivos.\n\n```csharp\nnamespace MeuProjeto.Dominio;\n\npublic class ContaBancaria(string titular, decimal saldoInicial)\n{\n    public string Titular { get; init; } = titular;\n    public decimal Saldo { get; private set; } = saldoInicial;\n\n    public void Depositar(decimal valor)\n    {\n        if (valor <= 0) throw new ArgumentException(\"Valor deve ser positivo.\");\n        Saldo += valor;\n    }\n}\n```\n\n---\n\n**Vídeo de apoio**\n\n[Encapsulamento em C#](https://www.youtube.com/watch?v=qNt_Yd2dCCA)"
  },
  {
    "id": "1.3",
    "part": 1,
    "kind": "topic",
    "title": "Abstração, Herança e Polimorfismo",
    "description": "Modele comportamentos com abstração, herança e polimorfismo.",
    "trigger": null,
    "markdown": "* **Abstração (`abstract`):** Modela um conceito genérico que não faz sentido ser instanciado sozinho (ex.: `Pagamento`), definindo o que todas as classes filhas precisam fazer.\n* **Herança (`:`):** Permite reaproveitar código e comportamento em uma relação **\"é um\"** (`Pix : Pagamento`). Em C#, uma classe só pode herdar de **uma** única classe base.\n* **Polimorfismo (`virtual` / `override` / `sealed`):** Permite tratar objetos diferentes através do mesmo tipo base, mas executando comportamentos específicos em tempo de execução.\n  * `virtual`: a classe base oferece uma implementação padrão, mas autoriza filhas a sobrescreverem.\n  * `override`: a classe filha substitui o comportamento.\n  * `sealed`: impede que outras classes continuem herdando dela (bom para segurança e até pequenas otimizações de performance do compilador JIT).\n* **Composição vs. Herança:** Prefira **composição** (\"tem um\") a heranças profundas. Cadeias longas de herança geram acoplamento rígido e difícil de manter.\n\n---\n\n**Vídeo de apoio**\n\n[Orientação a objetos em C#](https://www.youtube.com/watch?v=o5g986Wpd18)"
  },
  {
    "id": "1.4",
    "part": 1,
    "kind": "topic",
    "title": "Interfaces e Contratos",
    "description": "Defina contratos e implemente múltiplas interfaces.",
    "trigger": null,
    "markdown": "Uma **interface** (`interface IExemplo`) é um contrato puro: ela diz **o que** uma classe deve fazer, sem dizer **como** fazer.\n\n* **Por que é essencial no .NET?** Porque **Injeção de Dependência**, **Testes Unitários (Mocks)** e **Clean Architecture** dependem inteiramente de interfaces. Em vez de sua classe depender diretamente de `SqlServerRepositorio`, ela depende de `IRepositorio`.\n* **Múltiplas interfaces:** Uma classe só pode herdar de 1 classe base, mas pode implementar **quantas interfaces precisar**.\n* **Implementação explícita:** Útil quando duas interfaces implementadas pela mesma classe possuem métodos com o mesmo nome.\n\n---\n\n**Vídeo de apoio**\n\n[Interface em C#](https://www.youtube.com/watch?v=loyXzDZe5XU)"
  },
  {
    "id": "1.5",
    "part": 1,
    "kind": "topic",
    "title": "Tratamento de Exceções e Fluxo Seguro",
    "description": "Trate falhas e represente erros esperados com Result.",
    "trigger": null,
    "markdown": "Exceções (`throw new ...`) são caras computacionalmente e devem ser usadas para **situações verdadeiramente excepcionais** (banco caiu, arquivo sumiu), e **não** para controlar fluxo normal de negócio (ex.: \"usuário digitou senha errada\" ou \"CPF inválido\").\n\n* **`try / catch / finally`:** Capture sempre exceções específicas primeiro (`catch (IOException ex)`), e nunca engula uma exceção com um `catch` vazio.\n* **`TryParse`:** Prefira `int.TryParse(texto, out var numero)` a `int.Parse(texto)` dentro de `try/catch`.\n* **Introdução ao Padrão *Result*:** Em vez de lançar exceção para erros esperados, retorne um objeto `Result<T>` indicando `IsSuccess`, `Value` e `Error`. Isso deixa o fluxo explícito e muito mais performático.\n\n```csharp\npublic record Result<T>(bool IsSuccess, T? Value, string? Error)\n{\n    public static Result<T> Ok(T value) => new(true, value, null);\n    public static Result<T> Fail(string error) => new(false, default, error);\n}\n```\n\n---\n\n**Vídeo de apoio**\n\n[Handling Exceptions in C#](https://www.youtube.com/watch?v=LSkbnpjCEkk)"
  },
  {
    "id": "1.6",
    "part": 1,
    "kind": "topic",
    "title": "Nullable Reference Types & Pattern Matching",
    "description": "Trabalhe com valores nulos e expressões de padrões.",
    "trigger": null,
    "markdown": "O erro mais famoso da programação (`NullReferenceException`) acontece quando você tenta acessar um método ou propriedade de algo que é `null`.\n\n* **Nullable Reference Types (`<Nullable>enable</Nullable>`):** O compilador passa a diferenciar `string` (não deveria ser nula) de `string?` (pode ser nula) e emite avisos antes de você rodar o programa.\n* **Operadores de segurança:**\n  * `?.` (*null-conditional*): `cliente?.Endereco?.Cidade`\n  * `??` (*null-coalescing*): `nome ?? \"Visitante\"`\n* **Pattern Matching & `switch` expressions:** Permitem testar tipo, valor e propriedades de forma muito mais legível que longos blocos de `if/else`.\n\n```csharp\npublic decimal CalcularDesconto(object cliente) => cliente switch\n{\n    PessoaFisica { EhVip: true } => 0.15m,\n    PessoaFisica => 0.05m,\n    PessoaJuridica { FaturamentoAnual: > 1_000_000 } => 0.20m,\n    _ => 0m\n};\n```\n\n---\n\n## Exercícios & Projeto — Parte 1\n\n* **Fácil 1:** Crie um `record` chamado `Produto` com `Id`, `Nome` e `Preco`. Instancie dois produtos iguais, compare-os com `==`, e crie um terceiro usando `with` para aplicar 10% de desconto. Imprima os resultados.\n* **Fácil 2:** Modele uma classe `Temperatura` usando *switch expression* com *pattern matching* que classifique um valor `double` em \"Congelante\", \"Frio\", \"Agradável\", \"Quente\" ou \"Extremo\".\n* **Médio 1:** Modele um sistema de **Meios de Pagamento** usando uma classe abstrata `Pagamento` e uma interface `IReembolsavel`. Implemente `CartaoCredito` (reembolsável), `Pix` (reembolsável) e `Boleto` (não reembolsável). Use polimorfismo para processar uma lista de pagamentos.\n* **Médio 2:** Implemente uma classe `CadastroService` que valide nome, e-mail e idade retornando `Result<Usuario>` em vez de lançar exceções para erros de validação.\n* **Projeto de Fechamento da Parte 1 — Sistema Bancário de Console (Domínio Rico):**\\\n  Construa uma aplicação de console que modele **Contas (Corrente e Poupança)**, **Clientes** e **Transações (Depósito, Saque, Transferência)**. Aplique encapsulamento (`private set`), validação via padrão `Result`, polimorfismo para regras de tarifa/rendimento diferentes entre contas e uma interface `IGeradorExtrato` com implementação para saída formatada no console.\n\n---\n\n**Vídeo de apoio**\n\n[C# Nullable Reference Types](https://www.youtube.com/watch?v=NDweaZZZcbc)"
  },
  {
    "id": "1A",
    "part": 1,
    "kind": "branch",
    "branchGroup": "1A",
    "branchStep": 0,
    "title": "O que é Git, GitHub e o ciclo local",
    "description": "Git registra versões em um repositório local",
    "trigger": "1.6",
    "markdown": "**Ramificação 1A — Git & Fluxo de Trabalho · Etapa 1 de 3**\n\n**Pré-requisito:** tópico 1.6.\n\nGit registra versões em um repositório local. GitHub hospeda repositórios e permite colaborar por meio de revisões. O diretório de trabalho contém os arquivos atuais, a área de preparação reúne as mudanças do próximo commit e o histórico guarda os commits.\n\nUse status para identificar mudanças, add para preparar arquivos e commit para registrar uma unidade de trabalho. O arquivo .gitignore exclui arquivos não rastreados que correspondem aos padrões, como bin e obj.\n\n```bash\ngit init\n# Crie um README.md no editor\ngit status\ngit add README.md\ngit commit -m \"docs: adiciona apresentação\"\ngit log --oneline\n```\n\n**Vídeo de apoio**\n\n[Tutorial GitHub para Iniciantes](https://www.youtube.com/watch?v=BUGZZaChiYw)\n\n**Fácil** — Crie um repositório com README e registre duas alterações em commits separados."
  },
  {
    "id": "1A.2",
    "part": 1,
    "kind": "branch",
    "branchGroup": "1A",
    "branchStep": 1,
    "title": "Branches, Merge, Conflitos e Pull Requests",
    "description": "Uma branch é uma referência a uma linha de desenvolvimento",
    "trigger": "1A",
    "markdown": "**Ramificação 1A — Git & Fluxo de Trabalho · Etapa 2 de 3**\n\n**Pré-requisito:** O que é Git, GitHub e o ciclo local.\n\nUma branch é uma referência a uma linha de desenvolvimento. Crie uma feature branch a partir da principal, implemente uma mudança e abra um pull request para revisão. Merge combina históricos. Quando alterações incompatíveis atingem a mesma região, resolva os marcadores no arquivo e registre o resultado.\n\nFetch atualiza referências remotas; pull busca e integra mudanças na branch atual. Push envia commits ao remoto.\n\n```bash\ngit switch -c feat/catalogo\ngit add .\ngit commit -m \"feat: adiciona catálogo\"\ngit push -u origin feat/catalogo\ngit fetch origin\ngit switch main\ngit pull\ngit merge feat/catalogo\n```\n\n**Vídeo de apoio**\n\n[Tutorial GitHub para Iniciantes](https://www.youtube.com/watch?v=BUGZZaChiYw)\n\n**Médio** — Em dupla, crie alterações na mesma linha, resolva o conflito e descreva a revisão do pull request."
  },
  {
    "id": "1A.3",
    "part": 1,
    "kind": "branch",
    "branchGroup": "1A",
    "branchStep": 2,
    "title": "Boas práticas de equipe e introdução à automação",
    "description": "Commits pequenos facilitam revisão e reversão",
    "trigger": "1A.2",
    "markdown": "**Ramificação 1A — Git & Fluxo de Trabalho · Etapa 3 de 3**\n\n**Pré-requisito:** Branches, Merge, Conflitos e Pull Requests.\n\nCommits pequenos facilitam revisão e reversão. Stash guarda temporariamente alterações não registradas; revert cria um commit inverso e preserva o histórico compartilhado. Rebase reaplica commits sobre outra base e altera seus identificadores, por isso exige cuidado em branches compartilhadas.\n\nRegras de revisão de branch ajudam a equipe a combinar mudanças. GitHub Actions executa workflows definidos no repositório quando eventos como push e pull request ocorrem.\n\n```bash\ngit stash push -m \"trabalho em andamento\"\ngit stash pop\ngit log --oneline\n# Substitua HASH pelo commit escolhido\ngit revert HASH\ngit switch -c estudo-rebase\ngit rebase main\n```\n\n**Vídeo de apoio**\n\n[Tutorial GitHub para Iniciantes](https://www.youtube.com/watch?v=BUGZZaChiYw)\n\n**Projeto** — Proponha um fluxo de equipe com revisão e descreva um workflow que execute os testes.\n\n## Material original da ramificação\n\n* **Gatilho:** Quando o código da Parte 1 passar a ter múltiplas classes e refatorações.\n* **O que é:** Um sistema de controle de versão distribuído que registra o histórico completo das alterações feitas em um projeto ao longo do tempo.\n* **Para que serve:** Permitir experimentar mudanças sem medo de quebrar o que funciona, voltar para versões anteriores se algo der errado e colaborar com outras pessoas sem sobrescrever arquivos.\n\n### Trilha do Zero ao Intermediário\n\n1. **Repositório Local vs. Remoto:**\n   * Um repositório local é a pasta oculta `.git` no seu computador que guarda todo o histórico. O remoto (ex.: GitHub) é a cópia na nuvem.\n   * Comandos iniciais: `git init`, `git clone <url>`, `git status`.\n2. **Ciclo de Salvamento (Working Directory → Staging → Commit):**\n   * `git add .` (ou arquivo específico) coloca as mudanças na área de preparação (*Staging Area*).\n   * `git commit -m \"feat: adiciona calculo de desconto\"` salva uma foto permanente daquele estado.\n   * **Mensagens Semânticas (Conventional Commits):** `feat:`, `fix:`, `refactor:`, `docs:`, `test:`.\n   * **`.gitignore`:** Arquivo que impede que pastas geradas (`bin/`, `obj/`, `.vs/`, segredos) sejam enviadas ao Git.\n3. **Branches e Isolamento de Features:**\n   * Nunca desenvolva tudo direto na `main`. Crie uma branch separada para cada funcionalidade: `git switch -c feat/sistema-pagamento`.\n   * Ao terminar, volte para a `main` (`git switch main`) e una as alterações com `git merge feat/sistema-pagamento`.\n4. **Resolução de Conflitos de Merge:**\n   * Acontece quando duas branches editam a mesma linha do mesmo arquivo. O Git marca os trechos com `<<<<<<<`, `=======` e `>>>>>>>` para você escolher o código correto, remover os marcadores e fazer um novo commit.\n5. **Sincronização Remota e Pull Requests (PRs):**\n   * `git push -u origin <branch>` envia suas alterações; `git fetch` verifica novidades sem misturar; `git pull` baixa e já faz merge.\n   * No GitHub, um **Pull Request** é o pedido formal para revisar e incorporar sua branch na `main`.\n6. **Boas Práticas Essenciais:**\n   * `git stash` guarda mudanças inacabadas temporariamente para trocar de branch sem commitar código quebrado.\n   * `git revert <hash>` desfaz um commit criando um novo commit inverso (seguro para histórico compartilhado).\n\n**Vídeos de apoio:**\n\n* [Aprenda Git e GitHub em 5 minutos — Igor Mucharski](http://www.youtube.com/watch?v=-l4Aa8wef8s)\n* [Tutorial GitHub para Iniciantes | Como usar o GitHub — Alexandre Leutz](http://www.youtube.com/watch?v=BUGZZaChiYw)\n\n---"
  },
  {
    "id": "2.1",
    "part": 2,
    "kind": "topic",
    "title": "Generics (<T>)",
    "description": "Crie componentes reutilizáveis com tipos genéricos.",
    "trigger": null,
    "markdown": "> **Objetivo da Parte 2:** Dominar as estruturas que diferenciam quem só escreve código repetitivo de quem escreve código reutilizável, expressivo e performático em C#.\n\n---\n\nGenerics permitem escrever classes, interfaces e métodos que funcionam com **qualquer tipo de dado**, mantendo **segurança de tipo em tempo de compilação** (sem precisar usar `object` e ficar fazendo conversões perigosas/casting).\n\n* **Restrições (`where T : ...`):** Você pode limitar o que `T` pode ser:\n  * `where T : class` (apenas tipos de referência)\n  * `where T : struct` (apenas tipos de valor)\n  * `where T : new()` (precisa ter construtor sem parâmetros)\n  * `where T : IEntidade` (precisa implementar determinada interface)\n\n```csharp\npublic interface IEntidade { Guid Id { get; } }\n\npublic class RepositorioEmMemoria<T> where T : class, IEntidade\n{\n    private readonly List<T> _itens = [];\n\n    public void Adicionar(T item) => _itens.Add(item);\n    public T? BuscarPorId(Guid id) => _itens.FirstOrDefault(x => x.Id == id);\n}\n```\n\n**Vídeo de apoio:**\n\n* [C# Generics - Aqui você aprenderá definitivamente — C# Prático](http://www.youtube.com/watch?v=HexgKTZ1UiE)\n\n---"
  },
  {
    "id": "2.2",
    "part": 2,
    "kind": "topic",
    "title": "Estruturas de Dados na Prática e Big-O Básico",
    "description": "Compare coleções e a complexidade de suas operações.",
    "trigger": null,
    "markdown": "Escolher a coleção errada é uma das causas mais comuns de lentidão silenciosa.\n\n| Coleção | Como funciona | Busca | Quando usar |\n| :--- | :--- | :--- | :--- |\n| **`List<T>`** | Array dinâmico indexado | $O(n)$ (por valor) / $O(1)$ (por índice) | Lista ordenada geral, percorrer itens |\n| **`Dictionary<TKey, TValue>`** | Tabela hash (Chave → Valor) | $O(1)$ em média | Buscar rápido por ID, CPF, código |\n| **`HashSet<T>`** | Conjunto sem duplicatas | $O(1)$ em média | Garantir unicidade, verificar se \"contém\" |\n| **`Queue<T>`** | Fila (FIFO — primeiro que entra, sai) | $O(1)$ enfileirar/desenfileirar | Processamento em ordem de chegada |\n| **`Stack<T>`** | Pilha (LIFO — último que entra, sai) | $O(1)$ empilhar/desempilhar | Histórico de desfazer (Undo), navegação |\n\n---\n\n**Vídeo de apoio**\n\n[C# Collections Explained](https://www.youtube.com/watch?v=mRMbwdntgTM)"
  },
  {
    "id": "2.3",
    "part": 2,
    "kind": "topic",
    "title": "Iteradores e Contratos de Coleção",
    "description": "Percorra coleções e produza valores sob demanda.",
    "trigger": null,
    "markdown": "Entender a hierarquia de interfaces evita erros de performance e de arquitetura:\n\n* **`IEnumerable<T>`:** Contrato mais simples — permite apenas **percorrer** os dados para frente (somente leitura). Em LINQ para objetos na memória, ele usa **execução adiada (*deferred execution*)**.\n* **`ICollection<T>`:** Herda de `IEnumerable<T>` e adiciona `Count`, `Add()`, `Remove()`.\n* **`IList<T>`:** Herda de `ICollection<T>` e adiciona acesso por índice (`lista[0]`).\n* **`IQueryable<T>`:** Herda de `IEnumerable<T>`, mas representa uma **árvore de expressão** traduzida para SQL pelo Entity Framework Core antes de ir para o banco!\n* **`yield return`:** Permite criar métodos iteradores que devolvem um item por vez sob demanda, sem carregar milhões de registros na memória de uma vez só.\n\n---\n\n## Aprofundamento prático\n\n**Pré-requisito:** 2.1 e 2.2.\n\nIEnumerable descreve uma sequência percorrida pelo programa. IQueryable também expõe uma árvore de expressão que um provedor pode traduzir. Ao materializar com ToList, a consulta é executada e os resultados são armazenados na lista. Nem toda expressão é traduzível pelo provedor.\n\n```csharp\nIQueryable<Produto> consulta = db.Produtos.Where(p => p.Preco > 50);\nvar produtos = await consulta.OrderBy(p => p.Nome).ToListAsync();\n```\n\n**Médio** — Compare a execução antes e depois de ToListAsync e observe a consulta gerada.\n\n**Vídeo de apoio**\n\n[IEnumerable & IQueryable explained](https://www.youtube.com/watch?v=6V1MSItlqtw)"
  },
  {
    "id": "2.4",
    "part": 2,
    "kind": "topic",
    "title": "Delegates, Action, Func e Predicate",
    "description": "Passe métodos como valores usando delegates.",
    "trigger": null,
    "markdown": "Um **delegate** é um tipo que guarda a **referência para um método**. Isso permite passar funções como parâmetros para outras funções (base da programação funcional).\n\nPara não ficar declarando delegates manualmente o tempo todo, o .NET já oferece três tipos prontos:\n\n* **`Action<T>`:** Recebe parâmetros e **não retorna nada** (`void`). Ex.: `Action<string> log = Console.WriteLine;`\n* **`Func<T, TResult>`:** Recebe parâmetros e **retorna um valor** (o último tipo genérico é sempre o retorno). Ex.: `Func<int, int, int> somar = (a, b) => a + b;`\n* **`Predicate<T>`:** Recebe um parâmetro e retorna sempre `bool`.\n\n---\n\n**Vídeo de apoio**\n\n[Delegates and Events in C#](https://www.youtube.com/watch?v=G5R4C8BLEOc)"
  },
  {
    "id": "2.5",
    "part": 2,
    "kind": "topic",
    "title": "Expressões Lambda, Closures e Events",
    "description": "Explore funções anônimas, closures e eventos.",
    "trigger": null,
    "markdown": "* **Lambda (`=>`):** Forma enxuta de escrever uma função anônima: `x => x * 2`.\n* **Closure:** Quando uma lambda captura uma variável declarada fora dela (cuidado ao usar closures dentro de loops em versões antigas ou código assíncrono).\n* **Events (`event`):** Um mecanismo seguro baseado em delegates que implementa o padrão **Observer** (um objeto avisa vários outros inscritos quando algo acontece, ex.: `PedidoFinalizado`).\n\n**Vídeo de apoio:**\n\n* [C# - O poder dos delegates e eventos — Jose Carlos Macoratti](http://www.youtube.com/watch?v=oUBP0zWOGG0)\n\n---"
  },
  {
    "id": "2.6",
    "part": 2,
    "kind": "topic",
    "title": "LINQ (Language Integrated Query)",
    "description": "Consulte e transforme dados com LINQ.",
    "trigger": null,
    "markdown": "O LINQ permite consultar e transformar qualquer coleção (ou banco de dados) de forma declarativa, encadeando métodos:\n\n* **Filtros:** `Where`, `OfType`\n* **Projeção/Transformação:** `Select`, `SelectMany` (achatar listas dentro de listas)\n* **Agrupamento e Junção:** `GroupBy`, `Join`\n* **Agregação:** `Count`, `Sum`, `Average`, `Min`, `Max`, `Aggregate`\n* **Verificação e Seleção Única:** `Any`, `All`, `FirstOrDefault`, `SingleOrDefault`\n* **Materialização (quando realmente executa):** `ToList()`, `ToArray()`, `ToDictionary()`, `Count()`, `FirstOrDefault()` ou um `foreach`.\n\n```csharp\nvar resumoPorCategoria = produtos\n    .Where(p => p.Ativo)\n    .GroupBy(p => p.Categoria)\n    .Select(g => new\n    {\n        Categoria = g.Key,\n        TotalItens = g.Count(),\n        ValorMedio = g.Average(p => p.Preco)\n    })\n    .OrderByDescending(x => x.ValorMedio)\n    .ToList();\n```\n\n**Vídeo de apoio:**\n\n* [Desvendando o PODER do LINQ em C# — Giaretta](http://www.youtube.com/watch?v=5qpXQIlL2Wc)\n\n---"
  },
  {
    "id": "2.7",
    "part": 2,
    "kind": "topic",
    "title": "Extension Methods",
    "description": "Adicione métodos a tipos existentes com extensões.",
    "trigger": null,
    "markdown": "Métodos de extensão permitem adicionar novos métodos a tipos existentes (até mesmo `string`, `int` ou classes de bibliotecas externas) **sem alterar o código original**. Basta criar uma `static class` com um `static` method usando `this` no primeiro parâmetro.\n\n```csharp\npublic static class StringExtensions\n{\n    public static string Truncar(this string texto, int tamanhoMaximo)\n        => texto.Length <= tamanhoMaximo ? texto : $\"{texto[..tamanhoMaximo]}...\";\n}\n// Uso: \"Texto muito longo\".Truncar(10);\n```\n\n---\n\n## Exercícios & Projeto — Parte 2\n\n* **Fácil 1:** Crie um `Extension Method` para `string` chamado `EhPalindromo()` e outro para `decimal` chamado `ParaReais()` que retorne o valor formatado em moeda brasileira.\n* **Fácil 2:** Dado um array de palavras, use `Dictionary<string, int>` para contar a frequência de cada palavra em $O(n)$ (sem usar `Count()` dentro de loop).\n* **Médio 1:** Construa uma classe genérica `CacheEmMemoria<TChave, TValor>` usando `Dictionary`, com métodos `Adicionar`, `ObterOuCriar(TChave chave, Func<TValor> fabrica)` e `Remover`.\n* **Médio 2:** Crie um simulador de atendimento com `Queue<Cliente>` e um histórico de ações com `Stack<string>` (permitindo desfazer a última operação).\n* **Projeto de Fechamento da Parte 2 — Motor de Análise de Vendas em Memória:**\\\n  Crie uma aplicação que gere/leia uma lista de vendas (com produto, categoria, cliente, região, data e valor) e use **LINQ**, **Generics**, **Delegates (`Func`/`Action`)** e **`yield return`** para gerar relatórios: Top 5 produtos, faturamento por região/mês, ticket médio, busca por CPF em $O(1)$ usando `Dictionary` e sistema de filtros dinâmicos recebendo `Func<Venda, bool>`.\n\n---\n\n**Vídeo de apoio**\n\n[How To Create Extension Methods in C#](https://www.youtube.com/watch?v=C_1DzspLy4Y)"
  },
  {
    "id": "2A",
    "part": 2,
    "kind": "branch",
    "branchGroup": "2A",
    "branchStep": 0,
    "title": "Fundamentos relacionais e modelagem",
    "description": "Uma tabela representa uma coleção de registros com colunas tipadas",
    "trigger": "2.6",
    "markdown": "**Ramificação 2A — SQL & Modelagem de Dados · Etapa 1 de 3**\n\n**Pré-requisito:** tópico 2.6.\n\nUma tabela representa uma coleção de registros com colunas tipadas. A chave primária identifica cada linha e a estrangeira relaciona registros. Em 1:N, vários pedidos podem apontar para um cliente. Em N:N, uma tabela associativa representa cada vínculo.\n\nMER e DER ajudam a visualizar entidades e relações. A 1FN organiza valores em campos individuais, a 2FN elimina dependências parciais de chaves compostas e a 3FN evita dependências transitivas entre atributos não chave.\n\n```sql\nCREATE TABLE Cliente (\n  Id INT PRIMARY KEY,\n  Nome VARCHAR(100) NOT NULL\n);\nCREATE TABLE Pedido (\n  Id INT PRIMARY KEY,\n  ClienteId INT REFERENCES Cliente(Id),\n  Total DECIMAL(12,2)\n);\n```\n\n**Vídeo de apoio**\n\n[Curso Completo de SQL com SQL Server](https://www.youtube.com/watch?v=KOhd3R5kLks)\n\n**Fácil** — Desenhe um DER para alunos, cursos e matrículas. Identifique PK, FK e cardinalidades."
  },
  {
    "id": "2A.2",
    "part": 2,
    "kind": "branch",
    "branchGroup": "2A",
    "branchStep": 1,
    "title": "Consultas, filtros e junções na prática",
    "description": "SELECT projeta colunas, WHERE filtra linhas e GROUP BY reúne grupos para agregação",
    "trigger": "2A",
    "markdown": "**Ramificação 2A — SQL & Modelagem de Dados · Etapa 2 de 3**\n\n**Pré-requisito:** Fundamentos relacionais e modelagem.\n\nSELECT projeta colunas, WHERE filtra linhas e GROUP BY reúne grupos para agregação. HAVING filtra os grupos resultantes. INNER JOIN retorna correspondências, LEFT JOIN preserva linhas da esquerda e RIGHT JOIN preserva as da direita.\n\nINSERT, UPDATE e DELETE modificam dados. Uma subconsulta pode produzir um conjunto usado por outra consulta. Antes de alterar registros, confira quais linhas correspondem ao filtro.\n\n```sql\nINSERT INTO Cliente (Id, Nome) VALUES (1, 'Ana');\nINSERT INTO Pedido (Id, ClienteId, Total) VALUES (1, 1, 80);\nSELECT c.Nome, SUM(p.Total) AS Total\nFROM Cliente c LEFT JOIN Pedido p ON p.ClienteId = c.Id\nGROUP BY c.Id, c.Nome\nHAVING SUM(p.Total) > 50;\nUPDATE Pedido SET Total = 90 WHERE Id = 1;\nDELETE FROM Pedido WHERE Id = 1;\nSELECT * FROM Pedido WHERE Total > (SELECT AVG(Total) FROM Pedido);\n```\n\n**Vídeo de apoio**\n\n[Curso Completo de SQL com SQL Server](https://www.youtube.com/watch?v=KOhd3R5kLks)\n\n**Médio** — Liste clientes com seus pedidos e compare INNER, LEFT e RIGHT JOIN em um conjunto pequeno."
  },
  {
    "id": "2A.3",
    "part": 2,
    "kind": "branch",
    "branchGroup": "2A",
    "branchStep": 2,
    "title": "Performance e confiabilidade no banco",
    "description": "Índices aceleram determinadas buscas ao oferecer estruturas de acesso adicionais",
    "trigger": "2A.2",
    "markdown": "**Ramificação 2A — SQL & Modelagem de Dados · Etapa 3 de 3**\n\n**Pré-requisito:** Consultas, filtros e junções na prática.\n\nÍndices aceleram determinadas buscas ao oferecer estruturas de acesso adicionais. Eles ocupam espaço e acrescentam trabalho a inserções e atualizações. Um plano de execução mostra como o banco pretende acessar tabelas e combinar resultados.\n\nTransações agrupam operações. ACID descreve atomicidade, consistência, isolamento e durabilidade. Uma transferência deve confirmar as duas alterações juntas ou desfazê-las em caso de falha.\n\n```sql\nCREATE INDEX IX_Pedido_Cliente ON Pedido(ClienteId);\nEXPLAIN SELECT * FROM Pedido WHERE ClienteId = 1;\nBEGIN TRANSACTION;\nUPDATE Pedido SET Total = 95 WHERE Id = 1;\nCOMMIT;\n```\n\n**Vídeo de apoio**\n\n[Curso Completo de SQL com SQL Server](https://www.youtube.com/watch?v=KOhd3R5kLks)\n\n**Projeto** — Compare o plano de uma consulta com e sem índice e explique o custo adicional de escrita. A sintaxe de EXPLAIN varia por banco.\n\n## Material original da ramificação\n\n* **Gatilho:** Logo após dominar `Join`, `GroupBy` e projeções no LINQ.\n* **O que é:** Uma linguagem declarativa (*Structured Query Language*) usada para estruturar, consultar e manipular dados em bancos de dados relacionais (PostgreSQL, SQL Server, MySQL).\n* **Para que serve:** Persistir dados com integridade e segurança fora da memória da aplicação, evitando perda de informações quando o programa fecha e permitindo buscas rápidas em milhões de registros.\n\n### Trilha do Zero ao Intermediário\n\n1. **O que é um Banco Relacional:**\n   * **Tabela** (como uma planilha/entidade), **Linha/Registro** (um objeto), **Coluna/Campo** (uma propriedade com tipo rígido: `INT`, `VARCHAR`, `DECIMAL`, `TIMESTAMP`, `UUID`).\n   * **Chave Primária (PK):** Identificador único de cada linha.\n   * **Chave Estrangeira (FK):** Coluna que referencia a PK de outra tabela, garantindo que não existam registros \"órfãos\".\n2. **Relacionamentos & Modelagem (MER/DER):**\n   * **1:1 (Um para Um):** Ex.: `Usuario` ↔ `Perfil`.\n   * **1:N (Um para Muitos):** Ex.: `Cliente` ↔ `Pedidos` (a FK fica sempre no lado N).\n   * **N:N (Muitos para Muitos):** Ex.: `Aluno` ↔ `Curso` (exige uma tabela intermediária, ex.: `Matriculas`).\n3. **Normalização Essencial:**\n   * **1FN:** Sem campos multivalorados (nunca salve `\"azul, vermelho, verde\"` numa única coluna de texto).\n   * **2FN:** Todo campo não-chave depende da chave primária inteira.\n   * **3FN:** Sem dependências transitivas (não repita o nome da cidade e estado em toda linha de pedido se já existe `ClienteId`).\n4. **CRUD em SQL e Filtros:**\n   * `INSERT INTO`, `SELECT ... FROM ... WHERE`, `UPDATE ... SET ... WHERE`, `DELETE FROM ... WHERE`. *(Nunca esqueça o `WHERE` no `UPDATE`/`DELETE`!)*\n   * Agrupamento e ordenação: `ORDER BY`, `GROUP BY`, `HAVING` (filtro *depois* do agrupamento).\n5. **Junções (JOINs) e Subqueries:**\n   * **`INNER JOIN`:** Retorna apenas registros que têm correspondência nas duas tabelas.\n   * **`LEFT JOIN`:** Retorna todos da tabela da esquerda, mesmo sem correspondência na direita (`NULL`).\n   * **`RIGHT JOIN` / `FULL JOIN`** e subconsultas com `EXISTS` / `IN`.\n6. **Índices e Transações (ACID):**\n   * **Índice:** Como o índice remissivo de um livro. Acelera drasticamente `SELECT`/`WHERE`/`JOIN`, mas deixa `INSERT`/`UPDATE` ligeiramente mais lentos porque o índice também precisa ser atualizado.\n   * **Transações (`BEGIN`, `COMMIT`, `ROLLBACK`):** Garantem **ACID** (Atomicidade, Consistência, Isolamento, Durabilidade) — ou todas as operações dão certo (ex.: debitar de A e creditar em B), ou nenhuma é aplicada.\n\n**Vídeos de apoio:**\n\n* [Curso Completo de SQL com SQL Server para Iniciantes — Bóson Treinamentos](http://www.youtube.com/watch?v=KOhd3R5kLks)\n* [Curso Completo de SQL com PostgreSQL - Do Zero ao Avançado — Stack Mobile](http://www.youtube.com/watch?v=9cAKQWodpvM)\n\n---"
  },
  {
    "id": "3.1",
    "part": 3,
    "kind": "topic",
    "title": "Síncrono vs. Assíncrono vs. Paralelo",
    "description": "Diferencie espera assíncrona e execução paralela.",
    "trigger": null,
    "markdown": "> **Objetivo da Parte 3:** Entender o que acontece por baixo dos panos quando o código espera banco de dados, disco ou requisições HTTP — e evitar os erros que derrubam APIs sob carga.\n\n---\n\n* **Síncrono:** A thread fica **bloqueada** esperando a operação terminar (desperdiça recurso enquanto espera o banco responder).\n* **Assíncrono (I/O-bound):** A thread inicia a chamada (rede, banco, arquivo) e é **devolvida ao ThreadPool** para atender outras requisições enquanto o sistema operacional aguarda a resposta. É a chave para escalabilidade em APIs web!\n* **Paralelo (CPU-bound):** Múltiplas threads/núcleos da CPU executam cálculos pesados **ao mesmo tempo** (ex.: processamento de imagem, criptografia).\n\n---\n\n**Vídeo de apoio**\n\n[Deep .NET: Writing async/await from scratch](https://www.youtube.com/watch?v=R-z2Hv-7nxk)"
  },
  {
    "id": "3.2",
    "part": 3,
    "kind": "topic",
    "title": "Task, Task<T> e ValueTask<T>",
    "description": "Entenda Task, ValueTask e o fluxo de async e await.",
    "trigger": null,
    "markdown": "* **`async` e `await`:** Não criam uma nova thread! Por baixo dos panos, o compilador transforma seu método em uma **State Machine** (máquina de estados) que salva o ponto onde parou e retoma quando a `Task` termina.\n* **`Task` / `Task<T>`:** Representa uma operação futura (com ou sem retorno). Evite `async void` (exceto em event handlers), pois exceções não podem ser capturadas corretamente.\n* **`ValueTask<T>`:** Uma alternativa em `struct` que evita alocar memória no Heap quando o resultado costuma estar disponível imediatamente (ex.: leitura de cache).\n\n**Vídeos de apoio:**\n\n* [Async/Await no C# | Como melhorar a performance do seu código? — Giaretta](http://www.youtube.com/watch?v=_rvVFgRWSX4)\n* [Deep .NET: Writing async/await from scratch in C# (EN) — dotnet](http://www.youtube.com/watch?v=R-z2Hv-7nxk)\n\n---\n\n## Aprofundamento prático\n\n**Pré-requisito:** 3.1.\n\nO compilador transforma um método async em uma máquina de estados. Quando um await encontra uma operação incompleta, o método pode devolver o controle ao chamador e retomar após a conclusão. Uma Task representa a operação e seu resultado eventual.\n\nValueTask pode reduzir algumas alocações em caminhos que concluem sincronicamente, mas acrescenta restrições de uso. Prefira Task até medir uma necessidade específica.\n\n```csharp\nstatic async Task<int> DobrarAsync(Task<int> entrada)\n{\n    int valor = await entrada;\n    return valor * 2;\n}\nvar resultado = await DobrarAsync(Task.FromResult(4));\n```\n\n**Médio** — Desenhe a sequência de execução de um método com dois awaits."
  },
  {
    "id": "3.3",
    "part": 3,
    "kind": "topic",
    "title": "CancellationToken",
    "description": "Propague o cancelamento de operações assíncronas.",
    "trigger": null,
    "markdown": "Se o usuário fecha o navegador ou cancela uma requisição HTTP demorada, seu servidor não deveria continuar gastando CPU e banco de dados à toa. O `CancellationToken` propaga esse sinal de cancelamento cooperativo por toda a cadeia `async/await` (inclusive para o EF Core e `HttpClient`).\n\n---\n\n**Vídeo de apoio**\n\n[Cancellation Token in .NET](https://www.youtube.com/watch?v=39gIPekzpjs)"
  },
  {
    "id": "3.4",
    "part": 3,
    "kind": "topic",
    "title": "Concorrência e Thread-Safety",
    "description": "Coordene tarefas concorrentes e o acesso ao estado.",
    "trigger": null,
    "markdown": "* **`Task.WhenAll`:** Dispara várias tarefas independentes em paralelo e aguarda **todas** terminarem (tempo total = a mais lenta, não a soma de todas).\n* **`Task.WhenAny`:** Continua assim que a **primeira** terminar (útil para *timeouts* ou *fallback*).\n* **Deadlocks comuns:** Nunca chame `.Result` ou `.Wait()` em código assíncrono em aplicações com contexto de sincronização. Use sempre *async all the way*.\n* **Thread-Safety:** Coleções comuns (`List<T>`, `Dictionary<TKey, TValue>`) **não** são seguras para escrita simultânea por várias threads. Para concorrência use `ConcurrentDictionary<TKey, TValue>`, `lock` (código síncrono) ou `SemaphoreSlim` (código assíncrono).\n\n---\n\n**Vídeo de apoio**\n\n[C# Lock Multithreading](https://www.youtube.com/watch?v=Y8Go3c-brcg)"
  },
  {
    "id": "3.5",
    "part": 3,
    "kind": "topic",
    "title": "Noções de Memória & Garbage Collector (GC)",
    "description": "Conheça a coleta de lixo e o uso de memória.",
    "trigger": null,
    "markdown": "O **Garbage Collector** libera automaticamente objetos que não têm mais referências no Heap, dividindo-os em 3 gerações:\n\n* **Gen 0:** Objetos recém-criados e curtos (coletados rápido e frequentemente).\n* **Gen 1:** Sobreviveram a uma coleta da Gen 0 (zona de transição).\n* **Gen 2:** Objetos de vida longa e objetos grandes (LOH). Coletas aqui são mais caras.\n* **`IDisposable` e `using`:** Recursos *não gerenciados* (conexões de banco, streams de arquivo, sockets HTTP) não dependem só do GC — devem ser liberados explicitamente com `using var stream = ...;`.\n\n---\n\n**Vídeo de apoio**\n\n[Garbage Collection in C#](https://www.youtube.com/watch?v=oD63kPXM9ow)"
  },
  {
    "id": "3.6",
    "part": 3,
    "kind": "topic",
    "title": "Introdução a Span<T> e Memory<T>",
    "description": "Manipule regiões de memória com Span e Memory.",
    "trigger": null,
    "markdown": "Manipular strings com `Substring()` cria várias cópias novas na memória (alocações no Heap). `Span<T>` (Stack) e `Memory<T>` (compatível com `async/await`) permitem criar \"janelas\" (fatias) sobre um bloco de memória já existente **sem alocar nada novo**.\n\n---\n\n## Exercícios & Projeto — Parte 3\n\n* **Fácil 1:** Crie um método assíncrono que simule 3 chamadas de I/O de 2 segundos cada (`Task.Delay`). Meça o tempo com `Stopwatch` executando sequencialmente (`await` um por um) e depois com `Task.WhenAll`.\n* **Fácil 2:** Implemente um loop assíncrono que aceita um `CancellationToken` e é cancelado automaticamente após 3 segundos usando `CancellationTokenSource(TimeSpan.FromSeconds(3))`.\n* **Médio 1:** Use `SemaphoreSlim` para limitar a concorrência de 20 tarefas assíncronas simultâneas para que apenas 3 executem por vez.\n* **Médio 2:** Escreva um parser de uma string CSV grande comparando o uso de `Split`/`Substring` vs. `ReadOnlySpan<char>`.\n* **Projeto de Fechamento da Parte 3 — Downloader / Agregador Assíncrono:**\\\n  Construa uma ferramenta de console que receba uma lista de URLs (ou tarefas simuladas), baixe/processe com limite máximo de concorrência (`SemaphoreSlim`), suporte cancelamento via `Ctrl+C` (`CancellationToken`), use `ConcurrentDictionary` para registrar status/tempo de cada item e gere um resumo final.\n\n---\n\n**Vídeo de apoio**\n\nTODO: adicionar vídeo de apoio sobre Introdução a Span<T> e Memory<T>."
  },
  {
    "id": "4A",
    "part": 4,
    "kind": "branch",
    "branchGroup": "4A",
    "branchStep": 0,
    "title": "Cliente-servidor, HTTP e semântica REST",
    "description": "O cliente envia uma requisição com método, endereço e cabeçalhos",
    "trigger": "4.1",
    "markdown": "**Ramificação 4A — O que é uma API & Protocolo HTTP · Etapa 1 de 3**\n\n**Pré-requisito:** tópico 4.1.\n\nO cliente envia uma requisição com método, endereço e cabeçalhos. O servidor devolve uma resposta com status, cabeçalhos e, quando necessário, corpo. GET consulta recursos, POST normalmente cria, PUT substitui uma representação, PATCH modifica parcialmente e DELETE remove.\n\nOs códigos 2xx indicam sucesso, 3xx redirecionamento, 4xx problemas na requisição e 5xx falhas do servidor. REST organiza a interface em torno de recursos e representações.\n\n```http\nGET /pedidos/42 HTTP/1.1\nHost: localhost\nAccept: application/json\n\nHTTP/1.1 200 OK\nContent-Type: application/json\n\n{\"id\":42,\"total\":80}\n```\n\n**Vídeo de apoio**\n\n[ASP.NET com Minimal APIs e Controllers](https://www.youtube.com/watch?v=mLceZ0j5MVQ)\n\n**Fácil** — Descreva requisições e respostas para consultar e criar um pedido."
  },
  {
    "id": "4A.2",
    "part": 4,
    "kind": "branch",
    "branchGroup": "4A",
    "branchStep": 1,
    "title": "JSON, contratos e modelagem de endpoints",
    "description": "JSON representa objetos, listas e valores em texto",
    "trigger": "4A",
    "markdown": "**Ramificação 4A — O que é uma API & Protocolo HTTP · Etapa 2 de 3**\n\n**Pré-requisito:** Cliente-servidor, HTTP e semântica REST.\n\nJSON representa objetos, listas e valores em texto. Serializar converte um objeto em JSON e desserializar reconstrói um valor a partir dele. Um DTO define o contrato de entrada ou saída sem expor diretamente o modelo interno.\n\nFiltros, ordenação e paginação podem usar parâmetros de consulta. Defina limites para tamanho de página e uma ordenação estável para reduzir resultados inconsistentes.\n\n```csharp\npublic record PedidoDto(int Id, decimal Total);\n// GET /pedidos?pagina=1&tamanho=20&ordem=data\napp.MapGet(\"/pedidos\", (int pagina, int tamanho) =>\n    Results.Ok(new { pagina, tamanho, itens = Array.Empty<PedidoDto>() }));\n```\n\n**Vídeo de apoio**\n\n[ASP.NET com Minimal APIs e Controllers](https://www.youtube.com/watch?v=mLceZ0j5MVQ)\n\n**Médio** — Modele uma listagem de produtos com filtros por categoria e paginação."
  },
  {
    "id": "4A.3",
    "part": 4,
    "kind": "branch",
    "branchGroup": "4A",
    "branchStep": 2,
    "title": "Versionamento e documentação",
    "description": "Mudanças compatíveis podem evoluir um contrato existente",
    "trigger": "4A.2",
    "markdown": "**Ramificação 4A — O que é uma API & Protocolo HTTP · Etapa 3 de 3**\n\n**Pré-requisito:** JSON, contratos e modelagem de endpoints.\n\nMudanças compatíveis podem evoluir um contrato existente. Alterações que quebram clientes podem exigir uma nova versão, por exemplo no caminho da URL. Documente entradas, saídas e códigos de status com OpenAPI. Swagger UI pode apresentar essa descrição de forma interativa.\n\nUse respostas de erro consistentes para facilitar o tratamento pelo cliente, incluindo uma descrição útil da ocorrência.\n\n```csharp\napp.MapGet(\"/v1/produtos/{id:int}\", (int id) =>\n    id == 1 ? Results.Ok(new { id, nome = \"Caderno\" })\n            : Results.NotFound(new { mensagem = \"Produto não encontrado\" }));\n```\n\n**Vídeo de apoio**\n\n[ASP.NET com Minimal APIs e Controllers](https://www.youtube.com/watch?v=mLceZ0j5MVQ)\n\n**Projeto** — Descreva duas versões de um endpoint e documente seus exemplos de resposta.\n\n## Material original da ramificação\n\n* **Gatilho:** Antes de escrever o primeiro Controller ou Minimal API.\n* **O que é:** Uma interface de comunicação (*Application Programming Interface*) que define um contrato para que dois sistemas troquem dados pela rede.\n* **Para que serve:** Permitir que um front-end (React, Vue, HTML/JS), um aplicativo mobile ou outro servidor consuma regras de negócio e dados sem acessar diretamente o banco ou o código interno.\n\n### Trilha do Zero ao Intermediário\n\n1. **Modelo Cliente-Servidor:** O cliente faz uma *Request* (requisição) e o servidor devolve uma *Response* (resposta).\n2. **Verbos HTTP e Semântica REST:**\n   * `GET`: Buscar/ler dados (não altera estado).\n   * `POST`: Criar novo recurso.\n   * `PUT`: Atualizar recurso substituindo-o por completo.\n   * `PATCH`: Atualizar parcialmente.\n   * `DELETE`: Remover recurso.\n3. **Status Codes Essenciais:**\n   * **2xx (Sucesso):** `200 OK`, `201 Created`, `204 No Content`.\n   * **3xx (Redirecionamento):** `301`, `304`.\n   * **4xx (Erro do Cliente):** `400 Bad Request`, `401 Unauthorized`, `403 Forbidden`, `404 Not Found`, `409 Conflict`, `422 Unprocessable Entity`.\n   * **5xx (Erro do Servidor):** `500 Internal Server Error`, `503 Service Unavailable`.\n4. **Headers e JSON:** Cabeçalhos carregam metadados (`Authorization`, `Content-Type: application/json`). O corpo (Body) geralmente trafega em **JSON**.\n5. **Versionamento, Paginação e OpenAPI/Swagger:** Nunca devolva 100.000 registros de uma vez; use `page` e `pageSize`. Documente a API automaticamente com Swagger / OpenAPI.\n\n---"
  },
  {
    "id": "4.1",
    "part": 4,
    "kind": "topic",
    "title": "Ciclo de Vida no ASP.NET Core & Pipeline de Middlewares",
    "description": "Acompanhe o ciclo de requisições no ASP.NET Core.",
    "trigger": null,
    "markdown": "> **Objetivo da Parte 4:** Juntar toda a base da linguagem para construir serviços HTTP reais, desacoplados, validados e persistidos em banco de dados relacional.\n\n*(Antes de codar o primeiro endpoint, faça a **Ramificação 4A: API & HTTP** abaixo.)*\n\n---\n\n* **`Program.cs`:** Onde você configura o container de serviços (`builder.Services`) e o pipeline HTTP (`app.Use...`).\n* **Kestrel:** Servidor web multiplataforma ultrarrápido embutido no ASP.NET Core.\n* **Middlewares:** São camadas pelas quais **toda requisição passa na ida e na volta** (ex.: logging → tratamento global de erros → HTTPS → CORS → autenticação → autorização → endpoint). A **ordem** em que você registra os middlewares importa!\n\n---\n\n**Vídeo de apoio**\n\n[How to use Middleware in ASP.NET Core](https://www.youtube.com/watch?v=iR_PNKtJENE)"
  },
  {
    "id": "4.2",
    "part": 4,
    "kind": "topic",
    "title": "Injeção de Dependência (DI) e Tempos de Vida",
    "description": "Registre serviços e escolha seus tempos de vida.",
    "trigger": null,
    "markdown": "O ASP.NET Core já traz um container de DI nativo. Você registra a interface e a implementação em `Program.cs`, e o framework injeta automaticamente no construtor:\n\n* **`Transient` (`AddTransient`):** Cria uma **nova instância toda vez** que alguém pede. Bom para serviços leves e sem estado.\n* **`Scoped` (`AddScoped`):** Cria **uma instância por requisição HTTP**. É o padrão para `DbContext` e repositórios.\n* **`Singleton` (`AddSingleton`):** Cria **uma única instância para toda a vida da aplicação**. Cuidado: nunca injete um serviço `Scoped` dentro de um `Singleton` (*captive dependency*).\n\n---\n\n## Aprofundamento prático\n\n**Pré-requisito:** 4.1.\n\nA injeção de dependência cria serviços a partir dos registros do contêiner. Transient cria uma instância a cada resolução, Scoped compartilha uma instância no escopo da requisição e Singleton reutiliza uma instância durante a vida do contêiner.\n\nEscolha o tempo de vida conforme o estado do serviço. Um serviço de vida longa não deve capturar diretamente um serviço de escopo menor.\n\n```csharp\nbuilder.Services.AddTransient<IFormatador, Formatador>();\nbuilder.Services.AddScoped<IPedidoService, PedidoService>();\nbuilder.Services.AddSingleton<IRelogio, Relogio>();\n```\n\n**Médio** — Registre três serviços e compare suas identidades em duas requisições.\n\n**Vídeo de apoio**\n\n[ASP.NET Dependency Injection Lifetimes](https://www.youtube.com/watch?v=zcCPBtvHBFk)"
  },
  {
    "id": "4.3",
    "part": 4,
    "kind": "topic",
    "title": "Controllers vs. Minimal APIs, DTOs e Validação",
    "description": "Organize endpoints, DTOs e validação de dados.",
    "trigger": null,
    "markdown": "* **Controllers:** Abordagem clássica orientada a classes (`[ApiController]`), excelente para organizar APIs grandes com filtros e convenções.\n* **Minimal APIs:** Abordagem moderna e enxuta (`app.MapGet(...)`), com menor boilerplate e excelente performance.\n* **DTOs (Data Transfer Objects):** Nunca exponha sua entidade de banco diretamente na API! Use `Request` e `Response` DTOs (geralmente `record`) para evitar *over-posting* e vazamento de dados sensíveis (como hash de senha).\n* **Validação:** Valide entradas na borda com **Data Annotations** ou **FluentValidation**.\n\n---\n\n**Vídeo de apoio**\n\n[ASP.NET com Minimal APIs e Controllers](https://www.youtube.com/watch?v=mLceZ0j5MVQ)"
  },
  {
    "id": "4.4",
    "part": 4,
    "kind": "topic",
    "title": "Configuração e Ambientes",
    "description": "Organize configurações para diferentes ambientes.",
    "trigger": null,
    "markdown": "* **`appsettings.json` e `appsettings.Development.json`:** Configurações hierárquicas.\n* **Padrão `IOptions<T>`:** Faz binding fortemente tipado de uma seção JSON para uma classe C#.\n* **Segredos:** **Nunca** commite senhas ou chaves no Git! Use `dotnet user-secrets` em desenvolvimento e variáveis de ambiente / cofre de segredos em produção.\n\n---\n\n**Vídeo de apoio**\n\n[ASP.NET Core – Environments Configuration](https://www.youtube.com/watch?v=Q7kFk2KR_ok)"
  },
  {
    "id": "4.5",
    "part": 4,
    "kind": "topic",
    "title": "Entity Framework Core (EF Core)",
    "description": "Mapeie entidades e consulte dados com EF Core.",
    "trigger": null,
    "markdown": "O EF Core é o ORM (Object-Relational Mapper) oficial do .NET: ele traduz suas classes C# e consultas LINQ em tabelas e SQL.\n\n* **`DbContext` e `DbSet<T>`:** Representam a sessão com o banco e suas tabelas.\n* **Code-First e Migrations:** Você modela as classes C#, configura chaves/relacionamentos/índices via **Fluent API** (`OnModelCreating`), e gera o script de banco com `dotnet ef migrations add Nome` e `dotnet ef database update`.\n* **`AsNoTracking()`:** Em consultas **somente leitura**, desligue o rastreamento de mudanças para economizar memória e CPU.\n* **Carregamento e o Problema `N+1`:** Use `.Include()` (*Eager Loading*) para trazer relacionamentos em uma única consulta SQL, evitando fazer 1 query para listar pedidos e mais N queries dentro de um loop.\n\n**Vídeos de apoio:**\n\n* [Como fazer uma API com ASP.NET, EF Core e SQLite — balta](http://www.youtube.com/watch?v=QzCSN9wN4JA)\n* [Curso Completo | WEB API com .NET e SQL Server | CRUD + Repository Pattern — Crislaine D'Paula](http://www.youtube.com/watch?v=bnAuqSgmTyc)\n* [\\[CRUD\\] Como fazer uma API com C# .NET, EF Core e MySQL — Gustavo Caetano](http://www.youtube.com/watch?v=iUAMr_ZF4qQ)\n\n---\n\n## Aprofundamento prático\n\n**Pré-requisito:** 4.2 e 2.3.\n\nUma migration registra mudanças no modelo como operações versionadas de esquema. Ao alterar uma entidade, gere a migration e examine as operações antes de aplicá-las.\n\nO problema N+1 aparece quando uma consulta inicial é seguida por uma consulta para cada elemento. Projeções e carregamento explícito de relações podem reduzir viagens ao banco. Compare o SQL e o número de consultas em cada abordagem.\n\n```bash\n// No terminal\ndotnet ef migrations add AdicionarPedidos\ndotnet ef database update\n```\n\n**Médio** — Modele clientes e pedidos, crie uma migration e compare uma projeção com carregamento de relações."
  },
  {
    "id": "4.6",
    "part": 4,
    "kind": "topic",
    "title": "Tratamento Global de Erros (IExceptionHandler & ProblemDetails)",
    "description": "Centralize falhas com IExceptionHandler e ProblemDetails.",
    "trigger": null,
    "markdown": "Em vez de espalhar `try/catch` em todos os endpoints, centralize o tratamento usando `IExceptionHandler` (.NET 8+) e devolva sempre o formato padronizado **RFC 7807 (`ProblemDetails`)** com `type`, `title`, `status` e `detail` (nunca vaze stack trace em produção!).\n\n---\n\n**Vídeo de apoio**\n\n[Global Exception Handling using IExceptionHandler](https://www.youtube.com/watch?v=bEYlNuwTSms)"
  },
  {
    "id": "4.7",
    "part": 4,
    "kind": "topic",
    "title": "Consumo de APIs Externas (HttpClientFactory)",
    "description": "Consuma serviços externos com HttpClientFactory.",
    "trigger": null,
    "markdown": "Nunca instancie `new HttpClient()` dentro de um `using` a cada requisição (isso causa *socket exhaustion*). Registre clientes tipados ou nomeados usando `builder.Services.AddHttpClient(...)` e combine com políticas de resiliência (retry, timeout, circuit breaker).\n\n---\n\n## Exercícios & Projeto — Parte 4\n\n* **Fácil 1:** Crie uma Minimal API de **Lista de Tarefas (To-Do)** com CRUD completo em memória usando DTOs (`record`) e status codes REST corretos (`201 Created`, `404 Not Found`, `204 No Content`).\n* **Fácil 2:** Adicione validação de entrada (ex.: título obrigatório, tamanho mínimo/máximo) e um middleware simples que registre no console o método, rota e tempo em ms de cada requisição.\n* **Médio 1:** Evolua o CRUD para usar **EF Core + SQLite ou PostgreSQL**, configurando relacionamentos `1:N` (Categoria ↔ Tarefas) via Fluent API e aplicando Migrations.\n* **Médio 2:** Adicione paginação (`page`, `pageSize`), filtros por query string, `AsNoTracking()` nas listagens e tratamento global de erros com `ProblemDetails`.\n* **Projeto de Fechamento da Parte 4 — API de Gestão Financeira Pessoal:**\\\n  Construa uma Web API completa (usuários, contas/carteiras, categorias e lançamentos de receita/despesa) com EF Core, DTOs, FluentValidation, `ProblemDetails`, paginação, autenticação JWT (após a Ramificação 4B), testes unitários dos serviços (após 4C) e rodando em container com `docker-compose` (após 4D).\n\n---\n\n**Vídeo de apoio**\n\n[HttpClient & IHttpClientFactory Tutorial](https://www.youtube.com/watch?v=B_4X3ltGCbY)"
  },
  {
    "id": "4B",
    "part": 4,
    "kind": "branch",
    "title": "Autenticação, Autorização & JWT",
    "description": "Conheça autenticação, autorização e tokens JWT.",
    "trigger": "4.3",
    "markdown": "* **Gatilho:** Assim que a primeira API com cadastro de usuários estiver funcionando.\n* **O que é:** Autenticação é provar **quem você é**; Autorização é definir **o que você pode acessar**. O **JWT (JSON Web Token)** é um token compacto e assinado digitalmente que carrega essas informações.\n* **Para que serve:** Proteger rotas privadas em APIs *stateless* (onde o servidor não precisa guardar sessões de usuários na memória).\n\n### Trilha do Zero ao Intermediário\n\n1. **401 vs. 403:**\n   * `401 Unauthorized`: não autenticado (sem token ou token inválido/expirado).\n   * `403 Forbidden`: autenticado, mas sem permissão/role para aquele recurso.\n2. **Senhas Seguras:** **Nunca** salve senha em texto puro ou MD5/SHA1 simples. Use hash adaptativo com salt (BCrypt, Argon2 ou ASP.NET Core Identity).\n3. **Anatomia de um JWT (`Header.Payload.Signature`):**\n   * **Header:** algoritmo de assinatura (ex.: `HS256`).\n   * **Payload:** *Claims* (ex.: `sub`, `email`, `role`, `exp`). **Atenção:** o payload é apenas Base64, **não é criptografado** — nunca coloque senha ou dados secretos lá dentro!\n   * **Signature:** garante que ninguém adulterou o token usando a chave secreta do servidor.\n4. **Access Token & Refresh Token:** Access Token tem vida curta (ex.: 15 min) e vai no header `Authorization: Bearer <token>`. Refresh Token permite renovar o acesso sem pedir login toda hora.\n5. **Roles e Policies no ASP.NET Core:** `[Authorize(Roles = \"Admin\")]` e políticas baseadas em claims.\n6. **Segurança Básica:** CORS restrito às origens corretas, HTTPS obrigatório e queries parametrizadas (EF Core já protege contra SQL Injection por padrão).\n\n**Vídeos de apoio:**\n\n* [A forma MAIS FÁCIL de criar Tokens JWT no ASP.NET — balta](http://www.youtube.com/watch?v=-eGSRK7z8-w)\n* [Autenticação JWT | Tudo o que você precisa saber — Café com Bug](http://www.youtube.com/watch?v=dglEyFdOUKM)\n* [ASP.NET - Autenticação e Autorização com Bearer e Token JWT — balta](http://www.youtube.com/watch?v=vAUXU0YIWlU)\n\n---",
    "branchGroup": "4B",
    "branchStep": 0
  },
  {
    "id": "4C",
    "part": 4,
    "kind": "branch",
    "branchGroup": "4C",
    "branchStep": 0,
    "title": "Por que testar e Pirâmide de Testes",
    "description": "Testes unitários verificam unidades pequenas com poucas dependências",
    "trigger": "4.6",
    "markdown": "**Ramificação 4C — Testes Automatizados (xUnit & Moq) · Etapa 1 de 3**\n\n**Pré-requisito:** tópico 4.6.\n\nTestes unitários verificam unidades pequenas com poucas dependências. Testes de integração exercitam componentes juntos, enquanto testes ponta a ponta observam fluxos completos. A pirâmide sugere muitos testes rápidos e menos testes amplos.\n\nNo padrão AAA, organize os dados, execute a ação e verifique o resultado. xUnit usa Fact para um caso e Theory com InlineData para vários conjuntos de entrada.\n\n```csharp\n[Theory]\n[InlineData(2, 3, 5)]\n[InlineData(0, 4, 4)]\npublic void Soma_RetornaTotal(int a, int b, int esperado)\n{\n    var resultado = a + b;\n    Assert.Equal(esperado, resultado);\n}\n```\n\n**Vídeo de apoio**\n\n[How to use Moq to mock xUnit tests](https://www.youtube.com/watch?v=NEtEmHgJBDQ)\n\n**Fácil** — Escreva testes para uma função que calcula o total de uma compra."
  },
  {
    "id": "4C.2",
    "part": 4,
    "kind": "branch",
    "branchGroup": "4C",
    "branchStep": 1,
    "title": "Isolamento com Test Doubles",
    "description": "Um stub fornece respostas predefinidas, um fake implementa comportamento simplificado e um mock permite verifi",
    "trigger": "4C",
    "markdown": "**Ramificação 4C — Testes Automatizados (xUnit & Moq) · Etapa 2 de 3**\n\n**Pré-requisito:** Por que testar e Pirâmide de Testes.\n\nUm stub fornece respostas predefinidas, um fake implementa comportamento simplificado e um mock permite verificar interações. Interfaces e injeção de dependência permitem substituir colaboradores durante um teste.\n\nEm Moq, Setup define o retorno de uma chamada e Verify verifica se uma interação ocorreu. NSubstitute oferece uma sintaxe alternativa para criar substitutos.\n\n```csharp\npublic interface IPreco { decimal Buscar(int id); }\n[Fact]\npublic void Consulta_UsaPreco()\n{\n    var preco = new Mock<IPreco>();\n    preco.Setup(p => p.Buscar(1)).Returns(12m);\n    Assert.Equal(12m, preco.Object.Buscar(1));\n    preco.Verify(p => p.Buscar(1), Times.Once);\n}\n```\n\n**Vídeo de apoio**\n\n[How to use Moq to mock xUnit tests](https://www.youtube.com/watch?v=NEtEmHgJBDQ)\n\n**Médio** — Teste um serviço de pedidos substituindo o repositório por um mock."
  },
  {
    "id": "4C.3",
    "part": 4,
    "kind": "branch",
    "branchGroup": "4C",
    "branchStep": 2,
    "title": "Casos de borda e testes de integração",
    "description": "Casos de borda incluem valores vazios, nulos quando aceitos e limites numéricos",
    "trigger": "4C.2",
    "markdown": "**Ramificação 4C — Testes Automatizados (xUnit & Moq) · Etapa 3 de 3**\n\n**Pré-requisito:** Isolamento com Test Doubles.\n\nCasos de borda incluem valores vazios, nulos quando aceitos e limites numéricos. Verifique exceções esperadas e resultados observáveis. Para testar o pipeline de uma API, WebApplicationFactory cria um servidor de teste em memória com a aplicação configurada.\n\nSepare dados de cada teste para evitar dependência da ordem de execução.\n\n```csharp\n[Fact]\npublic async Task Listagem_RetornaSucesso()\n{\n    await using var factory = new WebApplicationFactory<Program>();\n    using var client = factory.CreateClient();\n    var response = await client.GetAsync(\"/produtos\");\n    response.EnsureSuccessStatusCode();\n}\n```\n\n**Vídeo de apoio**\n\n[How to use Moq to mock xUnit tests](https://www.youtube.com/watch?v=NEtEmHgJBDQ)\n\n**Projeto** — Crie testes de integração para uma listagem vazia e para um produto inexistente.\n\n## Material original da ramificação\n\n* **Gatilho:** Logo após entender Interfaces e Injeção de Dependência (DI).\n* **O que é:** Código escrito especificamente para testar e validar automaticamente as regras do seu sistema.\n* **Para que serve:** Permitir refatorar e evoluir o projeto com confiança, garantindo que mudanças novas não quebrem comportamentos antigos.\n\n### Trilha do Zero ao Intermediário\n\n1. **Pirâmide de Testes:**\n   * **Unitários (Base):** rápidos, isolados (sem banco/rede real), testam uma classe/método por vez.\n   * **Integração (Meio):** testam camadas conversando juntas (ex.: endpoint + pipeline + banco de teste).\n   * **E2E (Topo):** testam o fluxo completo pela perspectiva do usuário.\n2. **Padrão AAA com xUnit:**\n   * **Arrange** (preparar dados/mocks), **Act** (executar a ação), **Assert** (validar o resultado).\n   * `[Fact]` para teste único; `[Theory]` + `[InlineData]` para testar vários cenários com o mesmo código.\n3. **Mocks e Test Doubles (Moq / NSubstitute):** Como sua classe depende de interfaces (`IUsuarioRepositorio`), você pode simular o comportamento do banco em memória para testar cenários de sucesso, erro e exceção.\n4. **Testes de Integração com `WebApplicationFactory`:** Permite subir sua API ASP.NET Core em memória dentro do teste e fazer chamadas HTTP reais com `HttpClient`.\n\n**Vídeos de apoio:**\n\n* [Exemplo de testes unitários (TDD) com C#, .NET, Moq e xUnit — Vitor Araújo Alcântara](http://www.youtube.com/watch?v=gky4OuHKNd8)\n* [Unit Test - testes unitários .NET — Pub Dev](http://www.youtube.com/watch?v=HkAFMxpE964)\n\n---"
  },
  {
    "id": "4D",
    "part": 4,
    "kind": "branch",
    "branchGroup": "4D",
    "branchStep": 0,
    "title": "O que é Docker e como funciona do zero",
    "description": "Uma imagem reúne camadas com a aplicação e seu ambiente de execução",
    "trigger": "4.7",
    "markdown": "**Ramificação 4D — Docker & Containerização · Etapa 1 de 3**\n\n**Pré-requisito:** tópico 4.7.\n\nUma imagem reúne camadas com a aplicação e seu ambiente de execução. Um contêiner é uma instância dessa imagem. Contêineres compartilham o kernel do sistema hospedeiro, enquanto máquinas virtuais normalmente executam um sistema operacional próprio.\n\nVolumes mantêm dados além da vida do contêiner. Redes permitem comunicação entre serviços. Imagens tornam o ambiente de execução mais reproduzível entre máquinas.\n\n```bash\ndocker pull mcr.microsoft.com/dotnet/samples:aspnetapp\ndocker run --name exemplo -p 8080:8080 mcr.microsoft.com/dotnet/samples:aspnetapp\ndocker ps\n```\n\n**Vídeo de apoio**\n\n[Docker Tutorial for Beginners](https://www.youtube.com/watch?v=fqMOX6JJhGo)\n\n**Fácil** — Explique a diferença entre imagem, contêiner e volume usando uma aplicação de exemplo."
  },
  {
    "id": "4D.2",
    "part": 4,
    "kind": "branch",
    "branchGroup": "4D",
    "branchStep": 1,
    "title": "Mão na massa com comandos e Dockerfile",
    "description": "O Dockerfile descreve a construção de uma imagem",
    "trigger": "4D",
    "markdown": "**Ramificação 4D — Docker & Containerização · Etapa 2 de 3**\n\n**Pré-requisito:** O que é Docker e como funciona do zero.\n\nO Dockerfile descreve a construção de uma imagem. Uma construção multi-stage compila com o SDK e copia apenas os arquivos publicados para a imagem de runtime. WORKDIR define o diretório de trabalho e ENTRYPOINT inicia o processo.\n\nUse ps para listar contêineres, logs para consultar a saída, exec para executar um comando e stop para encerrar um contêiner.\n\n```dockerfile\nFROM mcr.microsoft.com/dotnet/sdk:10.0 AS build\nWORKDIR /src\nCOPY . .\nRUN dotnet publish -c Release -o /out\nFROM mcr.microsoft.com/dotnet/aspnet:10.0\nWORKDIR /app\nCOPY --from=build /out .\nENTRYPOINT [\"dotnet\", \"Api.dll\"]\n```\n\n**Vídeo de apoio**\n\n[Docker Tutorial for Beginners](https://www.youtube.com/watch?v=fqMOX6JJhGo)\n\n**Médio** — Construa a imagem da sua API, consulte os logs e encerre o contêiner. Use docker rm somente após confirmar que ele pode ser removido."
  },
  {
    "id": "4D.3",
    "part": 4,
    "kind": "branch",
    "branchGroup": "4D",
    "branchStep": 2,
    "title": "Aplicação real com Docker Compose",
    "description": "Compose descreve serviços, redes e volumes em um arquivo YAML",
    "trigger": "4D.2",
    "markdown": "**Ramificação 4D — Docker & Containerização · Etapa 3 de 3**\n\n**Pré-requisito:** Mão na massa com comandos e Dockerfile.\n\nCompose descreve serviços, redes e volumes em um arquivo YAML. Serviços na mesma rede podem usar seus nomes como endereço. Variáveis de ambiente permitem configurar a aplicação conforme o ambiente de execução.\n\nO início de um contêiner não garante que o banco já aceite conexões. A aplicação deve lidar com a disponibilidade do banco durante a inicialização.\n\n```yaml\nservices:\n  api:\n    build: .\n    ports: [\"8080:8080\"]\n    environment:\n      ASPNETCORE_ENVIRONMENT: Development\n      DatabaseHost: db\n  db:\n    image: postgres:17\n    env_file: .env\n    volumes:\n      - dados:/var/lib/postgresql/data\nvolumes:\n  dados:\n```\n\n**Vídeo de apoio**\n\n[Docker Tutorial for Beginners](https://www.youtube.com/watch?v=fqMOX6JJhGo)\n\n**Projeto** — Prepare um Compose para sua API e PostgreSQL com volume persistente. Documente as variáveis necessárias no arquivo de exemplo.\n\n## Material original da ramificação\n\n* **Gatilho:** Quando a API já precisa rodar junto com um banco de dados real (PostgreSQL/SQL Server).\n* **O que é:** Uma plataforma que empacota sua aplicação, runtime (.NET) e dependências em um pacote isolado chamado **container**.\n* **Para que serve:** Acabar com o \"na minha máquina funciona\" e subir API, banco de dados, Redis e RabbitMQ localmente com um único comando.\n\n### Trilha do Zero ao Intermediário\n\n1. **Container vs. Máquina Virtual:** A VM virtualiza um sistema operacional inteiro (pesada). O container compartilha o kernel do hospedeiro, iniciando em milissegundos e gastando pouca memória.\n2. **Conceitos Centrais:**\n   * **Imagem:** O \"molde\" somente leitura.\n   * **Container:** Uma instância em execução de uma imagem.\n   * **Volume:** Pasta persistente para não perder dados do banco quando o container parar.\n   * **Network:** Rede virtual para os containers conversarem pelo nome do serviço.\n3. **Comandos Essenciais:** `docker run`, `docker ps`, `docker logs -f`, `docker stop`, `docker rm`, `docker exec -it`.\n4. **`Dockerfile` Multi-stage para .NET:** Um estágio com o **SDK** (para compilar e publicar) e um estágio final apenas com o **ASP.NET Runtime** (imagem muito menor e mais segura).\n5. **`docker-compose.yml`:** Define múltiplos serviços (ex.: `api` + `postgres`), portas, volumes e variáveis de ambiente em um único arquivo.\n\n**Vídeos de apoio:**\n\n* [O mínimo que você precisa saber sobre Docker! — Diolinux](http://www.youtube.com/watch?v=ntbpIfS44Gw)\n* [APRENDA DOCKER DO ZERO | TUTORIAL COMPLETO — Fernanda Kipper](http://www.youtube.com/watch?v=DdoncfOdru8)\n* [Microsoft SQL Server no Docker: do Zero ao Banco Rodando — Erudio](http://www.youtube.com/watch?v=PSeIDXD8ayQ)\n\n---"
  },
  {
    "id": "5.1",
    "part": 5,
    "kind": "topic",
    "title": "Princípios SOLID na Prática",
    "description": "Aplique os cinco princípios SOLID ao design de classes.",
    "trigger": null,
    "markdown": "> **Objetivo da Parte 5:** Organizar projetos maiores sem virar código espaguete, resolver gargalos de performance e saber operar/implantar sua aplicação com qualidade de produção.\n\n---\n\n* **S — Single Responsibility:** Uma classe deve ter apenas um motivo para mudar (ex.: não misture cálculo de imposto, envio de e-mail e query SQL no mesmo serviço).\n* **O — Open/Closed:** Aberto para extensão, fechado para modificação (adicione um novo tipo de desconto criando uma nova classe que implementa `IEstrategiaDesconto`, sem alterar um `switch` gigante).\n* **L — Liskov Substitution:** Uma classe filha deve poder substituir a classe pai sem quebrar o comportamento esperado.\n* **I — Interface Segregation:** Prefira várias interfaces pequenas e coesas a uma interface gigante que obriga classes a implementar métodos que não usam.\n* **D — Dependency Inversion:** Módulos de alto nível não devem depender de detalhes de infraestrutura — ambos devem depender de abstrações (interfaces).\n\n---\n\n## Aprofundamento prático\n\n**Pré-requisito:** 1.3 e 1.4.\n\nSOLID orienta a separação de responsabilidades e o uso de contratos. Uma classe pode separar cálculo de preço e envio de notificações. Ao adicionar uma nova regra, uma estratégia pode reduzir mudanças no código que a utiliza.\n\nSubstituição exige que implementações respeitem o contrato. Interfaces pequenas atendem consumidores específicos e a inversão de dependência aproxima as regras de negócio de abstrações estáveis.\n\n```csharp\npublic interface ICalculadoraFrete { decimal Calcular(decimal peso); }\npublic class FreteFixo : ICalculadoraFrete\n{\n    public decimal Calcular(decimal peso) => 12m;\n}\n```\n\n**Médio** — Refatore um cálculo de frete para permitir duas estratégias intercambiáveis.\n\n**Vídeo de apoio**\n\n[SOLID Design Principles for .NET Developers](https://www.youtube.com/watch?v=9qvCeRt9_hM)"
  },
  {
    "id": "5.2",
    "part": 5,
    "kind": "topic",
    "title": "Design Patterns Recorrentes no .NET",
    "description": "Reconheça padrões recorrentes no ecossistema .NET.",
    "trigger": null,
    "markdown": "* **Repository & Unit of Work:** Abstraem acesso a dados e coordenação de transações.\n* **Strategy:** Troca algoritmos em tempo de execução via interface (ex.: provedores de frete/pagamento).\n* **Factory:** Centraliza criação complexa de objetos.\n* **Decorator:** Adiciona comportamento extra (ex.: logging ou cache) envolvendo uma implementação existente sem modificá-la.\n* **CQRS (Command Query Responsibility Segregation):** Separa operações que **alteram estado** (*Commands*) das que apenas **leem dados** (*Queries*), permitindo otimizar cada lado de forma independente.\n\n---\n\n**Vídeo de apoio**\n\n[Master Design Patterns & SOLID Principles in C#](https://www.youtube.com/watch?v=rylaiB2uH2A)"
  },
  {
    "id": "5.3",
    "part": 5,
    "kind": "topic",
    "title": "Background Services & Workers",
    "description": "Execute tarefas contínuas com serviços em segundo plano.",
    "trigger": null,
    "markdown": "Com `BackgroundService` (baseado em `IHostedService`), sua API pode rodar tarefas contínuas em segundo plano (ex.: limpar tokens expirados, consumir filas do RabbitMQ, gerar relatórios periódicos) sem travar requisições HTTP.\n\n---\n\n**Vídeo de apoio**\n\n[How to Work with Background Services in .NET](https://www.youtube.com/watch?v=eXoEF59NDqk)"
  },
  {
    "id": "5.4",
    "part": 5,
    "kind": "topic",
    "title": "Performance de API",
    "description": "Identifique melhorias de desempenho em APIs.",
    "trigger": null,
    "markdown": "* **Rate Limiting nativo (.NET 7+):** Protege sua API contra abuso e sobrecarga (`AddRateLimiter`).\n* **Compressão de Resposta:** Brotli / Gzip para payloads JSON grandes.\n* **Otimização EF Core:** Projeções diretas com `.Select()` (traga só as colunas que precisa), `AsNoTracking()` e índices nas colunas usadas em `WHERE`/`ORDER BY`.\n\n---\n\n## Exercícios & Projeto — Parte 5\n\n* **Fácil 1:** Refatore um bloco `if/else` de cálculo de frete (Correios, Sedex, Retirada) aplicando o padrão **Strategy** com Injeção de Dependência.\n* **Fácil 2:** Crie um `BackgroundService` que execute a cada 30 segundos, registre um log estruturado com Serilog e respeite o `stoppingToken`.\n* **Médio 1:** Adicione **Cache-Aside com Redis** (via `IDistributedCache`) em um endpoint de listagem pesada, com TTL de 5 minutos e invalidação quando um item for criado/atualizado.\n* **Médio 2:** Implemente um **Health Check** verificando conexão com Banco de Dados e Redis (`/health`).\n* **Projeto de Fechamento da Parte 5 — Plataforma de E-commerce / Pedidos (Arquitetura de Produção):**\\\n  Reestruture ou crie uma solução com **Clean Architecture** (Domain, Application, Infrastructure, Api), autenticação JWT, persistência em PostgreSQL via EF Core, cache de catálogo com **Redis**, processamento assíncrono de confirmação de pedido via **RabbitMQ** + `BackgroundService`, logs estruturados com **Serilog**, **OpenTelemetry**, testes automatizados e **pipeline CI/CD no GitHub Actions** gerando a imagem Docker.\n\n---\n\n**Vídeo de apoio**\n\n[Diagnosing ASP.NET Core Performance Issues](https://www.youtube.com/watch?v=_5T4sZHbfoQ)"
  },
  {
    "id": "5A",
    "part": 5,
    "kind": "branch",
    "branchGroup": "5A",
    "branchStep": 0,
    "title": "Arquitetura em Camadas e quando ela basta",
    "description": "Uma arquitetura em camadas separa apresentação, regras de negócio e acesso a dados",
    "trigger": "5.1",
    "markdown": "**Ramificação 5A — Arquitetura de Software (Layered, Clean & DDD) · Etapa 1 de 3**\n\n**Pré-requisito:** tópico 5.1.\n\nUma arquitetura em camadas separa apresentação, regras de negócio e acesso a dados. Controllers recebem requisições, serviços coordenam operações e repositórios encapsulam persistência. Em um CRUD pequeno, essa divisão pode ser suficiente.\n\nEvite colocar todas as regras no controller. Uma operação como calcular o total de um pedido deve poder ser compreendida e testada fora da camada HTTP.\n\n```csharp\npublic class PedidoService\n{\n    public decimal Total(IEnumerable<decimal> itens) => itens.Sum();\n}\n```\n\n**Vídeo de apoio**\n\n[Clean Architecture with ASP.NET Core](https://www.youtube.com/watch?v=yF9SwL0p0Y0)\n\n**Fácil** — Separe uma aplicação de cadastro em apresentação, serviço e dados."
  },
  {
    "id": "5A.2",
    "part": 5,
    "kind": "branch",
    "branchGroup": "5A",
    "branchStep": 1,
    "title": "Clean Architecture / Hexagonal",
    "description": "A regra de dependência aponta para o domínio e os casos de uso",
    "trigger": "5A",
    "markdown": "**Ramificação 5A — Arquitetura de Software (Layered, Clean & DDD) · Etapa 2 de 3**\n\n**Pré-requisito:** Arquitetura em Camadas e quando ela basta.\n\nA regra de dependência aponta para o domínio e os casos de uso. Interfaces definidas perto das regras permitem que a infraestrutura implemente persistência e integrações. A composição conecta as implementações na inicialização.\n\nEm uma solução .NET, projetos Domain, Application, Infrastructure e Api podem expressar essas fronteiras. Referências entre projetos devem acompanhar a direção escolhida.\n\n```csharp\npublic interface IPedidoRepository\n{\n    Task<Pedido?> BuscarAsync(int id);\n}\npublic class ConsultarPedido(IPedidoRepository repo)\n{\n    public Task<Pedido?> Executar(int id) => repo.BuscarAsync(id);\n}\n```\n\n**Vídeo de apoio**\n\n[Clean Architecture with ASP.NET Core](https://www.youtube.com/watch?v=yF9SwL0p0Y0)\n\n**Médio** — Crie uma solução com quatro projetos e identifique as referências permitidas entre eles."
  },
  {
    "id": "5A.3",
    "part": 5,
    "kind": "branch",
    "branchGroup": "5A",
    "branchStep": 2,
    "title": "Noções práticas de DDD",
    "description": "DDD organiza o modelo em torno dos conceitos do negócio",
    "trigger": "5A.2",
    "markdown": "**Ramificação 5A — Arquitetura de Software (Layered, Clean & DDD) · Etapa 3 de 3**\n\n**Pré-requisito:** Clean Architecture / Hexagonal.\n\nDDD organiza o modelo em torno dos conceitos do negócio. Entidades mantêm identidade ao longo do tempo, enquanto Value Objects são comparados por seus valores. Um agregado reúne elementos cuja consistência é protegida por uma raiz.\n\nBounded Contexts delimitam onde um modelo e sua linguagem têm significado. O domínio pode expressar regras sem depender dos detalhes de persistência.\n\n```csharp\npublic record Dinheiro(decimal Valor);\npublic class Pedido\n{\n    private readonly List<decimal> _itens = [];\n    public decimal Total => _itens.Sum();\n    public void Adicionar(decimal valor)\n    {\n        if (valor <= 0) throw new ArgumentException();\n        _itens.Add(valor);\n    }\n}\n```\n\n**Vídeo de apoio**\n\n[Clean Architecture with ASP.NET Core](https://www.youtube.com/watch?v=yF9SwL0p0Y0)\n\n**Projeto** — Modele um pedido como agregado e descreva suas invariantes e limites de contexto.\n\n## Material original da ramificação\n\n* **Gatilho:** Quando a API da Parte 4 começar a misturar regras de negócio, Controllers e EF Core no mesmo lugar.\n* **O que é:** A organização de projetos, camadas e regras de dependência dentro de uma solução.\n* **Para que serve:** Manter o sistema fácil de testar, entender e evoluir conforme cresce.\n\n### Trilha do Zero ao Intermediário\n\n1. **Arquitetura em Camadas (N-Tier):** Presentation → Business/Service → Data/Repository. Simples e suficiente para muitos CRUDs.\n2. **Clean Architecture / Hexagonal:** A regra de ouro é que as **dependências apontam sempre para o centro (Domínio)**. O domínio não conhece EF Core, ASP.NET ou HTTP.\n3. **Noções de DDD (Domain-Driven Design):**\n   * **Entidades Ricas:** Comportamento e validação moram dentro da entidade, não em serviços anêmicos.\n   * **Value Objects:** Tipos imutáveis definidos pelo valor (ex.: `Email`, `Cpf`, `Dinheiro`).\n   * **Aggregates e Bounded Contexts:** Delimitar fronteiras de consistência e contexto no negócio.\n\n**Vídeos de apoio:**\n\n* [Clean Architecture (Arquitetura Limpa) — Código Fonte TV](http://www.youtube.com/watch?v=ow8UUjS5vzU)\n* [Descomplicando Clean Architecture — Fernanda Kipper](http://www.youtube.com/watch?v=zcDKQqFmjEA)\n* [.NET - Usando a Clean Architecture - I — Jose Carlos Macoratti](http://www.youtube.com/watch?v=luyGoZa9is4)\n\n---"
  },
  {
    "id": "5B",
    "part": 5,
    "kind": "branch",
    "branchGroup": "5B",
    "branchStep": 0,
    "title": "Caching com Redis",
    "description": "Cache em memória pertence a uma instância",
    "trigger": "5.3",
    "markdown": "**Ramificação 5B — Caching (Redis) & Mensageria (RabbitMQ) · Etapa 1 de 3**\n\n**Pré-requisito:** tópico 5.3.\n\nCache em memória pertence a uma instância. Cache distribuído permite que várias instâncias compartilhem valores. TTL define a duração de uma entrada. No padrão Cache-Aside, a aplicação procura no cache e consulta a origem quando não encontra o valor.\n\nApós uma atualização, invalide ou atualize a entrada correspondente. IDistributedCache oferece uma interface para cache distribuído no .NET.\n\n```csharp\nvar json = await cache.GetStringAsync(\"produto:1\");\nif (json is null)\n{\n    json = await BuscarProdutoJsonAsync(1);\n    await cache.SetStringAsync(\"produto:1\", json,\n        new DistributedCacheEntryOptions {\n            AbsoluteExpirationRelativeToNow = TimeSpan.FromMinutes(5)\n        });\n}\n```\n\n**Vídeo de apoio**\n\n[ASP.NET Core Distributed Caching – Redis](https://www.youtube.com/watch?v=4Br-QnBo6Yw)\n\n**Fácil** — Implemente Cache-Aside para um catálogo e observe o comportamento após a expiração."
  },
  {
    "id": "5B.2",
    "part": 5,
    "kind": "branch",
    "branchGroup": "5B",
    "branchStep": 1,
    "title": "Mensageria com RabbitMQ",
    "description": "Na comunicação síncrona, o emissor espera uma resposta",
    "trigger": "5B",
    "markdown": "**Ramificação 5B — Caching (Redis) & Mensageria (RabbitMQ) · Etapa 2 de 3**\n\n**Pré-requisito:** Caching com Redis.\n\nNa comunicação síncrona, o emissor espera uma resposta. Na assíncrona, um produtor publica uma mensagem que um consumidor processa posteriormente. Exchanges roteiam mensagens para filas conforme as regras de ligação.\n\nUma confirmação de processamento permite ao broker saber que uma entrega foi concluída. Filas ajudam a absorver picos de trabalho.\n\n```csharp\n// Exemplo conceitual com MassTransit\npublic record PedidoCriado(int PedidoId);\nawait publishEndpoint.Publish(new PedidoCriado(42));\n```\n\n**Vídeo de apoio**\n\n[An introduction to MassTransit using RabbitMQ](https://www.youtube.com/watch?v=1IF4uu0ptk4)\n\n**Médio** — Modele o fluxo de confirmação de um pedido com produtor e consumidor."
  },
  {
    "id": "5B.3",
    "part": 5,
    "kind": "branch",
    "branchGroup": "5B",
    "branchStep": 2,
    "title": "Confiabilidade em filas",
    "description": "Falhas temporárias podem justificar novas tentativas com intervalo",
    "trigger": "5B.2",
    "markdown": "**Ramificação 5B — Caching (Redis) & Mensageria (RabbitMQ) · Etapa 3 de 3**\n\n**Pré-requisito:** Mensageria com RabbitMQ.\n\nFalhas temporárias podem justificar novas tentativas com intervalo. Mensagens que continuam falhando podem seguir para uma fila de erros para análise. Idempotência significa que processar a mesma mensagem mais de uma vez produz o mesmo efeito esperado.\n\nCom MassTransit, consumidores podem registrar o identificador de uma operação já processada para evitar duplicar seus efeitos.\n\n```csharp\npublic record PedidoCriado(int PedidoId);\npublic class PedidoConsumer : IConsumer<PedidoCriado>\n{\n    public Task Consume(ConsumeContext<PedidoCriado> context)\n    {\n        Console.WriteLine(context.Message.PedidoId);\n        return Task.CompletedTask;\n    }\n}\n```\n\n**Vídeo de apoio**\n\n[An introduction to MassTransit using RabbitMQ](https://www.youtube.com/watch?v=1IF4uu0ptk4)\n\n**Projeto** — Projete um consumidor que reconheça mensagens repetidas e descreva o destino de falhas persistentes.\n\n## Material original da ramificação\n\n* **Gatilho:** Quando houver consultas repetitivas pesadas ou processos demorados que não precisam travar a resposta HTTP.\n* **O que é:** **Redis** é um armazenamento chave-valor em memória ultrarrápido; **RabbitMQ** é um *message broker* que trafega mensagens por filas entre serviços.\n* **Para que serve:** Redis alivia o banco de dados e acelera leituras; RabbitMQ desacopla tarefas demoradas (e-mails, pagamentos, integrações) e aumenta a resiliência do sistema.\n\n### Trilha do Zero ao Intermediário\n\n1. **Caching:** *In-Memory Cache* (local na instância) vs. *Distributed Cache* (Redis compartilhado entre várias instâncias).\n2. **Padrão Cache-Aside & TTL:** Checa o cache → se der *miss*, busca no banco → salva no cache com expiração (TTL) → devolve.\n3. **Mensageria:** Conceitos de **Producer** (quem publica), **Exchange** (roteador), **Queue** (fila) e **Consumer** (quem processa).\n4. **Resiliência:** *Retries*, **Dead-Letter Queue (DLQ)** para mensagens que falharam repetidamente e **idempotência** (processar a mesma mensagem duas vezes não pode duplicar cobrança).\n5. **Integração no .NET:** `StackExchange.Redis` / `IDistributedCache` e `MassTransit` (abstração muito popular para RabbitMQ).\n\n**Vídeos de apoio:**\n\n* [ASP.NET Core e Redis: cache distribuído — Luis Felipe (LuisDev)](http://www.youtube.com/watch?v=9z3vHqrbuM0)\n* [Como funciona o RabbitMQ — Full Cycle](http://www.youtube.com/watch?v=2YWHtbZJ0QI)\n\n---"
  },
  {
    "id": "5C",
    "part": 5,
    "kind": "branch",
    "branchGroup": "5C",
    "branchStep": 0,
    "title": "Os 3 pilares e Logs estruturados",
    "description": "Logs registram eventos, métricas agregam medidas e traces descrevem o caminho de uma operação",
    "trigger": "5.4",
    "markdown": "**Ramificação 5C — Observabilidade (Logs, Métricas & Health Checks) · Etapa 1 de 3**\n\n**Pré-requisito:** tópico 5.4.\n\nLogs registram eventos, métricas agregam medidas e traces descrevem o caminho de uma operação. Logs estruturados registram propriedades consultáveis junto à mensagem. Níveis como Information e Warning ajudam a selecionar eventos relevantes.\n\nSerilog integra mensagens estruturadas ao ecossistema .NET. Um identificador de correlação ajuda a relacionar eventos da mesma operação.\n\n```csharp\nlogger.LogInformation(\"Pedido {PedidoId} criado em {DuracaoMs} ms\",\n    pedidoId, duracaoMs);\n```\n\n**Vídeo de apoio**\n\n[A practical introduction to OpenTelemetry for .NET](https://www.youtube.com/watch?v=HrRrJ5wTtdk)\n\n**Fácil** — Registre eventos de criação de pedidos com propriedades estruturadas."
  },
  {
    "id": "5C.2",
    "part": 5,
    "kind": "branch",
    "branchGroup": "5C",
    "branchStep": 1,
    "title": "Health Checks no ASP.NET Core",
    "description": "Health checks representam o estado de componentes da aplicação",
    "trigger": "5C",
    "markdown": "**Ramificação 5C — Observabilidade (Logs, Métricas & Health Checks) · Etapa 2 de 3**\n\n**Pré-requisito:** Os 3 pilares e Logs estruturados.\n\nHealth checks representam o estado de componentes da aplicação. Uma verificação de prontidão pode considerar dependências necessárias para atender requisições. Uma verificação de vivacidade indica se o processo continua funcionando.\n\nO ASP.NET Core permite registrar verificações e expor um endpoint que agrega os resultados.\n\n```csharp\nbuilder.Services.AddHealthChecks();\nvar app = builder.Build();\napp.MapHealthChecks(\"/health\");\napp.Run();\n```\n\n**Vídeo de apoio**\n\n[A practical introduction to OpenTelemetry for .NET](https://www.youtube.com/watch?v=HrRrJ5wTtdk)\n\n**Médio** — Adicione uma verificação de disponibilidade do banco e descreva os estados esperados."
  },
  {
    "id": "5C.3",
    "part": 5,
    "kind": "branch",
    "branchGroup": "5C",
    "branchStep": 2,
    "title": "Tracing distribuído",
    "description": "Uma trace reúne spans que representam etapas de uma operação",
    "trigger": "5C.2",
    "markdown": "**Ramificação 5C — Observabilidade (Logs, Métricas & Health Checks) · Etapa 3 de 3**\n\n**Pré-requisito:** Health Checks no ASP.NET Core.\n\nUma trace reúne spans que representam etapas de uma operação. Cada span pode ter duração, atributos e relação com um span pai. A propagação de contexto permite conectar chamadas entre serviços.\n\nOpenTelemetry fornece instrumentos para emitir traces e métricas. Uma Activity pode representar uma etapa de negócio dentro da requisição.\n\n```csharp\nusing System.Diagnostics;\nvar source = new ActivitySource(\"SharpCode.Pedidos\");\nusing var activity = source.StartActivity(\"CalcularTotal\");\nactivity?.SetTag(\"pedido.itens\", 3);\n```\n\n**Vídeo de apoio**\n\n[A practical introduction to OpenTelemetry for .NET](https://www.youtube.com/watch?v=HrRrJ5wTtdk)\n\n**Projeto** — Desenhe uma trace que percorra API e worker e identifique os spans de cada etapa.\n\n## Material original da ramificação\n\n* **Gatilho:** Quando a aplicação tiver mais de um serviço/container ou precisar ser diagnosticada em produção.\n* **O que é:** A capacidade de entender o estado interno do sistema observando os dados que ele emite em execução.\n* **Para que serve:** Descobrir rapidamente *onde*, *quando* e *por que* algo falhou ou ficou lento.\n\n### Trilha do Zero ao Intermediário\n\n1. **Os 3 Pilares:** **Logs** (eventos discretos), **Métricas** (números ao longo do tempo, ex.: requisições/s, uso de memória) e **Traces** (caminho completo de uma requisição entre serviços).\n2. **Logs Estruturados com Serilog:** Em vez de texto solto, registre JSON com propriedades (`PedidoId`, `UsuarioId`, `CorrelationId`) e níveis (`Debug`, `Information`, `Warning`, `Error`, `Fatal`).\n3. **Health Checks:** Endpoint `/health` para checar se API, banco, Redis e mensageria estão saudáveis.\n4. **OpenTelemetry:** Padrão aberto da indústria para instrumentar logs, métricas e traces no .NET.\n\n**Vídeos de apoio:**\n\n* [OpenTelemetry na Prática — Erick Wendel](http://www.youtube.com/watch?v=Wu0Ajkxh69Y)\n* [OpenTelemetry: Tudo o que você precisa saber — Full Cycle](http://www.youtube.com/watch?v=tKfummynBbg)\n* [A practical introduction to OpenTelemetry for .NET developers (EN) — Milan Jovanović](http://www.youtube.com/watch?v=HrRrJ5wTtdk)\n\n---"
  },
  {
    "id": "5D",
    "part": 5,
    "kind": "branch",
    "branchGroup": "5D",
    "branchStep": 0,
    "title": "Conceitos de CI/CD e pipelines",
    "description": "Integração contínua automatiza verificações de mudanças frequentes",
    "trigger": "5.4",
    "markdown": "**Ramificação 5D — CI/CD & Deploy · Etapa 1 de 3**\n\n**Pré-requisito:** tópico 5.4.\n\nIntegração contínua automatiza verificações de mudanças frequentes. Entrega contínua prepara versões para publicação; implantação contínua publica versões aprovadas automaticamente. Um workflow descreve eventos, jobs e steps executados por runners.\n\nNo GitHub Actions, arquivos YAML ficam em .github/workflows. Um trigger determina quando o workflow começa.\n\n```yaml\nname: Estudos\non: [push, pull_request]\njobs:\n  exemplo:\n    runs-on: ubuntu-latest\n    steps:\n      - run: echo \"Workflow iniciado\"\n```\n\n**Vídeo de apoio**\n\n[GitHub Actions for .NET: Build, Test, Publish](https://www.youtube.com/watch?v=DxoetYt8Bc8)\n\n**Fácil** — Desenhe um pipeline com etapas de compilação, testes e publicação."
  },
  {
    "id": "5D.2",
    "part": 5,
    "kind": "branch",
    "branchGroup": "5D",
    "branchStep": 1,
    "title": "Pipeline de CI automatizado",
    "description": "Um pipeline .NET restaura dependências, compila a solução e executa testes",
    "trigger": "5D",
    "markdown": "**Ramificação 5D — CI/CD & Deploy · Etapa 2 de 3**\n\n**Pré-requisito:** Conceitos de CI/CD e pipelines.\n\nUm pipeline .NET restaura dependências, compila a solução e executa testes. Usar a mesma sequência em cada alteração ajuda a identificar regressões cedo. Jobs podem produzir artefatos para etapas posteriores.\n\nO runner fornece o ambiente onde os comandos são executados. Fixe a versão do SDK para tornar a execução reproduzível.\n\n```yaml\nname: .NET CI\non: [push, pull_request]\njobs:\n  build:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-dotnet@v4\n        with:\n          dotnet-version: '10.0.x'\n      - run: dotnet restore\n      - run: dotnet build --no-restore\n      - run: dotnet test --no-build\n```\n\n**Vídeo de apoio**\n\n[GitHub Actions for .NET: Build, Test, Publish](https://www.youtube.com/watch?v=DxoetYt8Bc8)\n\n**Médio** — Crie um workflow que execute os testes de uma solução em cada pull request."
  },
  {
    "id": "5D.3",
    "part": 5,
    "kind": "branch",
    "branchGroup": "5D",
    "branchStep": 2,
    "title": "CD, imagens e deploy real",
    "description": "Uma etapa de entrega pode construir uma imagem Docker e disponibilizá-la em um registro",
    "trigger": "5D.2",
    "markdown": "**Ramificação 5D — CI/CD & Deploy · Etapa 3 de 3**\n\n**Pré-requisito:** Pipeline de CI automatizado.\n\nUma etapa de entrega pode construir uma imagem Docker e disponibilizá-la em um registro. Ambientes de desenvolvimento, homologação e produção têm configurações próprias. A implantação seleciona uma versão identificável da imagem para cada ambiente.\n\nUse identificadores de versão para acompanhar o que está em execução e planeje a reversão para uma versão anterior quando necessário.\n\n```bash\ndocker build -t exemplo-api:1.0.0 .\ndocker run --rm -p 8080:8080 exemplo-api:1.0.0\n```\n\n**Vídeo de apoio**\n\n[How To Deploy A Docker Image Using GitHub Actions](https://www.youtube.com/watch?v=f5AlQE0i5m0)\n\n**Projeto** — Descreva uma entrega com imagem versionada para homologação e um procedimento de retorno à versão anterior.\n\n## Material original da ramificação\n\n* **Gatilho:** Quando a API estiver containerizada, testada e pronta para sair da sua máquina.\n* **O que é:** **CI** (Integração Contínua) e **CD** (Entrega/Implantação Contínua) — automações que compilam, testam e publicam seu código.\n* **Para que serve:** Evitar deploys manuais sujeitos a erro humano e garantir que nenhum código quebrado entre na branch principal.\n\n### Trilha do Zero ao Intermediário\n\n1. **Pipelines e Workflows:** Arquivos `.yml` em `.github/workflows/` executados em máquinas virtuais temporárias (*runners*) no GitHub Actions.\n2. **Pipeline de CI:** A cada `push` ou `pull_request` na `main`, executa `dotnet restore` → `dotnet build` → `dotnet test`.\n3. **Build & Push de Imagem Docker:** Constrói a imagem a partir do `Dockerfile` e publica automaticamente no GitHub Container Registry (GHCR) ou Docker Hub.\n4. **Ambientes, Segredos e Deploy:** Separar `Development`, `Staging` e `Production`, configurar variáveis/secrets no provedor e publicar a imagem em uma nuvem/PaaS de containers.\n\n**Vídeos de apoio:**\n\n* [O que é CI e CD? Como usar GitHub Actions — Mario Souto (Dev Soutinho)](http://www.youtube.com/watch?v=IKjcdYQvcDo)\n* [Criando um Workflow Automatizado de CI com GitHub Actions — Fernanda Kipper](http://www.youtube.com/watch?v=F51HlrEeedw)\n* [CI/CD GRÁTIS: Deploy Automático com GitHub Actions e Docker — Gustavo Irentti](http://www.youtube.com/watch?v=vxfMC1O90ZI)"
  }
];
